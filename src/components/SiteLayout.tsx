import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const ADS_CLIENT = "ca-pub-7751341503177836";
const ADS_SLOT = "9086279720";

function AdUnit() {
  const adRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scriptUrl = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS_CLIENT}`;
    if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = scriptUrl;
      document.head.appendChild(script);
    }

    if (adRef.current && !adRef.current.dataset.adsbygoogleStatus) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (error) {
        console.info("AdSense slot could not initialize", error);
      }
    }
  }, []);

  return (
    <aside className="mx-auto my-10 w-full max-w-3xl px-4" aria-label="Advertisement">
      <div className="min-h-[110px] rounded-lg border border-dashed p-2 text-center text-xs text-muted-foreground">
        <span className="mb-1 block uppercase tracking-wider">Advertisement</span>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: "block", minHeight: 90 }}
          data-ad-client={ADS_CLIENT}
          data-ad-slot={ADS_SLOT}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(localStorage.getItem("wph-theme") === "dark"); }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("wph-theme", next ? "dark" : "light");
  };
  const nav = [["/", "Home"], ["/tips", "Exam Tips"], ["/about", "About"], ["/privacy", "Privacy"], ["/contact", "Contact"]] as const;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="kente-stripe" />
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-3xl px-4 py-3 flex items-center justify-between gap-2">
          <Link to="/" className="font-display text-lg font-extrabold">WASSCE<span className="text-primary"> Prep</span> Hub</Link>
          <button onClick={toggle} aria-label="Toggle dark mode" className="h-10 w-10 rounded-full bg-muted text-lg">{dark ? "☀️" : "🌙"}</button>
        </div>
        <nav aria-label="Main navigation" className="mx-auto max-w-3xl px-4 pb-2 flex gap-1 overflow-x-auto text-sm">
          {nav.map(([to, label]) => (
            <Link key={to} to={to} activeOptions={{ exact: true }} className="px-3 py-1.5 rounded-full text-muted-foreground whitespace-nowrap" activeProps={{ className: "bg-primary text-primary-foreground" }}>{label}</Link>
          ))}
        </nav>
      </header>
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-6">{children}</main>
      <AdUnit />
      <footer className="border-t py-6">
        <div className="mx-auto max-w-3xl px-4 text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} WASSCE Prep Hub. Practice smart, pass strong.</p>
          <nav aria-label="Footer navigation" className="mt-3 flex flex-wrap justify-center gap-4">
            <Link to="/about" className="underline underline-offset-4">About</Link>
            <Link to="/privacy" className="underline underline-offset-4">Privacy Policy</Link>
            <Link to="/contact" className="underline underline-offset-4">Contact & Terms</Link>
          </nav>
          <p className="mt-3">Independent educational project. Not affiliated with or endorsed by WAEC.</p>
        </div>
      </footer>
    </div>
  );
}

export const meta = (title: string, description: string) => [
  { title },
  { name: "description", content: description },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary" },
];
