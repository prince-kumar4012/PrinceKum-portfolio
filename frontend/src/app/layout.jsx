import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { buildApiUrl } from '@/lib/api';

export async function generateMetadata() {
  try {
    const res = await fetch(buildApiUrl('/api/portfolio'), {
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    const data = await res.json();
    const profile = data?.profile;
    if (profile?.name) {
      return {
        title: `${profile.name} | ${profile.badgeText || 'Developer Portfolio'}`,
        description: profile.heroBio || `Portfolio of ${profile.name}`,
      };
    }
  } catch {
    // Fallback metadata when backend is unreachable during request
  }

  return {
    title: 'Developer Portfolio',
    description: 'Dynamic Full Stack Developer Portfolio powered by Node.js, Express, and MongoDB.',
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-[#ff004f] selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
