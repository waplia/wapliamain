// Real Waplia Digital Solutions company information, scraped from waplia.com.
// All values appear publicly on every page of the live site.
export interface Office {
  key: string;
  city: string;
  country: string;
  countryCode: string;
  type: "HQ" | "Branch" | "Registered";
  line1: string;
  line2?: string;
  region?: string;
  postal?: string;
  phone?: string;
  full: string;
}

export const OFFICES: Office[] = [
  {
    key: "jaipur",
    city: "Jaipur",
    country: "India",
    countryCode: "IN",
    type: "HQ",
    line1: "D-829, Sector 5, Malviya Nagar",
    region: "Rajasthan",
    postal: "302017",
    phone: "+91 9257062022",
    full: "D-829, Sector 5, Malviya Nagar, Jaipur, Rajasthan 302017, India",
  },
  {
    key: "hong-kong",
    city: "Hong Kong",
    country: "Hong Kong",
    countryCode: "HK",
    type: "Branch",
    line1: "Unit B, 17/F, Sun Cheong Industrial Building",
    line2: "1 Cheung Lee Street, Chai Wan",
    full: "Unit B, 17/F, Sun Cheong Industrial Building, 1 Cheung Lee Street, Chai Wan, Hong Kong",
  },
  {
    key: "london",
    city: "London",
    country: "United Kingdom",
    countryCode: "GB",
    type: "Branch",
    line1: "71-75 Shelton Street",
    line2: "Covent Garden",
    postal: "WC2H 9JQ",
    full: "71-75 Shelton Street, Covent Garden, London WC2H 9JQ, United Kingdom",
  },
  {
    key: "dubai",
    city: "Dubai",
    country: "United Arab Emirates",
    countryCode: "AE",
    type: "Branch",
    line1: "Building A1, Office 65566",
    line2: "IFZA Business Park, DDP, Dubai Silicon Oasis",
    full: "Building A1, Office 65566, IFZA Business Park, DDP, Dubai Silicon Oasis, Dubai, United Arab Emirates",
  },
  {
    key: "wyoming",
    city: "Sheridan",
    country: "United States",
    countryCode: "US",
    type: "Registered",
    line1: "30 N Gould St, Ste R",
    region: "Wyoming",
    postal: "82801",
    full: "30 N Gould St, Ste R, Sheridan, Wyoming 82801, United States",
  },
];

export const COMPANY = {
  legalName: "Waplia Digital Solutions",
  shortName: "Waplia",
  tagline: "Accelerate Your Online Presence with Smart Solutions",
  description:
    "Waplia Digital Solutions is an international company in technology and digital transformation that assists companies worldwide to innovate, scale, and succeed in the digital age. We focus on web development, mobile app development, AI solutions, eCommerce sites, and cloud solutions.",
  url: "https://waplia.com",
  email: "Info@waplia.com",
  phones: ["+91 9257062022", "+91 83060 20200"],
  address: {
    line1: "D-829, Sector 5, Malviya Nagar",
    city: "Jaipur",
    state: "Rajasthan",
    postal: "302017",
    country: "India",
    full: "D-829, Sector 5, Malviya Nagar, Jaipur, Rajasthan 302017",
  },
  countriesServed: 70,
  regions: ["USA", "UK", "UAE", "Hong Kong", "India"],
  social: {
    facebook: "https://www.facebook.com/waplia",
    instagram: "https://www.instagram.com/wapliadigital",
    pinterest: "https://in.pinterest.com/Waplia_Digital_Solutions",
    twitter: "https://twitter.com/",
  },
  offices: OFFICES,
} as const;
