import "./globals.css";

export const metadata = {
  title: "Masjedi Aqtash | Full Stack Developer",
  description:
    "Masjedi Aqtash - Full Stack Web Developer from Afghanistan. Specializing in Laravel, .NET Core, React, and enterprise-level systems.",
  keywords: [
    "Full Stack Developer",
    "Laravel",
    "React",
    ".NET Core",
    "Afghanistan",
    "Web Developer",
  ],
  authors: [{ name: "Masjedi Aqtash" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="h-full bg-dark-900 text-gray-100 font-sans      
      suppressHydrationWarning
       "
      >
        {children}
      </body>
    </html>
  );
}
