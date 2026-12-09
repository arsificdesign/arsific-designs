import logo from "@/assets/arsific-white-text.svg.asset.json";

export function Logo({
  className = "",
  heightClass = "h-8 sm:h-10",
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    <img
      src={logo.url}
      alt="Arsific"
      width={1586}
      height={877}
      className={`block w-auto ${heightClass} ${className}`}
    />
  );
}
