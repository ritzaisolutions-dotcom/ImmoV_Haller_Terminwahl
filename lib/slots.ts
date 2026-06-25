import type { Besichtigungsslot } from "@/lib/types";

export function slotDateTime(datum: string, uhrzeit: string): Date {
  const time = uhrzeit.slice(0, 5);
  return new Date(`${datum}T${time}:00`);
}

/** Bookable if capacity remains and slot is not in the past (respecting lead time). */
export function isSlotBookable(
  slot: Besichtigungsslot,
  vorlaufzeitStunden = 2,
): boolean {
  if (slot.belegt >= slot.kapazitaet) return false;
  if (slot.slot_status !== "frei" && slot.slot_status !== "reserviert") return false;

  const slotTime = slotDateTime(slot.datum, slot.uhrzeit).getTime();
  const earliest = Date.now() + vorlaufzeitStunden * 60 * 60 * 1000;
  return slotTime >= earliest;
}

export function filterBookableSlots(
  slots: Besichtigungsslot[],
  vorlaufzeitStunden = 2,
): Besichtigungsslot[] {
  return slots.filter((slot) => isSlotBookable(slot, vorlaufzeitStunden));
}

/** After incrementing belegt: full → reserviert, partial group slot stays bookable as frei. */
export function slotStatusAfterBooking(belegt: number, kapazitaet: number): string {
  if (belegt >= kapazitaet) return "reserviert";
  return "frei";
}
