
export interface ContactInfo {
  email: string;
  whatsapp: string;
  linkedin: string;
}

export interface PartnerGroup {
  title: string;
  items: string[];
}

export interface JodamoCompany {
  name: string;
  category: string;
  description: string;
  assets: string[];
  partnerGroups?: PartnerGroup[];
  logo?: string;
  galleryImages?: string[];
}

export interface PortfolioData {
  name: string;
  title: string;
  summary: string;
  supportingLine: string;
  heroTagline: string;
  jodamoGroup: JodamoCompany[];
  expertise: string[];
  strategicSpecializations: string[];
  contact: ContactInfo;
}
