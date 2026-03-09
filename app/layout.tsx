import "./globals.css";

export const metadata = {
  title: "Karo Pitch",
  description: "Pitch your startup to India's top investors",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}