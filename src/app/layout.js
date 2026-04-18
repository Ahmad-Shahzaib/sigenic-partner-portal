import './globals.css';

export const metadata = {
  title: 'Sigenic Partner Portal',
  description: 'Partner portal for Sigenic — support, ROI calculator, and knowledge base.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
