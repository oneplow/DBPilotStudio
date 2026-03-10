import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/lib/store';
import AuthProvider from '@/lib/AuthProvider';
import MainLayoutWrapper from '@/components/layout/MainLayoutWrapper';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata = {
  title: 'DBPilotStudio - Database Management',
  description: 'Professional database management dashboard for developers. Manage your databases with a modern, intuitive interface.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans" suppressHydrationWarning={true}>
        <AuthProvider>
          <AppProvider>
            <MainLayoutWrapper>
              {children}
            </MainLayoutWrapper>
          </AppProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
