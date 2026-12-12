import { publicAsset } from "@/lib/public-asset";

export function Logo({
  className = "",
  heightClass = "h-9 sm:h-11",
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    <img
      src={publicAsset("images/arsific-white-text-bolder.svg")}
      alt="Arsific"
      width={1586}
      height={877}
      className={`block w-auto ${heightClass} ${className}`}
    />
  );
}
