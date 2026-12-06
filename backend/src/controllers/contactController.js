const nodemailer = require('nodemailer');
const ContactMessage = require('../models/ContactMessage');
const env = require('../config/env');
const { getDbStatus } = require('../config/db');
const { requireMongo } = require('../utils/helpers');

async function sendNotificationEmail({ name, email, message }) {
  const { host, port, user, pass, receiverEmail } = env.smtp;
  if (!user || !pass) {
    return { sent: false, reason: 'SMTP credentials not configured' };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to: receiverEmail || user,
    replyTo: email,
    subject: `New Portfolio Inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <h3>New Portfolio Inquiry</h3>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br/>')}</p>
    `,
  });

  return { sent: true };
}

async function submitContact(req, res, next) {
  try {
    const { name, email, message, title } = req.body || {};

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return res.status(400).json({ success: false, error: 'Please enter your full name (at least 2 characters).' });
    }
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
    }
    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return res.status(400).json({ success: false, error: 'Please enter a message (at least 5 characters).' });
    }

    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      title: typeof title === 'string' && title.trim() ? title.trim() : 'Portfolio Inquiry',
    };

    if (!getDbStatus()) {
      return res.status(503).json({
        success: false,
        error: 'MongoDB is not connected. Your message could not be saved to the database.',
      });
    }

    const savedRecord = await ContactMessage.create(payload);

    let emailResult = { sent: false };
    try {
      emailResult = await sendNotificationEmail(payload);
    } catch (mailError) {
      console.warn('Email notification skipped:', mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been saved to the database.',
      storedInMongo: true,
      emailNotified: emailResult.sent,
      data: { id: savedRecord._id, createdAt: savedRecord.createdAt },
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstMsg = Object.values(error.errors).map((e) => e.message)[0];
      return res.status(400).json({ success: false, error: firstMsg });
    }
    return next(error);
  }
}

async function listContacts(req, res, next) {
  try {
    if (!requireMongo(res)) return;
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).limit(50).lean();
    return res.json({ success: true, count: messages.length, messages });
  } catch (error) {
    return next(error);
  }
}

async function updateContactStatus(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const { status } = req.body || {};
    if (!['new', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status value.' });
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Message not found.' });
    }

    return res.json({ success: true, contact: updated });
  } catch (error) {
    return next(error);
  }
}

async function deleteContactMessage(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Message not found.' });
    }

    return res.json({ success: true, message: 'Message deleted.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  submitContact,
  listContacts,
  updateContactStatus,
  deleteContactMessage,
};
