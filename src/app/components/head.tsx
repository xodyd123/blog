// app/head.tsx
export default function Head() {
    return (
      <>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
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
      </>
    );
  }
  