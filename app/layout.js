import { Inter } from 'next/font/google';
import '../styles/globals.css';
import { TimelineProvider } from '@/components/TimelineContext';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  title: 'KinKeeper — Keep Your Friendships Alive',
  description: 'KinKeeper helps you stay connected with the people who matter most.',
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><text y='26' font-size='28'>👥</text></svg>" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body className={inter.variable} style={{ fontFamily: 'Inter, sans-serif' }}>
        <TimelineProvider>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>{children}</main>
            <Footer />
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                fontWeight: '500',
                borderRadius: '12px',
                boxShadow: '0 20px 25px rgba(0,0,0,0.1)',
              },
            }}
          />
        </TimelineProvider>
      </body>
    </html>
  );
}
