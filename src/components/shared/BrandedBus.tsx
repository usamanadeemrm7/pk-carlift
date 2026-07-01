import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandedBusProps {
  className?: string;
  variant?: "exterior" | "interior" | "hero";
  label?: string;
}

export function BrandedBus({
  className,
  variant = "exterior",
  label,
}: BrandedBusProps) {
  const gradients = {
    exterior: "from-pk-green/20 via-charcoal/40 to-pk-green/30",
    interior: "from-charcoal/30 via-pk-green/20 to-light-gray/40",
    hero: "from-pk-green/40 via-charcoal/50 to-pk-green/20",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br",
        gradients[variant],
        className
      )}
      role="img"
      aria-label={label || "PK Carlift branded Toyota Coaster bus"}
    >
      {/* Bus silhouette */}
      <div className="absolute inset-0 flex items-end justify-center pb-[8%]">
        <svg
          viewBox="0 0 400 200"
          className="w-[90%] h-auto drop-shadow-2xl"
          aria-hidden="true"
        >
          {/* Bus body */}
          <rect x="40" y="60" width="320" height="100" rx="12" fill="#FFFFFF" />
          <rect x="40" y="60" width="320" height="30" rx="12" fill="#006B2E" />
          {/* Windshield */}
          <rect x="50" y="65" width="80" height="55" rx="6" fill="#1F2937" opacity="0.7" />
          {/* Side windows */}
          {[140, 190, 240, 290].map((x) => (
            <rect key={x} x={x} y="75" width="40" height="35" rx="4" fill="#87CEEB" opacity="0.6" />
          ))}
          {/* Wheels */}
          <circle cx="100" cy="165" r="22" fill="#1F2937" />
          <circle cx="100" cy="165" r="12" fill="#6B7280" />
          <circle cx="300" cy="165" r="22" fill="#1F2937" />
          <circle cx="300" cy="165" r="12" fill="#6B7280" />
          {/* Headlights */}
          <rect x="355" y="130" width="8" height="12" rx="2" fill="#FCD34D" />
          {/* Green stripe */}
          <rect x="40" y="130" width="320" height="8" fill="#006B2E" />
        </svg>
      </div>

      {/* Logo on windshield */}
      <div className="absolute top-[22%] left-[14%] w-[10%] min-w-[36px] max-w-[56px] aspect-square z-10">
        <Image
          src="/logo/pk-carlift-logo.svg"
          alt=""
          fill
          className="object-contain drop-shadow-lg"
        />
      </div>

      {/* Road */}
      <div className="absolute bottom-0 left-0 right-0 h-[15%] bg-charcoal/80">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-yellow-400/60" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 20px, #FCD34D 20px, #FCD34D 40px)" }} />
      </div>

      {label && (
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-block px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-pk-green backdrop-blur-sm">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
