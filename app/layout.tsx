import "@styles/globals.css"; 

const metadata = {
  title: "Promptopia",
  description: "Generate AI Prompts"
}

function RootLayout({children}: any) {
  return (
    <html>
      <body>
        <div className="main">
          < div className="gradient"/>
        </div>
        <main>{children}</main>
      </body>
    </html>
  )
}

export { RootLayout as default, metadata}
