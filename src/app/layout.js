import "./globals.css";
import Sidebar from "../components/Sidebar";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-red-100 flex">
        <Sidebar />
        <main className="ml-64 p-6 w-full">{children}</main>
      </body>
    </html>
  );
}
