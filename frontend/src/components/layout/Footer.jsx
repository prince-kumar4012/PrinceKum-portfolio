import Link from 'next/link';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ profile }) {
  return (
    <footer className="relative z-10 py-10 bg-transparent border-t border-pink-100/40 dark:border-gray-800 text-center px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <a href="#home" className="text-2xl font-bold tracking-tighter mb-6">
          <span className="text-black dark:text-white">{profile.brandPrefix}</span>
          <span className="text-[#ff004f]">{profile.brandAccent}</span>
        </a>

        <ul className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-8">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-semibold uppercase tracking-widest text-gray-600 dark:text-gray-300 hover:text-[#ff004f] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/admin"
              className="text-xs font-semibold uppercase tracking-widest text-[#ff004f] hover:underline"
            >
              Admin
            </Link>
          </li>
        </ul>

        <div className="w-full max-w-md border-t border-pink-100/50 dark:border-gray-800 pt-6 space-y-2">
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            Copyright &copy; {new Date().getFullYear()}{' '}
            <span className="font-bold text-black dark:text-white">{profile.name}.</span>{' '}
            Made with <span className="text-[#ff004f]">&hearts;</span> by {profile.firstName}
          </p>
          {profile.footerTagline && (
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500 font-semibold">
              {profile.footerTagline}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
