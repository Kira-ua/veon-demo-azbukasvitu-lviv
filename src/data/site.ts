// All facts on the page come from veon/client.json (ids in comments). Nothing here is invented.

export interface Phone { display: string; tel: string; }

// company.contacts.phones, B-F021 (split by service on the client's /contacts/ page)
export const phones = {
  pereklady: [
    { display: "(067) 672 47 73", tel: "tel:+380676724773" },
    { display: "(093) 632 24 53", tel: "tel:+380936322453" },
  ] as Phone[],
  kursy: [
    { display: "(098) 575 79 99", tel: "tel:+380985757999" },
    { display: "(093) 606 79 99", tel: "tel:+380936067999" },
  ] as Phone[],
  // B-F014: shown in the footer of the current site, direction not stated
  general: { display: "(063) 833 20 20", tel: "tel:+380638332020" } as Phone,
};

// company.contacts.emails
export const emails = ["office@azbukasvitu.lviv.ua", "azbukasvitu@gmail.com"];

// U-R005: real mailto for a translation estimate, the visitor attaches a photo in their own mail app
const subject = "Розрахунок перекладу";
const body = "Мова перекладу:\nТип документа:\nПотрібне нотаріальне засвідчення чи апостиль:\nТермін:\n\n(Додайте до листа фото документа)";
export const estimateMailto = `mailto:${emails[0]}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// company.contacts.addresses, B-F014
const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const addresses = [
  { street: "вул. Ак. Сахарова, 42", note: "Львів", map: maps("Львів, вулиця Академіка Сахарова, 42") },
  { street: "вул. Сихівська, 14", note: "Львів, район Іскри, позаду ТЦ «Сихів»", map: maps("Львів, вулиця Сихівська, 14") },
];

// socials (confirmed)
export const socials = [
  { name: "Facebook", href: "https://www.facebook.com/azbukasvitu" },
];

export const FUTURE = "Розділ у розробці";
