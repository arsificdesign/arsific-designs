import logo from "@/assets/arsific-logo-white.png.asset.json";

export function Logo({ className = "" }: { className?: string }) {
  return <img src={logo.url} alt="Arsific" width={1507} height={798} className={`block h-10 w-auto sm:h-12 ${className}`} />;
}
