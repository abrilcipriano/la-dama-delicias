import "./globals.css";

export const metadata = {
  title: "Pedidos Online",
  description: "La Dama de las Delicias y Gluten Free Haedo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}