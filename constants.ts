import { PortfolioData } from './types';

// Logo Imports
import JodamoLogo from './aseet/Logo/JODAMO BARU-01.webp';
import MooiLogo from './aseet/Logo/MOOI SENTRA WISATA logo 1.webp';

// Jodamo Gallery
import JodamoImg1 from './aseet/Jodamo/Heritage Banner.webp';
import JodamoImg2 from './aseet/Jodamo/HLHB.webp';
import JodamoImg3 from './aseet/Jodamo/ney buid.webp';

// Mooi Gallery
import MooiImg1 from './aseet/Mooi Sentra/home-page-hero.webp';
import MooiImg2 from './aseet/Mooi Sentra/fullmenu.webp';
import MooiImg3 from './aseet/Mooi Sentra/fh-hero.webp';
import MooiImg4 from './aseet/Mooi Sentra/Family Recreation.webp';

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Mahasin Hadiyatulloh (Hadi)",
  title: "Marketing Manager | Jodamo Group",
  summary: "Building marketing systems that turn strategy into measurable growth — across retail and hospitality.",
  supportingLine: "Focused on sustainable growth, operational clarity, and measurable outcomes.",
  heroTagline: "Retail & Hospitality • Performance Marketing • Partnerships & Analytics • SEO & Search Visibility",
  jodamoGroup: [
    {
      name: "PT Jodamo Exchange",
      category: "Fashion Retail & Heritage Management",
      description: "Leading marketing operations for a heritage retail ecosystem — aligning offline traffic, brand activation, and performance acquisition.",
      assets: ["Heritage Factory Outlet", "Heritage Lifestyle Hub"],
      logo: JodamoLogo,
      galleryImages: [JodamoImg1, JodamoImg2, JodamoImg3],
      partnerGroups: [
        {
          title: "Brand Collaborations",
          items: ["Uniqlo", "Wheels Coffee", "Periplus", "Anytime Fitness", "Ria Miranda", "Goodvibes", "Favo Toys", "KX Pilates", "Santap Saji "]
        }
      ]
    },
    {
      name: "PT Mooi Sentra Wisata",
      category: "Hospitality & Leisure Park",
      description: "Driving demand generation for an integrated nature tourism destination — spanning attractions, villas, and leisure experiences.",
      assets: ["Taman Wisata Bougenville", "Luxury Villa Clusters"],
      logo: MooiLogo,
      galleryImages: [MooiImg1, MooiImg2, MooiImg3, MooiImg4],
      partnerGroups: [
        {
          title: "Villa Clusters",
          items: ["Forest House Villa", "Mooi Lake House", "Dandenong Villas", "Provincial Villas", "Riverside Villas", "and others"]
        }
      ]
    }
  ],
  expertise: [
    "Growth Strategy & Execution",
    "Performance Marketing Systems (Google/Meta)",
    "Brand Partnerships & Activation",
    "SEO & Search Visibility",
    "Data Analytics & Business Intelligence",
    "Budget Optimization & ROI Management"
  ],
  strategicSpecializations: [
    "Building predictable marketing-to-revenue systems",
    "Translating data into clear business direction",
    "Scaling acquisition while protecting efficiency",
    "Leading cross-functional execution",
    "Operating in fast-moving business environments"
  ],
  contact: {
    email: "ho031.hadi@gmail.com",
    linkedin: "www.linkedin.com/in/mahasinhadiyatulloh",
    whatsapp: "081224178271"
  }
};