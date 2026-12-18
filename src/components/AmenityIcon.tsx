import { Bus, Car, ConciergeBell, Coffee, Droplets, LockKeyhole, Shirt, Stethoscope, type LucideIcon } from "lucide-react";
import type { AmenityIcon as AmenityIconName } from "@/data/site";

const icons: Record<AmenityIconName, LucideIcon> = {
  reception: ConciergeBell,
  water: Droplets,
  parking: Car,
  service: Coffee,
  laundry: Shirt,
  doctor: Stethoscope,
  travel: Bus,
  locker: LockKeyhole,
};

export function AmenityIcon({ name, className }: { name: AmenityIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden />;
}
