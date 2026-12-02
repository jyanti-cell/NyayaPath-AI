
const indiaCode = "https://www.indiacode.nic.in/";
const constitution = "https://legislative.gov.in/constitution-of-india/";
const nalsa = "https://nalsa.gov.in/";
const cyberCrime = "https://cybercrime.gov.in/";
const consumerHelpline = "https://consumerhelpline.gov.in/";
const cpgrams = "https://pgportal.gov.in/";
const ugc = "https://samadhaan.ugc.ac.in/";

export const legalDatabase = [
  {
    category: "Education Rights",
    keywords: [
      "school", "college", "university", "student", "fees",
      "fee refund", "admission", "marksheet", "degree",
      "scholarship", "exam", "result", "ragging",
      "discrimination", "teacher", "attendance"
    ],
    legalFramework: [
      "Constitution of India: Articles 14, 15 and 21A, where applicable",
      "University Grants Commission Act, 1956",
      "Relevant university regulations and state education rules",
      "Anti-Ragging Regulations, 2009, where applicable"
    ],
    issueRules: [
      {
        issue: "College refusing fee refund",
        keywords: ["fee refund", "refund denied", "college fees"]
      },
      {
        issue: "Scholarship or education benefit problem",
        keywords: ["scholarship", "scholarship rejected", "scholarship pending"]
      },
      {
        issue: "University or college refusing documents",
        keywords: ["marksheet", "degree", "certificate", "documents"]
      },
      {
        issue: "Admission or examination dispute",
        keywords: ["admission", "exam", "result", "rechecking"]
      },
      {
        issue: "Ragging or harassment in educational institution",
        keywords: ["ragging", "harassment", "bullying"]
      },
      {
        issue: "Discrimination in educational institution",
        keywords: ["discrimination", "caste discrimination", "religion discrimination"]
      }
    ],
    actionSteps: [
      "Keep admission records, fee receipts, emails and written communication.",
      "Submit a written complaint to the college grievance cell or principal.",
      "If unresolved, approach the relevant university grievance authority.",
      "For eligible UGC-related grievances, check the UGC e-Samadhan portal.",
      "For ragging, use the official anti-ragging complaint mechanism."
    ],
    complaintRoutes: [
      {
        title: "UGC e-Samadhan",
        description: "For eligible university and higher education grievances.",
        url: ugc
      },
      {
        title: "National Anti-Ragging Helpline",
        description: "For ragging-related complaints. Verify current contact details on the official portal.",
        url: "https://antiragging.in/"
      }
    ],
    requiredDetails: [
      "Name of institution and university",
      "Admission or enrollment details",
      "Date and description of incident",
      "Fee receipts or relevant documents",
      "Copies of previous complaints and replies"
    ]
  },

  {
    category: "Consumer Rights",
    keywords: [
      "consumer", "product", "service", "refund", "replacement",
      "defective", "damaged", "online shopping", "seller",
      "fraud", "warranty", "guarantee", "delivery",
      "ecommerce", "overcharging", "misleading advertisement"
    ],
    legalFramework: [
      "Consumer Protection Act, 2019",
      "Consumer Protection (E-Commerce) Rules, 2020, where applicable",
      "Relevant product warranty and service terms"
    ],
    issueRules: [
      {
        issue: "Defective or damaged product",
        keywords: ["defective", "damaged product", "broken product"]
      },
      {
        issue: "Refund or replacement refused",
        keywords: ["refund refused", "replacement denied", "money not returned"]
      },
      {
        issue: "Online shopping fraud or wrong delivery",
        keywords: ["online shopping", "wrong product", "fake seller", "delivery"]
      },
      {
        issue: "Poor or deficient service",
        keywords: ["poor service", "service deficiency", "service not provided"]
      },
      {
        issue: "Overcharging or misleading advertisement",
        keywords: ["overcharging", "extra charge", "misleading advertisement"]
      }
    ],
    actionSteps: [
      "Save the invoice, payment proof, order details and communication.",
      "Contact the seller or service provider in writing.",
      "Clearly request a refund, replacement or correction.",
      "If unresolved, approach the National Consumer Helpline.",
      "For an appropriate case, consider filing a complaint before the Consumer Commission."
    ],
    complaintRoutes: [
      {
        title: "National Consumer Helpline",
        description: "Consumer grievance assistance.",
        url: consumerHelpline
      },
      {
        title: "E-Daakhil",
        description: "Check the official consumer commission e-filing facility.",
        url: "https://edaakhil.nic.in/"
      }
    ],
    requiredDetails: [
      "Invoice or bill",
      "Order ID and seller details",
      "Payment proof",
      "Photos or evidence of defect",
      "Communication with seller",
      "Relief requested"
    ]
  },

  {
    category: "Cyber Crime",
    keywords: [
      "cyber crime", "online fraud", "hacking", "account hacked",
      "instagram hacked", "facebook hacked", "photos",
      "photo misuse", "fake profile", "identity theft",
      "otp fraud", "phishing", "upi fraud", "blackmail",
      "morphed image", "online harassment", "social media"
    ],
    legalFramework: [
      "Information Technology Act, 2000, as applicable",
      "Bharatiya Nyaya Sanhita, 2023, where applicable",
      "Other applicable laws depending on the facts"
    ],
    issueRules: [
      {
        issue: "Online financial or UPI fraud",
        keywords: ["upi fraud", "online payment fraud", "money stolen", "bank fraud"]
      },
      {
        issue: "Social media account hacking",
        keywords: ["account hacked", "instagram hacked", "facebook hacked", "unauthorized access"]
      },
      {
        issue: "Photos or personal information used without permission",
        keywords: ["photos used", "photo misuse", "picture without permission", "personal information shared"]
      },
      {
        issue: "Fake social media profile or identity misuse",
        keywords: ["fake profile", "fake account", "impersonation", "identity theft"]
      },
      {
        issue: "Online threats, harassment or blackmail",
        keywords: ["online threats", "cyber harassment", "blackmail", "threatening messages"]
      },
      {
        issue: "Phishing or OTP-related scam",
        keywords: ["phishing", "otp scam", "fake link", "otp fraud"]
      }
    ],
    actionSteps: [
      "Preserve screenshots, profile links, transaction IDs and relevant messages.",
      "Report the content or fake profile on the relevant platform.",
      "For financial cyber fraud, contact your bank immediately.",
      "Report cybercrime through the official National Cyber Crime Reporting Portal.",
      "Do not share passwords, OTPs or banking PINs with anyone."
    ],
    complaintRoutes: [
      {
        title: "National Cyber Crime Reporting Portal",
        description: "Report cybercrime through the official government portal.",
        url: cyberCrime
      },
      {
        title: "Local Cyber Crime Police Station",
        description: "For reporting and assistance based on the nature of the incident.",
        url: "https://www.mha.gov.in/"
      }
    ],
    requiredDetails: [
      "Date and approximate time of incident",
      "Platform or website name",
      "Profile URL or relevant account details",
      "Screenshots and messages",
      "Transaction ID, if financial fraud occurred",
      "Brief description of what happened"
    ]
  },

  {
    category: "Women Rights",
    keywords: [
      "woman", "women", "dowry", "domestic violence",
      "workplace harassment", "sexual harassment",
      "stalking", "eve teasing", "cruelty", "maintenance",
      "marriage", "safety", "assault"
    ],
    legalFramework: [
      "Protection of Women from Domestic Violence Act, 2005",
      "Sexual Harassment of Women at Workplace Act, 2013",
      "Bharatiya Nyaya Sanhita, 2023, where applicable",
      "Constitution of India: Articles 14, 15 and 21, where applicable"
    ],
    issueRules: [
      {
        issue: "Domestic violence or abuse",
        keywords: ["domestic violence", "abuse at home", "husband beating", "family violence"]
      },
      {
        issue: "Sexual harassment at workplace",
        keywords: ["workplace harassment", "sexual harassment at office", "inappropriate behaviour at work"]
      },
      {
        issue: "Dowry harassment",
        keywords: ["dowry", "dowry demand", "dowry harassment"]
      },
      {
        issue: "Stalking or unwanted contact",
        keywords: ["stalking", "following me", "unwanted calls", "repeated messages"]
      },
      {
        issue: "Cruelty or harassment by spouse or relatives",
        keywords: ["cruelty", "harassment by husband", "in laws harassment"]
      }
    ],
    actionSteps: [
      "Record the facts, dates and available evidence.",
      "For workplace harassment, check the Internal Committee or Local Committee procedure.",
      "For domestic violence, seek assistance from the appropriate protection officer or legal services authority.",
      "For offences or immediate danger, contact local police or emergency services.",
      "Seek legal aid if you cannot afford a lawyer."
    ],
    complaintRoutes: [
      {
        title: "National Commission for Women",
        description: "For eligible complaints concerning women's rights.",
        url: "https://ncw.nic.in/"
      },
      {
        title: "NALSA",
        description: "For information about free legal aid eligibility.",
        url: nalsa
      }
    ],
    requiredDetails: [
      "Incident dates and locations",
      "Description of the conduct",
      "Details of the person or institution involved",
      "Available messages, documents or witness details",
      "Previous complaints, if any"
    ]
  },

  {
    category: "Child Rights",
    keywords: [
      "child", "minor", "under 18", "child abuse",
      "child labour", "child marriage", "school abuse",
      "protection", "neglect", "exploitation", "pocso"
    ],
    legalFramework: [
      "Protection of Children from Sexual Offences Act, 2012, where applicable",
      "Juvenile Justice (Care and Protection of Children) Act, 2015",
      "Child and Adolescent Labour (Prohibition and Regulation) Act, 1986",
      "Prohibition of Child Marriage Act, 2006",
      "Constitution of India: Articles 21A, 24 and 39, where applicable"
    ],
    issueRules: [
      {
        issue: "Child abuse or exploitation",
        keywords: ["child abuse", "child exploitation", "abuse of minor"]
      },
      {
        issue: "Child labour",
        keywords: ["child labour", "minor working", "child forced to work"]
      },
      {
        issue: "Child marriage",
        keywords: ["child marriage", "minor marriage", "underage marriage"]
      },
      {
        issue: "Child denied education",
        keywords: ["child not allowed school", "education denied", "school admission denied"]
      },
      {
        issue: "Child neglect or abandonment",
        keywords: ["child neglect", "abandoned child", "child without care"]
      }
    ],
    actionSteps: [
      "Prioritize the child's immediate safety.",
      "Contact the appropriate child protection authority or Child Welfare Committee.",
      "For suspected offences, report to the police or appropriate child protection authority.",
      "Do not publicly share a child's identity or private details.",
      "Seek guidance from the relevant child protection services."
    ],
    complaintRoutes: [
      {
        title: "National Commission for Protection of Child Rights",
        description: "For child rights complaints and information.",
        url: "https://ncpcr.gov.in/"
      },
      {
        title: "Child Helpline",
        description: "Check the current official child helpline information.",
        url: "https://www.childlineindia.org/"
      }
    ],
    requiredDetails: [
      "Child's age, if known",
      "General location of the incident",
      "Description of the concern",
      "Date or approximate period",
      "Available evidence, without publicly exposing the child's identity"
    ]
  },

  {
    category: "Labour & Employment",
    keywords: [
      "salary", "employee", "employer", "job", "company",
      "termination", "fired", "workplace", "wages",
      "overtime", "pf", "gratuity", "leave", "labour",
      "employment", "internship stipend"
    ],
    legalFramework: [
      "Applicable central and state labour laws",
      "Code on Wages, 2019, subject to commencement and applicable provisions",
      "Industrial Relations Code, 2020, subject to commencement and applicability",
      "Social Security Code, 2020, subject to commencement and applicability",
      "Occupational Safety, Health and Working Conditions Code, 2020, subject to commencement and applicability"
    ],
    issueRules: [
      {
        issue: "Employer has not paid salary or wages",
        keywords: ["salary not paid", "wages pending", "unpaid salary", "salary delay"]
      },
      {
        issue: "Unpaid overtime or work benefits",
        keywords: ["overtime", "extra working hours", "overtime payment"]
      },
      {
        issue: "Unfair termination or dismissal",
        keywords: ["fired unfairly", "termination", "wrongful dismissal", "removed from job"]
      },
      {
        issue: "PF or gratuity-related problem",
        keywords: ["pf", "provident fund", "gratuity", "pf not deposited"]
      },
      {
        issue: "Workplace harassment or discrimination",
        keywords: ["workplace harassment", "discrimination at work", "employee harassment"]
      },
      {
        issue: "Internship stipend not paid",
        keywords: ["internship stipend", "intern stipend", "stipend not paid"]
      }
    ],
    actionSteps: [
      "Keep the appointment letter, employment agreement and salary records.",
      "Write to the employer or HR department and request resolution.",
      "Check which labour law and authority apply to your employment category.",
      "Approach the appropriate state or central labour department.",
      "Seek legal advice if the dispute involves termination, unpaid wages or complex service conditions."
    ],
    complaintRoutes: [
      {
        title: "Ministry of Labour and Employment",
        description: "Official labour-related information and services.",
        url: "https://labour.gov.in/"
      },
      {
        title: "SAMADHAN Portal",
        description: "Check applicability for industrial disputes and eligible employment grievances.",
        url: "https://samadhan.labour.gov.in/"
      }
    ],
    requiredDetails: [
      "Employer or company name",
      "Job role and employment type",
      "Appointment letter or agreement",
      "Salary or stipend details",
      "Pending amount and relevant dates",
      "Previous written communication"
    ]
  },

  {
    category: "Property Rights",
    keywords: [
      "property", "land", "house", "rent", "tenant",
      "landlord", "deposit", "ownership", "possession",
      "eviction", "property dispute", "boundary", "registry"
    ],
    legalFramework: [
      "Transfer of Property Act, 1882, where applicable",
      "Registration Act, 1908, where applicable",
      "Specific Relief Act, 1963, where applicable",
      "Relevant state rent control and tenancy laws",
      "Relevant state land and revenue laws"
    ],
    issueRules: [
      {
        issue: "Landlord not returning security deposit",
        keywords: ["security deposit", "deposit not returned", "landlord keeping deposit"]
      },
      {
        issue: "Unlawful eviction or eviction threat",
        keywords: ["eviction", "landlord forcing me out", "tenant eviction"]
      },
      {
        issue: "Landlord refusing repairs or basic obligations",
        keywords: ["landlord not repairing", "house repairs", "rental property"]
      },
      {
        issue: "Property ownership or title dispute",
        keywords: ["ownership dispute", "property title", "land ownership"]
      },
      {
        issue: "Illegal possession or encroachment",
        keywords: ["encroachment", "illegal possession", "land occupied"]
      },
      {
        issue: "Property sale or agreement dispute",
        keywords: ["property sale", "sale agreement", "builder agreement"]
      }
    ],
    actionSteps: [
      "Keep the rent agreement, payment receipts and property documents.",
      "Send a written communication describing the dispute.",
      "Check the applicable state tenancy or land law.",
      "For ownership or possession disputes, consult a property lawyer.",
      "Do not rely on a general national rule where state-specific law applies."
    ],
    complaintRoutes: [
      {
        title: "India Code",
        description: "Check applicable central legislation.",
        url: indiaCode
      },
      {
        title: "State Revenue Department",
        description: "For state-specific land and revenue services, use the relevant state government portal.",
        url: "https://india.gov.in/"
      }
    ],
    requiredDetails: [
      "Property location and state",
      "Rent agreement or sale deed",
      "Payment receipts",
      "Ownership or registry documents, if relevant",
      "Description of dispute and dates",
      "Previous notices or communication"
    ]
  },

  {
    category: "Family & Marriage",
    keywords: [
      "marriage", "divorce", "husband", "wife", "spouse",
      "maintenance", "custody", "child custody", "inheritance",
      "alimony", "separation", "family dispute", "succession"
    ],
    legalFramework: [
      "Applicable personal law and family law",
      "Hindu Marriage Act, 1955, where applicable",
      "Special Marriage Act, 1954, where applicable",
      "Relevant maintenance and guardianship provisions",
      "Relevant succession laws"
    ],
    issueRules: [
      {
        issue: "Divorce or legal separation",
        keywords: ["divorce", "separation", "marriage dissolution"]
      },
      {
        issue: "Maintenance or financial support dispute",
        keywords: ["maintenance", "alimony", "financial support"]
      },
      {
        issue: "Child custody dispute",
        keywords: ["child custody", "custody of child", "parental custody"]
      },
      {
        issue: "Marriage registration problem",
        keywords: ["marriage registration", "marriage certificate"]
      },
      {
        issue: "Inheritance or succession dispute",
        keywords: ["inheritance", "property after death", "succession", "legal heir"]
      }
    ],
    actionSteps: [
      "Collect marriage, identity and relevant family documents.",
      "Identify the applicable personal law and facts of the case.",
      "For custody matters, focus on the child's welfare and applicable law.",
      "Consult a family lawyer or seek legal aid.",
      "Use mediation where appropriate and legally suitable."
    ],
    complaintRoutes: [
      {
        title: "NALSA",
        description: "Information about free legal aid and legal services.",
        url: nalsa
      },
      {
        title: "India Code",
        description: "Search applicable central family laws.",
        url: indiaCode
      }
    ],
    requiredDetails: [
      "State and place of marriage",
      "Relevant marriage documents",
      "Brief description of the dispute",
      "Children's ages, if custody is involved",
      "Relevant financial or property documents"
    ]
  },

  {
    category: "Government Services",
    keywords: [
      "government", "municipality", "ration card", "aadhaar",
      "pension", "certificate", "government office",
      "public service", "official", "application pending",
      "corruption", "bribe", "complaint", "delay"
    ],
    legalFramework: [
      "Right to Information Act, 2005, where applicable",
      "Applicable state Public Services Guarantee legislation",
      "Relevant department rules and service guidelines",
      "Central or state grievance redressal procedures"
    ],
    issueRules: [
      {
        issue: "Government application delayed",
        keywords: ["application pending", "certificate delayed", "government work delayed"]
      },
      {
        issue: "Ration card or pension problem",
        keywords: ["ration card", "pension not received", "pension pending"]
      },
      {
        issue: "Government certificate refused",
        keywords: ["certificate refused", "income certificate", "caste certificate", "domicile"]
      },
      {
        issue: "Government service denial",
        keywords: ["service denied", "government office refused", "public service"]
      },
      {
        issue: "Corruption or demand for bribe",
        keywords: ["bribe", "corruption", "money demanded by official"]
      }
    ],
    actionSteps: [
      "Keep the application number, receipt and submission date.",
      "Contact the concerned department through its official channel.",
      "Use the state grievance portal or applicable service appeal mechanism.",
      "Use RTI to seek information where legally appropriate.",
      "For corruption allegations, identify the competent vigilance or anti-corruption authority."
    ],
    complaintRoutes: [
      {
        title: "CPGRAMS",
        description: "Central government public grievance portal. State matters may require state portals.",
        url: cpgrams
      },
      {
        title: "RTI Online",
        description: "For eligible requests to central public authorities.",
        url: "https://rtionline.gov.in/"
      },
      {
        title: "National Portal of India",
        description: "Find official state and department portals.",
        url: "https://india.gov.in/"
      }
    ],
    requiredDetails: [
      "Department or office name",
      "Application or reference number",
      "Submission date",
      "Copy of application and receipt",
      "Description of delay or refusal",
      "Previous grievance details"
    ]
  },

  {
    category: "Fundamental Rights",
    keywords: [
      "fundamental rights", "constitutional rights", "equality",
      "freedom", "discrimination", "privacy", "liberty",
      "religion", "speech", "constitutional violation",
      "right to life", "untouchability"
    ],
    legalFramework: [
      "Constitution of India: Article 14 - Equality before law",
      "Constitution of India: Article 15 - Prohibition of certain discrimination",
      "Constitution of India: Article 19 - Certain freedoms, subject to restrictions",
      "Constitution of India: Article 21 - Life and personal liberty",
      "Constitution of India: Article 21A - Right to education",
      "Constitution of India: Articles 23 and 24 - Protection against exploitation",
      "Constitution of India: Articles 32 and 226 - Constitutional remedies"
    ],
    issueRules: [
      {
        issue: "Discrimination or denial of equality",
        keywords: ["discrimination", "unequal treatment", "equality"]
      },
      {
        issue: "Restriction on freedom of speech or expression",
        keywords: ["freedom of speech", "expression", "speech restriction"]
      },
      {
        issue: "Privacy or personal liberty concern",
        keywords: ["privacy", "personal liberty", "privacy violation"]
      },
      {
        issue: "Denial of right to education",
        keywords: ["right to education", "education denied", "school access"]
      },
      {
        issue: "Forced labour or exploitation",
        keywords: ["forced labour", "bonded labour", "exploitation"]
      },
      {
        issue: "Possible violation of constitutional rights by public authority",
        keywords: ["government violated rights", "public authority", "constitutional violation"]
      }
    ],
    actionSteps: [
      "Identify the specific right and the authority or person involved.",
      "Record the facts and preserve relevant documents.",
      "Check whether the right applies to the situation and whether the respondent is legally covered.",
      "Use the appropriate departmental grievance or statutory remedy first where suitable.",
      "Consult a constitutional lawyer or legal services authority about available remedies."
    ],
    complaintRoutes: [
      {
        title: "National Human Rights Commission",
        description: "For eligible human rights complaints.",
        url: "https://nhrc.nic.in/"
      },
      {
        title: "NALSA",
        description: "For legal aid information.",
        url: nalsa
      },
      {
        title: "Legislative Department",
        description: "Official Constitution resources.",
        url: constitution
      }
    ],
    requiredDetails: [
      "Right allegedly affected",
      "Authority or person involved",
      "Date and place",
      "Facts explaining what happened",
      "Documents or evidence",
      "Previous remedies used"
    ]
  },

  {
    category: "Criminal Law",
    keywords: [
      "police", "fir", "crime", "theft", "assault",
      "threat", "fraud", "cheating", "violence",
      "criminal", "complaint", "police refused",
      "property stolen", "extortion", "physical attack"
    ],
    legalFramework: [
      "Bharatiya Nyaya Sanhita, 2023, where applicable",
      "Bharatiya Nagarik Suraksha Sanhita, 2023, for criminal procedure",
      "Bharatiya Sakshya Adhiniyam, 2023, for evidence law",
      "Other special criminal laws depending on the facts"
    ],
    issueRules: [
      {
        issue: "Police refusing to record a complaint",
        keywords: ["police refused", "fir not registered", "police not taking complaint"]
      },
      {
        issue: "Theft or property stolen",
        keywords: ["theft", "stolen", "property stolen"]
      },
      {
        issue: "Threats or intimidation",
        keywords: ["threat", "threatening", "intimidation"]
      },
      {
        issue: "Physical assault or violence",
        keywords: ["assault", "physical attack", "violence"]
      },
      {
        issue: "Cheating or criminal fraud",
        keywords: ["cheating", "fraud", "deceived", "money taken fraudulently"]
      },
      {
        issue: "Extortion or unlawful demand",
        keywords: ["extortion", "money demanded by threat"]
      }
    ],
    actionSteps: [
      "Write down the incident details, dates and location.",
      "Preserve relevant documents, messages and other available evidence.",
      "Approach the appropriate police station or official reporting channel.",
      "If a complaint is not acted upon, check the remedies under the applicable criminal procedure law.",
      "Consult a lawyer or legal aid authority for case-specific procedural guidance."
    ],
    complaintRoutes: [
      {
        title: "Local Police",
        description: "Contact the police station having jurisdiction or use the relevant official state police portal.",
        url: "https://digitalpolice.gov.in/"
      },
      {
        title: "NALSA",
        description: "For eligible free legal aid.",
        url: nalsa
      }
    ],
    requiredDetails: [
      "Incident date, time and place",
      "Description of what happened",
      "Details of persons involved, if known",
      "Witness details, if available",
      "Relevant documents or evidence",
      "Previous complaint or FIR details, if any"
    ]
  },

  {
    category: "Legal Aid",
    keywords: [
      "free lawyer", "legal aid", "lawyer fees",
      "cannot afford lawyer", "legal help", "court help",
      "legal services", "government lawyer"
    ],
    legalFramework: [
      "Legal Services Authorities Act, 1987",
      "Constitution of India: Article 39A",
      "Eligibility for free legal services is governed by applicable law and rules"
    ],
    issueRules: [
      {
        issue: "Need free legal assistance",
        keywords: ["free lawyer", "free legal help", "cannot afford lawyer"]
      },
      {
        issue: "Need legal advice for a court case",
        keywords: ["court case help", "legal advice", "court assistance"]
      },
      {
        issue: "Need help filing a legal complaint",
        keywords: ["help filing complaint", "legal complaint help"]
      },
      {
        issue: "Need information about legal aid eligibility",
        keywords: ["legal aid eligibility", "who gets free lawyer"]
      }
    ],
    actionSteps: [
      "Check eligibility for free legal services under the Legal Services Authorities Act.",
      "Contact the District Legal Services Authority in your district.",
      "Keep relevant case papers and identity or eligibility documents ready.",
      "Explain your legal issue and request assistance.",
      "Check official NALSA information for current procedures."
    ],
    complaintRoutes: [
      {
        title: "NALSA",
        description: "National Legal Services Authority.",
        url: nalsa
      },
      {
        title: "State Legal Services Authority",
        description: "Find the relevant state legal services authority through NALSA.",
        url: nalsa
      }
    ],
    requiredDetails: [
      "State and district",
      "Brief description of legal issue",
      "Court or case details, if any",
      "Relevant documents",
      "Eligibility-related information, if required by the authority"
    ]
  }
];

export const generalLegalResources = [
  {
    title: "India Code",
    description: "Official repository for central Acts and legislation.",
    url: indiaCode
  },
  {
    title: "Constitution of India",
    description: "Official Constitution resources.",
    url: constitution
  },
  {
    title: "NALSA",
    description: "Legal aid and legal services information.",
    url: nalsa
  },
  {
    title: "National Cyber Crime Reporting Portal",
    description: "Official cybercrime reporting portal.",
    url: cyberCrime
  },
  {
    title: "National Consumer Helpline",
    description: "Consumer grievance assistance.",
    url: consumerHelpline
  },
  {
    title: "CPGRAMS",
    description: "Central government public grievance portal.",
    url: cpgrams
  },
  {
    title: "UGC e-Samadhan",
    description: "Higher education grievance portal.",
    url: ugc
  }
];
