import "./globals.css";

export const metadata = {
  title: "GnanaPrakash G",
  icons: { icon: "/Profile.jpg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
