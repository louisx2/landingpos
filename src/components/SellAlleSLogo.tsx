import { Store } from "lucide-react";

interface SellAlleSLogoProps {
  className?: string;
}

export function SellAlleSLogo({ className = "h-9 w-9" }: SellAlleSLogoProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-primary to-sky-700 text-white shadow-sm shadow-primary/25 ${className}`}
    >
      <Store className="h-[56%] w-[56%]" />
    </span>
  );
}
