import logo from "@/assets/arsific-logo-white.png.asset.json";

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
      width={1507}
      height={798}
      className={`block w-auto ${heightClass} ${className}`}
    />
  );
}
