import "./globals.css";

export const metadata = {
  title: "Flex | AI Job Application Command Centre",
  description: "Track applications, parse job descriptions, improve resumes, draft outreach, and prepare for interviews."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
