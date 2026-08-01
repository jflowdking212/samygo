export type Service = {
  code: string;
  title: string;
  summary: string;
  detail: string;
  icon: "clearing" | "supply" | "building" | "transport" | "oil" | "rep" | "cleaning";
};

export const SERVICES: Service[] = [
  {
    code: "01",
    title: "Clearing & Forwarding",
    summary:
      "Fast, compliant customs clearance and freight forwarding for import and export cargo.",
    detail:
      "We manage documentation, customs duty processing, port coordination, and cargo release so your shipments move without delay, whether by air, sea, or land.",
    icon: "clearing",
  },
  {
    code: "02",
    title: "Supply of Goods & Materials",
    summary:
      "Reliable procurement and supply of industrial, construction, and corporate materials.",
    detail:
      "From bulk raw materials to specialised equipment, we source and deliver on schedule, backed by vetted suppliers and transparent pricing.",
    icon: "supply",
  },
  {
    code: "03",
    title: "Building Installation",
    summary:
      "Construction and installation services for residential, commercial, and industrial sites.",
    detail:
      "Our teams handle structural installation, fittings, and finishing work, coordinated end-to-end with site supervision and quality checks.",
    icon: "building",
  },
  {
    code: "04",
    title: "Transportation",
    summary:
      "Dependable haulage and logistics for cargo, equipment, and personnel across Nigeria.",
    detail:
      "A maintained fleet and experienced drivers move your goods safely between sites, ports, and warehouses on tight, trackable schedules.",
    icon: "transport",
  },
  {
    code: "05",
    title: "Oil & Gas Contracting",
    summary:
      "Specialised contracting support for upstream and downstream oil & gas operations.",
    detail:
      "We provide manpower, logistics coordination, and site support for oil and gas projects, run to industry safety and compliance standards.",
    icon: "oil",
  },
  {
    code: "06",
    title: "Customer Representation",
    summary:
      "On-ground representation that protects your interests with local expertise.",
    detail:
      "We act on your behalf with regulators, vendors, and site contacts, ensuring your projects have a trusted presence wherever they need one.",
    icon: "rep",
  },
  {
    code: "07",
    title: "Cleaning Services",
    summary:
      "Professional cleaning for corporate, industrial, and residential facilities.",
    detail:
      "Scheduled or one-off cleaning carried out by trained crews, using the right equipment for offices, sites, and facilities of any size.",
    icon: "cleaning",
  },
];

export const FAQS = [
  {
    q: "What services does Sammy-Go Multi-Purpose Investment Nig. Ltd provide?",
    a: "We offer a wide range of services including clearing and forwarding, supply of goods and materials, building installation, customer representation, transportation, cleaning services, and oil and gas contracting. We serve both private and corporate clients across Nigeria.",
  },
  {
    q: "Where is Sammy-Go located?",
    a: "Our office is at 1 SAMMY-GO STREET, OFF COMPREHENSIVE ROAD, OKUGBE OKPELLA,  EDO STATE. You can also reach us by phone at +234 805 496 9278, or email info@sammygomultipurpose.com.",
  },
  {
    q: "Do you handle large-scale or long-term contracts?",
    a: "Yes, we specialise in both short-term and long-term contracts. Our team is equipped to handle projects of various sizes across multiple sectors, including oil and gas, construction, and logistics.",
  },
];

export const TEAM = [
  {
    name: "Samuel Eshieshi",
    role: "Founder / CEO",
    image: "/images/team-samuel-eshieshi.jpg",
  },
  {
    name: "Dr. Andrew O. Eshieshi",
    role: "General Manager",
    image: "/images/team-andrew-eshieshi.jpg",
  },
  {
    name: "Mr. Daniel I. Tunde",
    role: "Admin Manager",
    image: "/images/team-daniel-tunde.jpg",
  },
  {
    name: "Joseph Monday",
    role: "Business Development Manager",
    image: "/images/team-joseph-monday.jpg",
  },
];

