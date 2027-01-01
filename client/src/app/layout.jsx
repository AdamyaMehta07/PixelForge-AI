import "./globals.css";

export const metadata = {
  title: "PixelForge AI",
  description: "Turn text prompts into images",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-base antialiased">{children}</body>
    </html>
  );
}