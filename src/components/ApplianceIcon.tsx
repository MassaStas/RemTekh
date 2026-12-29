import {
  AirVent,
  Coffee,
  CookingPot,
  Droplets,
  Flame,
  Microwave,
  Refrigerator,
  Tv,
  WashingMachine,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/lib/catalog";

const MAP: Record<IconKey, LucideIcon> = {
  fridge: Refrigerator,
  washer: WashingMachine,
  dishwasher: Droplets,
  oven: CookingPot,
  microwave: Microwave,
  coffee: Coffee,
  tv: Tv,
  ac: AirVent,
  vacuum: Wind,
  heater: Flame,
};

export function ApplianceIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  const Icon = MAP[icon as IconKey] ?? Wrench;
  return <Icon className={className} strokeWidth={1.75} aria-hidden="true" />;
}
