// src/app/layout.jsx
import './globals.css'; // This line makes the styles active everywhere

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
