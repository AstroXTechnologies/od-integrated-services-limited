import ThemeRegistry from "./theme/ThemeRegistry";

export const metadata = {
  title: 'OD Integrated Services Limited',
  description: 'Premium Cleaning, Logistics, and Construction Solutions',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <ThemeRegistry>
          {children}
        </ThemeRegistry>
      </body>
    </html>
  );
}