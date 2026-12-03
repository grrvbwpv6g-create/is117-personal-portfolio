import "./globals.css";

export const metadata = {
  title: "Ghazia Javed | Personal Portfolio",
  description:
    "Information Systems student and aspiring Business Analyst at NJIT.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}