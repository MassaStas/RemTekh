import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export function Stars({
  value,
  className,
  size = "size-4",
}: {
  value: number;
  className?: string;
  size?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} aria-label={`Оценка ${value} из 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn(size, n <= Math.round(value) ? "fill-[#f5a623] text-[#f5a623]" : "fill-line-2 text-line-2")}
        />
      ))}
    </span>
  );
}
