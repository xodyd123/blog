import "./globals.css";

// import Header from "./components/header";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning className="dark"> 
      <head>
      <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
               if(window === undefined) return ;
                try {
                  var theme = localStorage.getItem("theme");
                  
                  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                  if (theme === "dark" || (!theme && prefersDark)) {
                  
                    document.documentElement.classList.add("dark");
                  } else {
                  
                    document.documentElement.classList.remove("dark");
                    document.documentElement.classList.add("light");
                  }
                } catch (_) {}
              })();
            `,
          }}
        />
      </head>
      <body         
      >
        {/* <Header/> */}
        {children}
      </body>
    </html>
  );
}
