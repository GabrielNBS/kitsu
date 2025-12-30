import "./theme.css"


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html data-theme="dark" lang="en">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
