export type SiteConfig = {
  brandName: string;
  brandTagline: string;
  primaryColor: string;
  accentColor: string;
  headerHotline: string;
  headerEmail: string;
  socialFacebook?: string;
  socialYoutube?: string;
  footerAbout: string;
  footerAddress: string;
  logo: string;
};

export const defaultSiteConfig: SiteConfig = {
  brandName: 'Aquarium Shop',
  brandTagline: 'Cá cảnh & thủy sinh cao cấp',
  primaryColor: '#1d4ed8', // blue-700
  accentColor: '#0f172a', // slate-900
  headerHotline: '0909 123 456',
  headerEmail: 'aquariumshop@gmail.com',
  socialFacebook: '#',
  socialYoutube: '#',
  footerAbout:
    'Chuyên cung cấp cá cảnh thủy sinh cao cấp, bể cá đẹp và phụ kiện chính hãng. Mang vẻ đẹp đại dương đến từng ngôi nhà Việt.',
  footerAddress: 'TP.HCM - Hà Nội',
  logo: '/images/logo/logo.png',
};


