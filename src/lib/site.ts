/**
 * Store facts — from Instagram @diamond_boutique_official_ (15,3K followers).
 * Bio: «Магазин жіночого одягу Diamond boutique💎 · SHOWROOM ✦ CLOTHES 📍Запоріжжя · Магазин працює: 9:00–18:00,
 * онлайн: 24/7, Неділя до 16:00 · Розміри від XS до XXL · Відправка по всьому світу ✈️🌏». Address (profile + captions):
 * Запоріжжя, вул. Леоніда Жаботинського, 20. Captions: «Для замовлення пиши в direct», «Онлайн-замовлення приймаються
 * 24/7 · Здійснюється швидка відправка по всій Україні». No phone published → orders go to Direct.
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "Diamond Boutique",
  full: "Diamond Boutique",
  logoText: "Diamond",
  logo: "" as string,
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "" as string,
  phoneHref: "" as string,
  phone2: "" as string,
  chat: "direct" as Chat,
  whatsapp: "" as string,
  telegram: "" as string,
  instagram: "diamond_boutique_official_",
  city: { ru: "Запоріжжя" },
  address: { ru: "вул. Леоніда Жаботинського, 20" } as { ru: string; kz?: string },
  hours: { ru: "Щодня 9:00–18:00, неділя до 16:00 · онлайн 24/7" } as { ru: string; kz?: string },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D0%97%D0%B0%D0%BF%D0%BE%D1%80%D1%96%D0%B6%D0%B6%D1%8F%2C+%D0%9B%D0%B5%D0%BE%D0%BD%D1%96%D0%B4%D0%B0+%D0%96%D0%B0%D0%B1%D0%BE%D1%82%D0%B8%D0%BD%D1%81%D1%8C%D0%BA%D0%BE%D0%B3%D0%BE+20",
  measure: false,
  sizeWord: { ru: "Розмір" } as { ru: string; kz?: string },
  facetWord: { ru: "Матеріал" } as { ru: string; kz?: string },
  unit: "thing" as "thing" | "item",
  showSizeGuide: true,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3058",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
