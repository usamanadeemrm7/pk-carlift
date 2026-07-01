import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)]",
        hover && "card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
