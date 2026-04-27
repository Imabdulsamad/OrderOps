import '../styles/globals.css';
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            background: '#ffffff',
            color: '#0f0a1a',
            border: '1px solid #e9d5ff',
            borderRadius: '10px',
            boxShadow: '0 8px 24px rgba(192,38,211,0.12)',
          },
          success: {
            iconTheme: { primary: '#c026d3', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#dc2626', secondary: '#fff' },
          },
        }}
      />
      <Component {...pageProps} />
    </>
  );
}
