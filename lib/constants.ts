export const PROPOSAL_IMAGES = [
  "/assets/il_1588xN.7566311702_kx8d (1).avif",
  "/assets/il_1588xN.7637972537_n050.avif",
] as const;

export const CELEBRATION_IMAGE = "/assets/il_1588xN.7637972537_n050.avif";

export function formatCardDate(dateLabel: string | null): string {
  if (dateLabel && dateLabel.trim()) return dateLabel.trim();
  const d = new Date();
  const month = d.toLocaleString("default", { month: "long" });
  return `${month} ${d.getDate()}, ${d.getFullYear()}`;
}
