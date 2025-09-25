import React from "react";

function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { className = "", ...rest } = props;
  return (
    <button
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold border border-slate-200 shadow hover:shadow-md transition ${className}`}
      {...rest}
    />
  );
}
function Nav () {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <h1>ConnectingUs</h1>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#services">Services</a>
          <a href="#value">Why Us</a>
          <a href="#process">How We Work</a>
          <a href="#cases">Case Studies</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
function Card(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  return <div className={`rounded-2xl border border-slate-200 bg-white ${className}`} {...rest} />;
}
function CardHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  return <div className={`p-5 border-b border-slate-100 ${className}`} {...rest} />;
}
function CardTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
  const { className = "", ...rest } = props;
  return <h3 className={`text-lg font-semibold ${className}`} {...rest} />;
}
function CardContent(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className = "", ...rest } = props;
  return <div className={`p-5 ${className}`} {...rest} />;
}
function Badge(props: React.HTMLAttributes<HTMLSpanElement>) {
  const { className = "", ...rest } = props;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 ${className}`}
      {...rest}
    />
  );
}

const brand = { green: "#7AC943", blue: "#00AEEF", dark: "#222222" };

function Logo({ size = 40 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <svg width={size} height={size} viewBox="0 0 100 100" aria-label="ConnectingUs logo" role="img">
        <path d="M45 15c-17 0-30 13-30 35s13 35 30 35h10v-15H45c-9 0-15-8-15-20s6-20 15-20h10V15H45z" fill={brand.green} />
        <path d="M55 15h10c17 0 30 13 30 35s-13 35-30 35H55V70h10c9 0 15-8 15-20s-6-20-15-20H55V15z" fill={brand.blue} />
      </svg>
      <span className="font-bold tracking-tight text-xl" style={{ color: brand.dark }}>
        Connecting<span style={{ color: brand.blue }}>Us</span>
      </span>
    </div>
  );
}


function PageContent() {
  return (
    <main className="min-h-screen bg-white text-slate-900 p-8">
      <Nav />
      <div className="p-8">
        <h1>Welcome — working site</h1>
         <p>This is your site working without errors.</p>
      </div>
    </main>
  );
}
export default function Page() {
  return <PageContent />;
}