import './globals.css';

export const metadata = {
  title: 'Experience Hub',
  description: 'Creative Builder + DAM',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
