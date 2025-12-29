import "./globals.css";

export const metadata = {
  title: "PrimeTech App",
  description: "Contactez PrimeTech pour toute demande d'information, de devis ou d’assistance technique. Nous sommes à votre écoute.",
  keywords: ["PrimeTech", "contact", "support", "devis", "information", "assistance", "formulaire de contact"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="description" content="Site web de PrimeTech" />
        <meta name="keywords" content="HTML, CSS, JavaScript" />
        <meta name="author" content="Mohamed Attahir" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
