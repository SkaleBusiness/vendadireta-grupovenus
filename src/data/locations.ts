export interface ResellerLocation {
  id: string;
  name: string;
  city: string;
  phoneDisplay: string;
  whatsappDigits: string;
  whatsappMessage: string;
  address?: string;
  regionLabel: string;
  mapsUrl: string;
  lat: number;
  lng: number;
  featured?: boolean;
  accentColor: string;
}

export function buildWhatsAppUrl(digits: string, message: string): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const RESELLER_LOCATIONS: ResellerLocation[] = [
  {
    id: 'rio-verde',
    name: 'Espaço do Revendedor Rio Verde',
    city: 'Rio Verde',
    phoneDisplay: '(64) 99214-5884',
    whatsappDigits: '5564992145884',
    whatsappMessage:
      'Olá, vim pelo Instagram e quero falar no Espaço do Revendedor de Rio Verde',
    address: 'Av. Eurico Veloso do Carmo, 369 — Parque Bandeirantes-Prolongamento',
    regionLabel: 'Sudoeste Goiano',
    mapsUrl:
      'https://www.google.com/maps?q=-17.794347763061523,-50.92244338989258&z=17&hl=pt-BR',
    lat: -17.794348,
    lng: -50.922443,
    accentColor: '#04B890',
  },
  {
    id: 'quirinopolis',
    name: 'Espaço do Revendedor Quirinópolis',
    city: 'Quirinópolis',
    phoneDisplay: '(64) 97400-3448',
    whatsappDigits: '5564974003448',
    whatsappMessage:
      'Olá, vim pelo Instagram e quero falar no Espaço do Revendedor de Quirinópolis',
    regionLabel: 'Sul Goiano · Atendimento Regional',
    mapsUrl:
      'https://www.google.com/maps?q=-18.4478792,-50.4573644&z=17&hl=pt-BR',
    lat: -18.447879,
    lng: -50.457364,
    accentColor: '#FE8159',
  },
  {
    id: 'itumbiara',
    name: 'Espaço do Revendedor Itumbiara',
    city: 'Itumbiara',
    phoneDisplay: '(64) 9264-3333',
    whatsappDigits: '556492643333',
    whatsappMessage:
      'Olá, vim pelo Instagram e quero falar no Espaço do Revendedor de Itumbiara',
    regionLabel: 'Sul Goiano · Atendimento Regional',
    mapsUrl:
      'https://www.google.com/maps?q=-18.4174007,-49.2224386&z=17&hl=pt-BR',
    lat: -18.417401,
    lng: -49.222439,
    accentColor: '#B84E64',
  },
  {
    id: 'ipora',
    name: 'Espaço do Revendedor Iporá',
    city: 'Iporá',
    phoneDisplay: '(64) 99343-6866',
    whatsappDigits: '5564993436866',
    whatsappMessage:
      'Olá, vim pelo Instagram e quero falar no Espaço do Revendedor de Iporá',
    regionLabel: 'Oeste Goiano · Atendimento Regional',
    mapsUrl:
      'https://www.google.com/maps?q=-16.44147,-51.1232159&z=17&hl=pt-BR',
    lat: -16.44147,
    lng: -51.123216,
    accentColor: '#407978',
  },
  {
    id: 'jatai',
    name: 'Espaço do Revendedor Jataí',
    city: 'Jataí',
    phoneDisplay: '(64) 99923-0142',
    whatsappDigits: '5564999230142',
    whatsappMessage:
      'Olá, vim pelo Instagram e quero falar no Espaço do Revendedor de Jataí',
    regionLabel: 'Sudoeste Goiano · Atendimento Regional',
    mapsUrl:
      'https://www.google.com/maps/search/Espa%C3%A7o%20Revendedor%20Grupo%20Botic%C3%A1rio/@-17.88353323,-51.71229173,17z?hl=pt-BR',
    lat: -17.883533,
    lng: -51.712292,
    accentColor: '#B01A2E',
  },
];
