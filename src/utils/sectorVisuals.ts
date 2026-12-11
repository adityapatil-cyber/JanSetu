import { SectorCategory } from '../types/jansetu';

export interface SectorVisualMeta {
  image: string;
  alt: string;
  accentHex: string;
  simpleHindi: string;
}

export const SECTOR_VISUALS: Record<SectorCategory, SectorVisualMeta> = {
  Agriculture: {
    image: '/src/assets/images/sector_agriculture_india_1796320162271.jpg',
    alt: 'Indian farmer beside a solar-powered irrigation pump in sunlit green farmland',
    accentHex: '#15803D',
    simpleHindi: 'किसान और खेती',
  },
  Healthcare: {
    image: '/src/assets/images/sector_healthcare_india_1796321058527.jpg',
    alt: 'Doctor consulting an elderly couple inside a clean Indian public hospital',
    accentHex: '#0F766E',
    simpleHindi: 'मुफ़्त इलाज व स्वास्थ्य',
  },
  Education: {
    image: '/src/assets/images/sector_education_youth_1796320162557.jpg',
    alt: 'Indian students studying together with laptops in a bright library',
    accentHex: '#1D4ED8',
    simpleHindi: 'छात्रवृत्ति व शिक्षा',
  },
  'MSME & Business': {
    image: '/src/assets/images/sector_msme_digital_1796320161632.jpg',
    alt: 'Small business owner managing workshop records on a tablet',
    accentHex: '#B45309',
    simpleHindi: 'दुकान, व्यापार व लोन',
  },
  'Women & Child': {
    image: '/src/assets/images/sector_women_shg_1796321059365.jpg',
    alt: 'Indian women reviewing savings passbooks and mobile banking together',
    accentHex: '#BE123C',
    simpleHindi: 'महिला और बाल सहायता',
  },
  'Social Security': {
    image: '/src/assets/images/sector_senior_pension_1796321061321.jpg',
    alt: 'Smiling Indian senior couple reviewing their pension passbook on a veranda',
    accentHex: '#4338CA',
    simpleHindi: 'बुजुर्ग पेंशन व सुरक्षा',
  },
  'Housing & Urban': {
    image: '/src/assets/images/sector_housing_solar_1796321059823.jpg',
    alt: 'Modern Indian family home with rooftop solar panels in clear daylight',
    accentHex: '#C2410C',
    simpleHindi: 'घर और सोलर बिजली',
  },
  'Taxation & Legal': {
    image: '/src/assets/images/compliance_tax_shopkeeper_1796365406263.jpg',
    alt: 'Indian small shopkeeper and local tax assistant reviewing GST invoices and Udyam registration on a counter',
    accentHex: '#334155',
    simpleHindi: 'टैक्स, जीएसटी व नियम',
  },
};

export const EDITORIAL_PHOTOS = {
  civicHall: {
    src: '/src/assets/images/hero_civic_portal_1796320161332.jpg',
    alt: 'Indian citizens using official digital service kiosks inside a sunlit civic hall',
  },
  cscKiosk: {
    src: '/src/assets/images/csc_village_kiosk_1796365406842.jpg',
    alt: 'Rural Indian farmer and young woman reviewing government welfare forms with a Jan Seva Kendra operator',
  },
  complianceShopkeeper: {
    src: '/src/assets/images/compliance_tax_shopkeeper_1796365406263.jpg',
    alt: 'Indian kirana store owner and tax advisor checking GST filings and Udyam MSME documents on counter',
  },
  familyWallet: {
    src: '/src/assets/images/family_documents_wallet_1796365407487.jpg',
    alt: 'Indian household member organizing ration card, identity documents, and bank passbooks in morning sunlight',
  },
};
