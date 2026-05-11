import "./globals.css";
import { Toaster } from "sonner";

export const metadata = {
  title: "EzyFeedback",
  description: "Collect website feedback with one simple script."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
