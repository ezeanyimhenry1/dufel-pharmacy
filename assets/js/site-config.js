export const siteConfig = {
  name: "Dufel Pharmacy & Stores Ltd",
  shortName: "Dufel Pharmacy",
  domain: "dufelpharmacy.com",
  address:
    "Ajaokuta–Ganaja Road, opposite Baptist Secondary School, Ganaja Junction, Lokoja, Kogi State, Nigeria",
  phoneDisplay: "+234 XXX XXX XXXX",
  phoneHref: "tel:+234XXXXXXXXXX",
  whatsappNumber: "234XXXXXXXXXX",
  email: "hello@dufelpharmacy.com",
  hours: "Mon–Sat, 8:00am – 8:00pm",
  hoursNote: "Hours are a placeholder — update in assets/js/site-config.js",
};

export function whatsappUrl(message = "") {
  const text = encodeURIComponent(
    message || `Hello ${siteConfig.shortName}, I would like to get in touch.`
  );
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function mapsEmbedUrl() {
  const query = encodeURIComponent(siteConfig.address);
  return `https://www.google.com/maps?q=${query}&output=embed`;
}

export function mapsLinkUrl() {
  const query = encodeURIComponent(siteConfig.address);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
