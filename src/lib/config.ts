const RAW_POS_URL =
  process.env.NEXT_PUBLIC_POS_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "https://app.sellalles.com";

export const POS_URL = RAW_POS_URL.replace(/\/$/, "");
export const APP_LOGIN_URL = `${POS_URL}/login`;
export const APP_REGISTER_URL = `${POS_URL}/login?mode=register`;

export const WHATSAPP_NUMBER = "18299333226";
export const WHATSAPP_DISPLAY = "829-933-3226";
export const INSTAGRAM_URL = "https://instagram.com/sellalles.rd";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
