export const INVALID_TRACKING_REFERENCE_MESSAGE =
  "Please enter a valid tracking reference, e.g., DASH-2026-000001";

export function normalizeTrackingReference(reference: string): string {
  return reference.trim().toUpperCase();
}
