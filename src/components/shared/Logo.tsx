import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  light?: boolean;
}

const sizes = {
  sm: { img: 40, text: "text-base" },
  md: { img: 52, text: "text-lg" },
  lg: { img: 72, text: "text-xl" },
};

export function Logo({
  className,
  size = "md",
  showText = true,
  light = false,
}: LogoProps) {
  const s = sizes[size];

  return (
    <Link href="/" className={cn("flex items-center gap-3 group", className)}>
      <Image
        src="/logo/pk-carlift-logo.svg"
        alt="PK Carlift Logo"
        width={s.img}
        height={s.img}
        className="transition-transform duration-300 group-hover:scale-105"
        priority
      />
      {showText && (
        <div className="flex flex-col leading-tight">
          <span
            className={cn(
              "font-heading font-bold tracking-tight",
              s.text,
              light ? "text-white" : "text-charcoal"
            )}
          >
            PK Carlift
          </span>
          <span
            className={cn(
              "text-xs font-medium tracking-wide",
              light ? "text-white/70" : "text-pk-green"
            )}
          >
            Frontline Passengers
          </span>
        </div>
      )}
    </Link>
  );
}
