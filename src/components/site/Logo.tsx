import logo from "@/assets/arsific-white-text-bolder.svg.asset.json";

export function Logo({
  className = "",
  heightClass = "h-9 sm:h-11",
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
