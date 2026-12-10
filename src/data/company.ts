export interface NavigationItem {
  label: string;
  href: string;
}

export interface CoreValue {
  number: string;
  title: string;
  description: string;
  iconName:
    | "shield-check"
    | "award"
    | "check-circle"
    | "users"
    | "cpu"
    | "heart-handshake"
    | "landmark";
}

export interface ExpectationGroup {
  id: string;
  title: string;
  audience: string;
  items: string[];
}

export interface ContactPlaceholder {
  id: "phone" | "email" | "address" | "whatsapp";
  label: string;
  placeholder: string;
  note: string;
}

export const COMPANY_INFO = {
  name: "Primecore Security Services",
  shortName: "PRIMECORE",
  subName: "SECURITY SERVICES",
  slogan: "Your Safety, Our Priority.",
  location: "Zambia",
  heroSupportingStatement:
    "Professional security solutions dedicated to protecting lives, property and business investments while giving individuals, businesses and institutions confidence and peace of mind.",
} as const;

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Values", href: "#values" },
  { label: "Our Expectations", href: "#expectations" },
  { label: "Contact Us", href: "#contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "About Primecore",
  heading: "Dedicated to Safeguarding People, Property and Business Investments",
  paragraphs: [
    "Primecore Security Services is a professional security service provider operating in Zambia, committed to safeguarding lives, property and business investments for individuals, businesses and institutions.",
    "We approach every assignment with discipline, integrity and careful attention to operational standards—delivering dependable protection that enables our clients to operate with confidence and peace of mind.",
    "Beyond day-to-day protection, we focus on building lasting professional relationships grounded in mutual respect, clear communication and accountable service delivery.",
  ],
} as const;

export const VISION_CONTENT = {
  title: "Our Vision",
  paragraphs: [
    "To become one of Zambia's leading and most trusted security service providers, recognised for professionalism, integrity, innovation and excellence in safeguarding lives, property and business investments.",
    "We aspire to build a safer and more secure environment where individuals, businesses and institutions can operate with confidence and peace of mind.",
  ],
} as const;

export const MISSION_CONTENT = {
  title: "Our Mission",
  paragraphs: [
    "To deliver reliable, efficient and professional security solutions through a highly trained workforce, modern security practices and a commitment to protecting our clients' people, assets and investments.",
    "We are committed to building lasting partnerships with our clients while contributing to national development through employment creation, skills development and responsible business practices.",
  ],
} as const;

export const CORE_VALUES: CoreValue[] = [
  {
    number: "01",
    title: "Integrity",
    description:
      "We uphold honesty, transparency and ethical conduct in everything we do.",
    iconName: "shield-check",
  },
  {
    number: "02",
    title: "Professionalism",
    description:
      "We maintain high standards of discipline, appearance, conduct and service delivery.",
    iconName: "award",
  },
  {
    number: "03",
    title: "Commitment",
    description:
      "We remain dedicated to protecting our clients and fulfilling every responsibility entrusted to us.",
    iconName: "check-circle",
  },
  {
    number: "04",
    title: "Teamwork",
    description:
      "We believe that effective security is achieved through cooperation, communication and shared responsibility.",
    iconName: "users",
  },
  {
    number: "05",
    title: "Innovation",
    description:
      "We embrace modern security technologies and improved methods to respond to emerging security challenges.",
    iconName: "cpu",
  },
  {
    number: "06",
    title: "Customer Satisfaction",
    description:
      "We put our clients first and strive to exceed their expectations through dependable service.",
    iconName: "heart-handshake",
  },
  {
    number: "07",
    title: "Responsibility",
    description:
      "We recognise our role in creating employment, empowering communities and contributing to Zambia's economic development.",
    iconName: "landmark",
  },
];

export const EXPECTATIONS_INTRO =
  "At Primecore Security Services, we expect the following from our employees, clients and business partners:";

export const EXPECTATION_GROUPS: ExpectationGroup[] = [
  {
    id: "employees",
    title: "From Our Employees",
    audience: "Personnel Standards",
    items: [
      "High levels of discipline and professionalism.",
      "Honesty, loyalty and accountability.",
      "Respect for clients, colleagues and the public.",
      "Punctuality and commitment to assigned duties.",
      "Confidentiality and protection of clients' information.",
      "Continuous improvement and willingness to learn.",
    ],
  },
  {
    id: "clients",
    title: "From Our Clients",
    audience: "Client Partnership",
    items: [
      "Mutual respect and professional cooperation.",
      "Clear communication and timely feedback.",
      "Compliance with agreed contractual obligations.",
      "A collaborative approach towards maintaining secure environments.",
    ],
  },
  {
    id: "partners",
    title: "From Our Business Partners",
    audience: "Supplier & Partner Conduct",
    items: [
      "Transparency and accountability.",
      "Ethical business practices.",
      "Mutual trust and respect.",
      "Long-term professional relationships.",
    ],
  },
];

export const CONTACT_PLACEHOLDERS: ContactPlaceholder[] = [
  {
    id: "phone",
    label: "Company Telephone Number",
    placeholder: "[Company Telephone Number — To Be Supplied]",
    note: "Official telephone line pending publication",
  },
  {
    id: "email",
    label: "Company Email Address",
    placeholder: "[Company Email Address — To Be Supplied]",
    note: "Official corporate email pending publication",
  },
  {
    id: "address",
    label: "Physical Business Address",
    placeholder: "[Physical Business Address, Zambia — To Be Supplied]",
    note: "Zambia office street address pending publication",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Contact",
    placeholder: "[WhatsApp Contact Number — To Be Supplied]",
    note: "Official WhatsApp business line pending publication",
  },
];
