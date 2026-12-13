export interface ServicePackage {
  name: string;
  priceLabel: string;
  numericBase: number;
  turnaround: string;
  badge?: string;
  included: string[];
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface TradeServiceDetail {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  overview: string;
  icon: "ClipboardCheck" | "Award" | "Truck" | "Warehouse" | "FileCheck" | "Shield";
  gradient: string;
  accentBg: string;
  slaBadge: string;
  startingPrice: string;
  turnaround: string;
  coverageCountries: string;
  highlights: string[];
  deliverables: {
    title: string;
    detail: string;
    standard: string;
  }[];
  processSteps: ServiceProcessStep[];
  packages: ServicePackage[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
  baseRatePercent: number;
  minimumFeeUsd: number;
}

export const TRADE_SERVICE_DETAILS: TradeServiceDetail[] = [
  {
    slug: "inspection",
    title: "Inspection Services",
    shortTitle: "Inspection",
    tagline: "Zero-defect quality verification & audited factories before balance payment",
    overview:
      "Deploy ISO 17020 accredited inspectors directly to supplier factories across 90+ manufacturing hubs. Verify BOM compliance, AQL defect sampling, carton drop tests, and container loading supervision within 48 hours.",
    icon: "ClipboardCheck",
    gradient: "from-blue-600 to-blue-800",
    accentBg: "bg-blue-50 text-blue-700 border-blue-200",
    slaBadge: "24h Same-Day PDF Report",
    startingPrice: "$249 / man-day",
    turnaround: "24–48 Hours",
    coverageCountries: "95+ Manufacturing Hubs",
    highlights: ["Pre-shipment inspection (PSI)", "Factory & social audit", "During production (DUPRO)", "Container loading check"],
    deliverables: [
      {
        title: "Pre-Shipment Inspection (PSI)",
        detail: "ANSI/ASQ Z1.4 (ISO 2859-1) AQL sampling when 80–100% of cargo is packed for export.",
        standard: "ISO 2859-1 / AQL 2.5",
      },
      {
        title: "Factory Capacity & Quality Audit",
        detail: "Verify production lines, machinery calibration, raw material storage, and ISO 9001 QMS.",
        standard: "ISO 9001 / SA8000",
      },
      {
        title: "Electrical, Safety & Stress Tests",
        detail: "On-site Hi-Pot dielectric testing, torque checks, barcode scan accuracy, and drop tests.",
        standard: "ISTA 2A / IEC 61010",
      },
      {
        title: "Container Loading Supervision (CLS)",
        detail: "Monitor container hygiene, carton count, weight distribution, and tamper-evident seal lock.",
        standard: "CTPAT Container Seal",
      },
    ],
    processSteps: [
      { step: "01", title: "Book & Share PO Specs", description: "Submit supplier address, packing list, and golden-sample tolerance sheet." },
      { step: "02", title: "Inspector Dispatched", description: "Certified local QA engineer arrives at the factory within 24–48 hours." },
      { step: "03", title: "AQL Lab & Function Checks", description: "High-res photo evidence, barcode verification, and measurement logs recorded." },
      { step: "04", title: "Pass / Fail Decision Report", description: "Interactive Pass/Hold/Fail inspection report delivered before you release balance wire." },
    ],
    packages: [
      {
        name: "Standard PSI",
        priceLabel: "$249",
        numericBase: 249,
        turnaround: "24h Report",
        included: ["1 Inspector Man-Day", "AQL 2.5 Sampling", "HD Defect Photo Pack", "Quantity & Packaging Check"],
      },
      {
        name: "Full Audit + Lab Check",
        priceLabel: "$449",
        numericBase: 449,
        turnaround: "24h Report",
        badge: "Most Popular",
        included: ["Factory Audit + PSI Combined", "Functional & Hi-Pot Testing", "Barcode & Carton Drop Test", "Direct Video Call with Inspector"],
      },
      {
        name: "Enterprise Production Suite",
        priceLabel: "$890",
        numericBase: 890,
        turnaround: "Dedicated QA",
        included: ["DUPRO + PSI + Container Loading", "Lab Sample Sealing & Courier", "Supplier CAPA Follow-Up", "Multi-SKU Dedicated Team"],
      },
    ],
    faqs: [
      {
        question: "How quickly can an inspector reach a factory in China, India, or Vietnam?",
        answer: "In tier-1 manufacturing zones (Shenzhen, Ningbo, Pune, Mumbai, Ho Chi Minh, Istanbul, Stuttgart), we dispatch within 24–48 hours of booking.",
      },
      {
        question: "What happens if defects exceed our AQL limit?",
        answer: "The report automatically flags 'FAIL' or 'HOLD' with geo-tagged defect photos so you can instruct the factory to rework faulty units before final payment.",
      },
      {
        question: "Do you inspect machinery and raw chemical batches too?",
        answer: "Yes — we pair specialist mechanical and chemical QA inspectors for CNC machinery, valves, solar modules, polymers, and agricultural commodities.",
      },
    ],
    relatedSlugs: ["certification", "customs", "insurance"],
    baseRatePercent: 0.25,
    minimumFeeUsd: 249,
  },
  {
    slug: "certification",
    title: "Certification",
    shortTitle: "Certification",
    tagline: "Global product compliance — CE, UL, FCC, FDA, ISO & RoHS laboratory testing",
    overview:
      "Fast-track international regulatory approvals with accredited ISO 17025 testing laboratories. Avoid port holds and customs seizures by certifying electronics, PPE, machinery, cosmetics, and food contact goods upfront.",
    icon: "Award",
    gradient: "from-amber-500 to-orange-600",
    accentBg: "bg-amber-50 text-amber-800 border-amber-200",
    slaBadge: "ISO 17025 Accredited Labs",
    startingPrice: "$480 / standard",
    turnaround: "5–10 Business Days",
    coverageCountries: "160+ Regulatory Jurisdictions",
    highlights: ["CE & UKCA Technical File", "FDA Registration & FSVP", "RoHS / REACH Lab Screening", "ISO 9001 & ISO 13485 Audit"],
    deliverables: [
      {
        title: "CE Marking & EU Declaration",
        detail: "LVD, EMC, RED, and Machinery Directive conformity testing with EU Technical Documentation.",
        standard: "2014/35/EU & EMC",
      },
      {
        title: "RoHS & REACH Chemical Screening",
        detail: "Heavy metal (Pb, Cd, Hg, Cr6+) and SVHC phthalate wet-lab chemical verification.",
        standard: "RoHS 3 / EU REACH",
      },
      {
        title: "FDA & Food-Contact Clearance",
        detail: "US FDA facility registration, DUNS linkage, 510(k) device guidance, and FCM migration tests.",
        standard: "FDA 21 CFR",
      },
      {
        title: "FCC / UL Safety Testing",
        detail: "RF wireless compliance and UL industrial electrical safety benchmark certification.",
        standard: "FCC Part 15 / UL 62368",
      },
    ],
    processSteps: [
      { step: "01", title: "Compliance Gap Audit", description: "Share product BOM, schematics, and destination countries to map required standards." },
      { step: "02", title: "Sample Dispatch to Lab", description: "Priority courier pickup sends sealed factory samples to our ISO 17025 partner lab." },
      { step: "03", title: "Bench Testing & Review", description: "Engineers perform EMC, chemical, safety, or biocompatibility testing." },
      { step: "04", title: "Certificate & Customs Pack", description: "Receive stamped PDF test reports, DoC templates, and QR-verifiable certificates." },
    ],
    packages: [
      {
        name: "Single Standard Lab Test",
        priceLabel: "$480",
        numericBase: 480,
        turnaround: "5–7 Days",
        included: ["RoHS or EMC Single Directive", "Accredited Lab Test Report", "Digital QR Verification", "Pre-Check Documentation Review"],
      },
      {
        name: "Export Readiness Bundle",
        priceLabel: "$1,150",
        numericBase: 1150,
        turnaround: "7–10 Days",
        badge: "Best Value",
        included: ["CE + RoHS + FCC Combined", "Full Technical File Compilation", "Label & Packaging Artwork Check", "Customs Pre-Clearance Dossier"],
      },
      {
        name: "Medical / Industrial Enterprise",
        priceLabel: "$2,400",
        numericBase: 2400,
        turnaround: "10–14 Days",
        included: ["ISO 13485 / CE MDR / UL Path", "EU Authorized Rep Liaison", "Multi-Market Regulatory Roadmap", "Dedicated Compliance Lead"],
      },
    ],
    faqs: [
      {
        question: "Are your test reports accepted by Amazon, EU Customs, and US CBP?",
        answer: "Yes. All compliance testing is executed at ILAC-MRA / ISO 17025 accredited laboratories accepted by major marketplaces and border authorities.",
      },
      {
        question: "Can you verify an existing supplier certificate for authenticity?",
        answer: "Yes — we verify supplier CE/ISO/FDA certificates directly against issuing registrar databases before you place a deposit.",
      },
      {
        question: "How many product samples are required for lab testing?",
        answer: "Most electronics and apparel tests require 2–3 production-line units; non-destructive testing samples can be returned upon request.",
      },
    ],
    relatedSlugs: ["inspection", "customs", "logistics"],
    baseRatePercent: 0.45,
    minimumFeeUsd: 480,
  },
  {
    slug: "logistics",
    title: "Logistics & Shipping",
    shortTitle: "Logistics",
    tagline: "Multimodal FCL/LCL sea, priority air, rail & door-to-door global freight forwarding",
    overview:
      "Lock in contracted tier-1 ocean and air space with Maersk, MSC, DHL, and Kuehne+Nagel directly through TradeVerse. Track containers live from factory gate to final warehouse dock under EXW, FOB, CIF, or DDP terms.",
    icon: "Truck",
    gradient: "from-emerald-600 to-teal-700",
    accentBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    slaBadge: "Guaranteed Space Allocation",
    startingPrice: "$185 / CBM (LCL)",
    turnaround: "2–35 Days (Mode Dependent)",
    coverageCountries: "190+ Destination Ports",
    highlights: ["FCL & LCL Ocean Freight", "Express & Priority Air Cargo", "DDP Door-to-Door Delivery", "GPS Container Telemetry"],
    deliverables: [
      {
        title: "Ocean FCL & Consolidated LCL",
        detail: "20ft, 40ft High-Cube, and Reefer space across major Asia–EU/US/MENA maritime lanes.",
        standard: "Incoterms FOB / CIF / DDP",
      },
      {
        title: "Priority & Cold-Chain Air Freight",
        detail: "Airport-to-airport and door-to-door air cargo for urgent electronics, pharma, and apparel.",
        standard: "IATA DGR / CEIV",
      },
      {
        title: "Live Milestone & Vessel Tracking",
        detail: "Automated Bill of Lading status, AIS vessel feed, and customs release alerts.",
        standard: "DCSA Track & Trace",
      },
      {
        title: "First-Mile & Last-Mile Trucking",
        detail: "Synchronized factory pickup, port drayage, and liftgate pallet delivery to FBA/3PL.",
        standard: "GPS E-POD",
      },
    ],
    processSteps: [
      { step: "01", title: "Submit Cargo & Lane", description: "Enter origin port, destination postal code, weight/CBM, and desired Incoterms." },
      { step: "02", title: "Carrier & Rate Lock", description: "Compare verified Sea, Air, and Rail schedules with zero hidden destination surcharges." },
      { step: "03", title: "Booking & Export Pickup", description: "TradeVerse coordinates factory pickup, VGM weighing, and Master Bill of Lading." },
      { step: "04", title: "Customs & Final Delivery", description: "Cargo clears destination port seamlessly and arrives at your warehouse dock." },
    ],
    packages: [
      {
        name: "Consolidated LCL Sea",
        priceLabel: "$185 / CBM",
        numericBase: 185,
        turnaround: "22–32 Days",
        included: ["Port-to-Port or Door Delivery", "Weekly Direct Sailings", "Export Consolidation", "Live Shipment Tracking"],
      },
      {
        name: "Express Air Freight",
        priceLabel: "$4.90 / kg",
        numericBase: 490,
        turnaround: "3–6 Days",
        badge: "Fastest",
        included: ["Priority Airline Allocation", "Security Screening Included", "Pre-Alert Customs Sync", "Door-to-Door DDP Option"],
      },
      {
        name: "Full Container (40' HC FCL)",
        priceLabel: "$2,650",
        numericBase: 2650,
        turnaround: "18–30 Days",
        included: ["Dedicated 40ft High-Cube", "21 Days Free Detention Negotiation", "VGM & Seal Management", "Dedicated Route Coordinator"],
      },
    ],
    faqs: [
      {
        question: "Do you support DDP shipping straight to Amazon FBA or private warehouses?",
        answer: "Yes. Our DDP (Delivered Duty Paid) lane handles export customs, main freight, import duties, and appointment-scheduled pallet delivery.",
      },
      {
        question: "Can I combine cargo from multiple suppliers in one container?",
        answer: "Yes — use our consolidation warehouses in Shenzhen, Ningbo, Mumbai, or Rotterdam to merge multiple supplier orders into one FCL load.",
      },
      {
        question: "Are lithium batteries and industrial chemicals accepted?",
        answer: "Yes, with UN38.3 / MSDS documentation our IATA DGR and IMDG certified carriers handle Class 9 batteries and approved chemicals.",
      },
    ],
    relatedSlugs: ["warehousing", "customs", "insurance"],
    baseRatePercent: 3.2,
    minimumFeeUsd: 350,
  },
  {
    slug: "warehousing",
    title: "Warehousing",
    shortTitle: "Warehousing",
    tagline: "Bonded & FTZ fulfillment hubs with real-time WMS inventory & cross-docking",
    overview:
      "Store bulk imports near key consumption markets in Rotterdam, Los Angeles, Dubai Jebel Ali, Singapore, Shenzhen, and Nhava Sheva. Defer import duties in bonded FTZ zones while executing kitting, re-labeling, and regional B2B fulfillment.",
    icon: "Warehouse",
    gradient: "from-purple-600 to-indigo-700",
    accentBg: "bg-purple-50 text-purple-700 border-purple-200",
    slaBadge: "32 Global FTZ & Bonded Hubs",
    startingPrice: "$14 / pallet / mo",
    turnaround: "Same-Day Receiving",
    coverageCountries: "US, EU, UAE, CN, IN, SG",
    highlights: ["Bonded & FTZ Duty Deferral", "Pick, Pack & Kitting", "Temperature-Controlled Bays", "Cross-Docking & Deconsolidation"],
    deliverables: [
      {
        title: "Bonded & Free-Trade Zone Storage",
        detail: "Hold inventory duty-free inside customs-bonded facilities until downstream buyer release.",
        standard: "ISO 28000 Security",
      },
      {
        title: "Cross-Docking & Container Destuffing",
        detail: "24-hour container unloading, palletization, stretch-wrapping, and LTL regional dispatch.",
        standard: "24h Turnaround SLA",
      },
      {
        title: "Live Cloud WMS & Barcode Sync",
        detail: "Real-time SKU lot counts, serial/expiry tracking, and low-stock reorder thresholds.",
        standard: "EDI / API / CSV Sync",
      },
      {
        title: "Value-Added Assembly & Labeling",
        detail: "Apply FNSKU, GS1 barcodes, country-of-origin stickers, and regional voltage manuals.",
        standard: "GS1 Standards",
      },
    ],
    processSteps: [
      { step: "01", title: "Select Hub & Capacity", description: "Choose bonded or standard ambient/cold pallets near your target buyers." },
      { step: "02", title: "Inbound ASN & Receiving", description: "Cargo arrives by truck or container and is barcode-scanned into WMS within 24h." },
      { step: "03", title: "Manage & Kit Online", description: "Trigger repacking, bundle kitting, or QC re-checks from your dashboard." },
      { step: "04", title: "Dispatch On Demand", description: "Release single pallets or full truckloads to regional distributors next-day." },
    ],
    packages: [
      {
        name: "Flex Pallet Storage",
        priceLabel: "$14 / pallet / mo",
        numericBase: 280,
        turnaround: "Same-Day Access",
        included: ["No Long-Term Lock-In", "WMS Portal Access", "Inbound Barcode Scan", "24/7 CCTV & Fire Suppression"],
      },
      {
        name: "Bonded FTZ Hub Plan",
        priceLabel: "$590 / mo",
        numericBase: 590,
        turnaround: "Duty Deferred",
        badge: "Popular for Importers",
        included: ["Up to 30 Bonded Pallets", "Container Destuffing Included", "Zero Upfront Import Tariff", "Partial Customs Release"],
      },
      {
        name: "Omnichannel 3PL Fulfillment",
        priceLabel: "$1,450 / mo",
        numericBase: 1450,
        turnaround: "SLA 99.8% Accuracy",
        included: ["75 Pallets + Pick/Pack", "EDI / ERP API Integration", "B2B Retailer Compliance Prep", "Dedicated Hub Supervisor"],
      },
    ],
    faqs: [
      {
        question: "How does bonded warehousing help my cash flow?",
        answer: "In bonded FTZ warehouses (Dubai, Rotterdam, US FTZ), you only pay import customs duties when goods leave storage for local sale — re-exports leave duty-free.",
      },
      {
        question: "Do you handle cold storage for food and medical products?",
        answer: "Yes, chilled (2–8°C) and climate-controlled (15–25°C) bays with continuous 21 CFR data loggers are available at key port hubs.",
      },
      {
        question: "Can TradeVerse inspectors check inventory while stored at the hub?",
        answer: "Yes, our warehouse teams allow authorized inspectors to pull samples or verify cartons directly on the warehouse floor.",
      },
    ],
    relatedSlugs: ["logistics", "customs", "inspection"],
    baseRatePercent: 1.1,
    minimumFeeUsd: 280,
  },
  {
    slug: "customs",
    title: "Custom Clearance",
    shortTitle: "Custom Clearance",
    tagline: "Automated HS code classification, duty optimization & border brokerage worldwide",
    overview:
      "Prevent expensive demurrage and port holds with licensed customs brokers across 120+ maritime and air gateways. We audit Commercial Invoices, Packing Lists, Certificates of Origin, and FTA tariff exemptions before vessel arrival.",
    icon: "FileCheck",
    gradient: "from-teal-600 to-cyan-700",
    accentBg: "bg-teal-50 text-teal-800 border-teal-200",
    slaBadge: "Pre-Arrival Clearance SLA",
    startingPrice: "$125 / entry",
    turnaround: "4–12 Hours",
    coverageCountries: "120+ Port Gateways",
    highlights: ["6/10-Digit HS Classification", "FTA & Duty Drawback Audit", "ISF 10+2 & ENS Filings", "Brokerage + Phytosanitary"],
    deliverables: [
      {
        title: "Precision HS / HTSUS Code Audit",
        detail: "Binding tariff classification check to minimize duty overpayment and audit penalties.",
        standard: "WCO HS 2022–2026",
      },
      {
        title: "Certificate of Origin & FTA Prep",
        detail: "Form A, EUR.1, USMCA, and RCEP preferential origin filings to unlock 0%–5% tariffs.",
        standard: "Preferential Trade Agreements",
      },
      {
        title: "Electronic Border Declarations",
        detail: "US CBP ACE / ISF 10+2, EU ICS2 ENS, UK CDS, and India ICEGATE EDI clearance.",
        standard: "Single-Window EDI",
      },
      {
        title: "Agency & PGA Release Handling",
        detail: "Coordinated FDA Prior Notice, USDA/APHIS phytosanitary, EPA, and BIS approvals.",
        standard: "Multi-Agency Clearance",
      },
    ],
    processSteps: [
      { step: "01", title: "Upload Trade Documents", description: "Submit Commercial Invoice, Packing List, B/L or AWB, and product specs." },
      { step: "02", title: "HS & Compliance Screening", description: "Licensed brokers validate HS codes, anti-dumping exposure, and FTA eligibility." },
      { step: "03", title: "Pre-Arrival EDI Filing", description: "Electronic entry filed with port customs 48 hours ahead of vessel/aircraft ETA." },
      { step: "04", title: "Duty Settlement & Release", description: "Receive official Customs Release Notice and pick up cargo with zero demurrage." },
    ],
    packages: [
      {
        name: "Single Import/Export Entry",
        priceLabel: "$125",
        numericBase: 125,
        turnaround: "< 12 Hours",
        included: ["Up to 5 HS Line Items", "ISF / Pre-Arrival Filing", "Document Accuracy Check", "Digital Customs Release"],
      },
      {
        name: "Priority Clearance + FTA Pack",
        priceLabel: "$295",
        numericBase: 295,
        turnaround: "< 6 Hours",
        badge: "Most Popular",
        included: ["Up to 25 HS Line Items", "FTA / Origin Duty Optimization", "PGA (FDA / CE) Clearance Sync", "Duty Outlay Support"],
      },
      {
        name: "High-Volume Trade Retainer",
        priceLabel: "$950 / mo",
        numericBase: 950,
        turnaround: "Priority Desk",
        included: ["10 Monthly Entries Included", "Annual HS Classification Database", "Duty Drawback Recovery", "Dedicated Licensed Broker"],
      },
    ],
    faqs: [
      {
        question: "How early should I submit customs documents to avoid port storage fees?",
        answer: "Submit Commercial Invoice, Packing List, and draft B/L at least 72 hours before vessel arrival (or upon takeoff for air freight) for pre-arrival clearance.",
      },
      {
        question: "Can you help reduce customs duties legally through FTAs?",
        answer: "Yes. Our brokers check USMCA, EU FTAs, ASEAN, and India-UAE CEPA rules of origin and prepare valid Certificates of Origin to eliminate unnecessary tariffs.",
      },
      {
        question: "What if customs flags our container for X-ray or physical exam?",
        answer: "Our local port coordinator attends examinations, submits supplementary technical datasheets immediately, and expedites release to minimize demurrage.",
      },
    ],
    relatedSlugs: ["certification", "logistics", "warehousing"],
    baseRatePercent: 0.35,
    minimumFeeUsd: 125,
  },
  {
    slug: "insurance",
    title: "Trade Insurance",
    shortTitle: "Trade Insurance",
    tagline: "All-risks marine cargo, export credit & product liability underwriting",
    overview:
      "Protect your working capital from ocean storm damage, theft, general average claims, buyer insolvency, and product liability lawsuits. Generate instant ICC(A) All-Risks certificates in minutes for L/C and bank compliance.",
    icon: "Shield",
    gradient: "from-rose-600 to-red-700",
    accentBg: "bg-rose-50 text-rose-700 border-rose-200",
    slaBadge: "Instant Policy Certificate",
    startingPrice: "0.18% of Cargo Value",
    turnaround: "Instant Policy Issuance",
    coverageCountries: "Global Warehouse-to-Warehouse",
    highlights: ["ICC(A) All-Risks Marine Policy", "110% CIF Invoice Valuation", "Buyer Credit Default Cover", "General Average & Salvage"],
    deliverables: [
      {
        title: "ICC(A) All-Risks Marine Cargo Policy",
        detail: "Warehouse-to-warehouse protection covering sea, air, rail, and inland transit at 110% CIF.",
        standard: "Institute Cargo Clauses (A)",
      },
      {
        title: "Export Trade Credit Insurance",
        detail: "Up to 90% indemnification against commercial buyer bankruptcy or protracted default on net terms.",
        standard: "Basel-Compliant Cover",
      },
      {
        title: "General Average & War/Strikes Cover",
        detail: "Full marine salvage bond posting so your container isn't detained during carrier GA incidents.",
        standard: "York-Antwerp Rules",
      },
      {
        title: "Fast 14-Day Digital Claims Desk",
        detail: "Dedicated marine surveyors and direct settlement without multi-month insurer backlogs.",
        standard: "14-Day Claim SLA",
      },
    ],
    processSteps: [
      { step: "01", title: "Enter Shipment or Invoice Value", description: "Provide Commercial Invoice value (up to 110% CIF), commodity, and route." },
      { step: "02", title: "Review Live Premium Rate", description: "Transparent all-risks premium calculated instantly with zero policy issuance fees." },
      { step: "03", title: "Download Countersigned Certificate", description: "Receive an L/C-ready insurance certificate ready for bank presentation." },
      { step: "04", title: "Protected Door-to-Door", description: "Submit photo/survey evidence online anytime within 30 days of arrival if loss occurs." },
    ],
    packages: [
      {
        name: "Single Shipment ICC(A)",
        priceLabel: "From $75",
        numericBase: 75,
        turnaround: "Instant PDF",
        included: ["110% CIF Cargo Coverage", "Warehouse-to-Warehouse", "Theft, Moisture & Breakage", "L/C Bank Compliant Certificate"],
      },
      {
        name: "Cargo + Credit Shield",
        priceLabel: "From $290",
        numericBase: 290,
        turnaround: "24h Buyer Vetting",
        badge: "Recommended",
        included: ["ICC(A) All-Risks Marine Cover", "85% Buyer Default Protection", "Buyer Credit Risk Report", "General Average Guarantee"],
      },
      {
        name: "Annual Open Cargo Policy",
        priceLabel: "$1,200 / yr",
        numericBase: 1200,
        turnaround: "Blanket Coverage",
        included: ["Covers All Shipments Automatically", "Monthly Consolidated Billing", "Up to $2M Per Conveyance", "Zero Deductible Options"],
      },
    ],
    faqs: [
      {
        question: "Why isn't standard carrier liability enough to protect my cargo?",
        answer: "Ocean carriers limit liability under Hague-Visby Rules (~$500/package or ~$2/kg), which covers less than 5% of high-value electronics or machinery.",
      },
      {
        question: "Are your marine insurance certificates accepted for Letters of Credit (L/C)?",
        answer: "Yes, policies issue at 110% CIF/CIP value in strict accordance with UCP 600 banking standards.",
      },
      {
        question: "Does cargo insurance cover port strikes and General Average contributions?",
        answer: "Yes — Cargo + Credit Shield and Annual Open Policies include War/Strikes clauses and full General Average security bonds.",
      },
    ],
    relatedSlugs: ["logistics", "inspection", "customs"],
    baseRatePercent: 0.22,
    minimumFeeUsd: 75,
  },
];

export function getTradeServiceBySlug(slug: string): TradeServiceDetail | undefined {
  return TRADE_SERVICE_DETAILS.find((s) => s.slug === slug.toLowerCase());
}

export interface ServiceEstimateInput {
  slug: string;
  cargoValueUsd: number;
  originCountry?: string;
  destinationRegion?: string;
}

export interface ServiceEstimateResult {
  estimatedFeeUsd: number;
  turnaround: string;
  slaBadge: string;
  coverageNote: string;
}

/**
 * Estimate trade service fee and turnaround based on service tier and cargo/order value.
 */
export function estimateTradeServiceCost(input: ServiceEstimateInput): ServiceEstimateResult {
  const service = getTradeServiceBySlug(input.slug) ?? TRADE_SERVICE_DETAILS[0];
  const value = Math.max(0, Number.isFinite(input.cargoValueUsd) ? input.cargoValueUsd : 0);
  const rawVariable = Math.round((value * service.baseRatePercent) / 100);
  const regionalSurcharge =
    input.destinationRegion === "Europe" || input.destinationRegion === "North America" ? 25 : 0;
  const estimatedFeeUsd = Math.max(
    service.minimumFeeUsd,
    Math.min(18500, service.minimumFeeUsd + Math.round(rawVariable * 0.4) + regionalSurcharge)
  );

  return {
    estimatedFeeUsd,
    turnaround: service.turnaround,
    slaBadge: service.slaBadge,
    coverageNote: `${service.title} (${service.coverageCountries})`,
  };
}
