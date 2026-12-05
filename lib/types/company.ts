export interface CompanyInfo {
  name: string;
  legalName: string | null;
  tagline: string;
  description: string;
  fullDescription: string | null;
  foundedYear: number | null;
  email: string;
  phone: string | null;
  website: string | null;
  location: string | null;
  logo: string;
  brandMark: string | null;
  mission: string | null;
  vision: string | null;
  coreValues: string[];
}

export interface CompanyStat {
  id: string;
  label: string;
  value: string | number;
  suffix?: string;
  prefix?: string;
  displayOrder: number;
}

export interface CompanyValue {
  id: string;
  title: string;
  description: string;
}
