import "./globals.css";

export const metadata = {
  title: "Mountain Meets Sea — From summit to sea",
  description:
    "Explore small-group treks, sailing voyages and weekend escapes, from Annapurna to the Andaman Sea.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          href="/fonts/Fraunces_400Regular.ttf"
          as="font"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Fraunces_400Regular_Italic.ttf"
          as="font"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
