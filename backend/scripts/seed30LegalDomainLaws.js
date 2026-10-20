import fs from 'fs';
import path from 'path';

// Load existing database
const dbPath = path.resolve('backend/data/database.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

// Build complete, authentic, 30 Legal Domains Bangladesh Laws Dataset
const complete30Laws = [
  // 1. Constitutional
  {
    id: 'law-constitutional-bd',
    seq: 1,
    title: 'Constitution of the People’s Republic of Bangladesh',
    bangla_title: 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান (মৌলিক অধিকার ও রিট এক্তিয়ার)',
    category: 'constitutional',
    category_label: 'Constitutional',
    category_bangla: 'সাংবিধানিক আইন',
    act_no_year: 'Enacted 4 November 1972 (17th Amendment 2018)',
    tag: 'Supreme Law of Bangladesh',
    status: 'active',
    acts: [
      'Constitution of Bangladesh (Articles 26-47A, Article 102)',
      'Supreme Court (High Court Division) Rules'
    ],
    subcategories: [
      'Fundamental rights',
      'Freedom of speech',
      'Equality',
      'Citizenship',
      'Constitutional remedies'
    ],
    bangla_subcategories: [
      'মৌলিক অধিকার',
      'বাকস্বাধীনতা',
      'আইনের দৃষ্টিতে সমতা',
      'নাগরিকত্ব',
      'সাংবিধানিক প্রতিকার (রিট)'
    ],
    simple_summary: 'The Constitution is the supreme law of Bangladesh. Any law inconsistent with the fundamental rights guaranteed under Part III is void. Article 102 empowers the High Court Division to issue prerogative writs (Habeas Corpus, Mandamus, Certiorari, Prohibition, Quo-Warranto) to enforce fundamental human rights and check administrative overreach.',
    simple_summary_bn: 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান হলো দেশের সর্বোচ্চ আইন। সংবিধানের তৃতীয় ভাগে বর্ণিত নাগরিকদের মৌলিক অধিকারের সাথে অসামঞ্জস্যপূর্ণ যেকোনো আইন বাতিল হবে। অনুচ্ছেদ ১০২ এর অধীন হাইকোর্ট বিভাগ নাগরিকদের অধিকার রক্ষা ও বেআইনি পদক্ষেপ প্রতিরোধে হেবিয়াস কর্পাস, ম্যানডামাসসহ ৫ ধরণের রিট আদেশ জারি করতে পারে।',
    key_provisions: [
      'Article 27: Equality before law and equal protection of law for all citizens.',
      'Article 31: Absolute right to be treated in accordance with law and only in accordance with law.',
      'Article 32: Protection of right to life and personal liberty; no deprivation save in accordance with law.',
      'Article 39: Freedom of thought, conscience, and speech, subject to reasonable restrictions.',
      'Article 102: Writ jurisdiction of the High Court Division for direct enforcement of fundamental rights.'
    ],
    penalties: 'Any government official acting in defiance of High Court writ orders faces direct Contempt of Court proceedings, fine, and civil imprisonment.',
    penalties_bn: 'উচ্চ আদালতের রিট আদেশ অমান্যকারী যেকোনো সরকারি কর্মকর্তা সরাসরি আদালত অবমাননার (Contempt of Court) দায়ে জরিমানা ও কারাদণ্ডে দণ্ডিত হতে পারেন।',
    procedure_steps: [
      { step: 1, title: 'Notice of Demand for Justice', desc: 'Advocate serves statutory legal notice granting 48 hours to 7 days time to rectify unlawful decision.' },
      { step: 2, title: 'Draft Writ Petition under Art 102', desc: 'Counsel drafts comprehensive writ petition detailing statutory violation and lack of jurisdiction.' },
      { step: 3, title: 'Motion Hearing in High Court Bench', desc: 'Argue motion before designated High Court Division Writ Bench for issuance of Rule Nisi and interim stay order.' },
      { step: 4, title: 'Final Hearing & Judgment', desc: 'Court makes Rule Nisi absolute, quashing illegal administrative orders or releasing detained citizens.' }
    ],
    required_documents: ['Impugned government order or memo copy', 'National ID card (NID)', 'Demand for Justice notice proof'],
    immediate_actions: ['Engage an enrolled Supreme Court advocate immediately.', 'Procure certified copy of the challenged circular or order.'],
    specialist_match: 'Constitutional Law',
    keywords: ['constitutional', 'fundamental rights', 'freedom of speech', 'equality', 'citizenship', 'writ', 'habeas corpus', 'mandamus', 'certiorari', 'article 102', 'হাইকোর্ট', 'রিট', 'মৌলিক অধিকার', 'সংবিধান']
  },

  // 2. Criminal
  {
    id: 'law-criminal-penal-code',
    seq: 2,
    title: 'The Penal Code, 1860: General Offences, Punishments & Criminal Defenses',
    bangla_title: 'দণ্ডবিধি ১৮৬০: সাধারণ অপরাধ, শাস্তি ও ফৌজদারি প্রতিকার',
    category: 'criminal',
    category_label: 'Criminal',
    category_bangla: 'ফৌজদারি আইন',
    act_no_year: 'Act No. XLV of 1860',
    tag: 'Principal Substantive Criminal Law',
    status: 'active',
    acts: [
      'The Penal Code, 1860 (Act XLV of 1860)',
      'The Code of Criminal Procedure, 1898'
    ],
    subcategories: [
      'Murder',
      'Theft',
      'Robbery',
      'Assault',
      'Kidnapping',
      'Fraud',
      'Forgery',
      'Extortion',
      'Threats'
    ],
    bangla_subcategories: [
      'হত্যা / খুন',
      'চুরি',
      'ছিনতাই ও ডাকাতি',
      'শারীরিক আক্রমণ',
      'অপহরণ',
      'প্রতারণা',
      'জালিয়াতি',
      'চাঁদাবাজি',
      'হুমকি প্রদান'
    ],
    simple_summary: 'The Penal Code defines all substantive criminal offences in Bangladesh and prescribes sentences ranging from fines to rigorous imprisonment and capital punishment. Key sections govern murder (Sec 302), cheating & fraud (Sec 420), theft (Sec 379), extortion (Sec 384), criminal breach of trust (Sec 406), assault (Sec 351), and criminal intimidation (Sec 506).',
    simple_summary_bn: 'দণ্ডবিধি ১৮৬০ বাংলাদেশে সংঘটিত যাবতীয় ফৌজদারি অপরাধের সংজ্ঞা ও দণ্ড নির্ধারণ করে। খুন (ধারা ৩০২), প্রতারণা (ধারা ৪২০), চুরি (ধারা ৩৭৯), চাঁদাবাজি (ধারা ৩৮৪), বিশ্বাসভঙ্গ (ধারা ৪০৬), জালিয়াতি (ধারা ৪৬৫) ও প্রাণনাশের হুমকি (ধারা ৫০৬) এর সুনির্দিষ্ট বিধান ও শাস্তি এতে বর্ণিত রয়েছে।',
    key_provisions: [
      'Section 302: Punishment for murder — death sentence or rigorous imprisonment for life, and fine.',
      'Section 379: Punishment for theft — up to 3 years imprisonment, or fine, or both.',
      'Section 384: Punishment for extortion — up to 3 years imprisonment, or fine, or both.',
      'Section 420: Cheating and dishonestly inducing delivery of property — up to 7 years rigorous imprisonment and fine.',
      'Section 506: Punishment for criminal intimidation and death threats — up to 7 years imprisonment.'
    ],
    penalties: 'Sentences range from fines to 7 years imprisonment for fraud, life imprisonment or death penalty for murder and armed robbery.',
    penalties_bn: 'অপরাধের ধরন অনুযায়ী অর্থদণ্ড থেকে শুরু করে প্রতারণায় ৭ বছর সশ্রম কারাদণ্ড এবং হত্যা ও ডাকাতিতে যাবজ্জীবন বা মৃত্যুদণ্ড হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Lodge FIR at Police Station', desc: 'File written First Information Report (FIR) under Section 154 CrPC.' },
      { step: 2, title: 'Magistrate Court CR Complaint', desc: 'If police refuse FIR, file Complaint Register (CR) case directly before Cognizance Magistrate Court.' },
      { step: 3, title: 'Investigation & Police Report', desc: 'Police or specialized agency investigates and submits Charge Sheet or Final Report.' }
    ],
    required_documents: ['FIR copy or CR complaint petition', 'Medical certificate / Injury report if assault', 'Proof of monetary fraud or forged documents'],
    immediate_actions: ['Report incident to local police station within 24 hours.', 'Preserve CCTV footage, call records, and witness statements.'],
    specialist_match: 'Criminal Defense',
    keywords: ['murder', 'theft', 'robbery', 'assault', 'kidnapping', 'fraud', 'forgery', 'extortion', 'threats', 'penal code', '420', '302', '379', 'খুন', 'চুরি', 'প্রতারণা', 'ডাকাতি', 'চাঁদাবাজি', 'হুমকি']
  },

  // 3. Civil
  {
    id: 'law-civil-cpc-sra',
    seq: 3,
    title: 'Civil Procedure & Specific Relief: Injunctions, Declarations & Recovery Claims',
    bangla_title: 'দেওয়ানি কার্যবিধি ও সুনির্দিষ্ট প্রতিকার: নিষেধাজ্ঞা, স্বার্থ ঘোষণা ও পাওনা আদায়',
    category: 'civil',
    category_label: 'Civil',
    category_bangla: 'দেওয়ানি আইন',
    act_no_year: 'Act V of 1908 & Act I of 1877',
    tag: 'Civil Rights & Court Procedures',
    status: 'active',
    acts: [
      'Code of Civil Procedure, 1908 (Act V of 1908)',
      'Specific Relief Act, 1877 (Act I of 1877)'
    ],
    subcategories: [
      'Compensation',
      'Disputes',
      'Injunctions',
      'Civil claims',
      'Recovery of money'
    ],
    bangla_subcategories: [
      'ক্ষতিপূরণ দাবি',
      'দেওয়ানি বিরোধ',
      'অস্থায়ী ও চিরস্থায়ী নিষেধাজ্ঞা',
      'স্বার্থ ঘোষণা ও দাবি',
      'অর্থ ও পাওনা আদায়'
    ],
    simple_summary: 'Governs the adjudication of civil rights, money recovery, breach of obligations, and real property status in Bangladesh. Under Order 39 of the CPC and Section 52-54 of the Specific Relief Act, courts grant temporary and perpetual injunctions to protect property from destruction or alienation.',
    simple_summary_bn: 'নাগরিকদের স্বত্ব, পাওনা অর্থ আদায়, ক্ষতিপূরণ ও দেওয়ানি বিরোধ নিষ্পত্তির মূল আইন। সিপিসির ৩৯ আদেশের অধীনে আদালত বিরোধীয় সম্পত্তির রূপ পরিবর্তন বা বিক্রয়ের বিরুদ্ধে জরুরি অস্থায়ী নিষেধাজ্ঞা (Injunction) জারি করতে পারেন।',
    key_provisions: [
      'Section 9 CPC: Courts have jurisdiction to try all civil suits unless barred by express statute.',
      'Order 39 Rules 1-2 CPC: Grant of temporary injunction to stay waste, damage, or alienation.',
      'Section 42 Specific Relief Act: Suit for declaration of legal title or right as to property.',
      'Section 8-9 Specific Relief Act: Recovery of possession of immovable property unlawfully dispossessed.'
    ],
    penalties: 'Breach of court injunction results in property attachment and civil imprisonment for up to 6 months under Order 39 Rule 2(3) CPC.',
    penalties_bn: 'আদালতের নিষেধাজ্ঞা অমান্য করলে সর্বোচ্চ ৬ মাস দেওয়ানি কারাদণ্ড ও সম্পত্তি ক্রোকের আদেশ হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Draft Plaint & Urgent Injunction', desc: 'File civil suit with urgent ad-interim injunction application in Senior Assistant Judge Court.' },
      { step: 2, title: 'Summons & Written Statement', desc: 'Defendant is served summons to file Written Statement (WS) within 30 to 60 days.' },
      { step: 3, title: 'Mediation & Trial', desc: 'Mandatory mediation under Section 89A CPC; if failed, framing of issues, witness examination, and final decree.' }
    ],
    required_documents: ['Title deeds and certified Khatian records', 'Proof of financial claims or contractual invoices', 'Affidavit in support of injunction'],
    immediate_actions: ['File injunction application immediately if opponent is changing property character.', 'Procure certified copies of relevant land records.'],
    specialist_match: 'Civil Litigation',
    keywords: ['civil', 'compensation', 'disputes', 'injunction', 'civil claims', 'recovery of money', 'specific relief', 'cpc', 'নিষেধাজ্ঞা', 'দেওয়ানি', 'ক্ষতিপূরণ', 'পাওনা আদায়']
  },

  // 4. Family
  {
    id: 'law-family-courts-act',
    seq: 4,
    title: 'Family Courts Act, 2023 & Domestic Violence Act: Maintenance, Guardianship & Redress',
    bangla_title: 'পারিবারিক আদালত আইন ২০২৩ ও পারিবারিক সহিংসতা প্রতিরোধ আইন: খোরপোষ ও অভিভাবকত্ব',
    category: 'family',
    category_label: 'Family',
    category_bangla: 'পারিবারিক আইন',
    act_no_year: 'Act No. VIII of 2023 & Act No. LVIII of 2010',
    tag: 'Domestic Rights & Family Welfare',
    status: 'active',
    acts: [
      'Family Courts Act, 2023 (Act VIII of 2023)',
      'Domestic Violence (Prevention and Protection) Act, 2010'
    ],
    subcategories: [
      'Domestic violence',
      'Maintenance',
      'Guardianship',
      'Family disputes'
    ],
    bangla_subcategories: [
      'পারিবারিক সহিংসতা',
      'ভরণপোষণ (খোরপোষ)',
      'অভিভাবকত্ব',
      'পারিবারিক বিরোধ নিষ্পত্তি'
    ],
    simple_summary: 'Enacted in 2023 to modernize family justice in Bangladesh. Family Courts possess exclusive jurisdiction over dissolution of marriage, restitution of conjugal rights, dower, maintenance (wife and children), and guardianship of minors. The Domestic Violence Act provides instant emergency protection orders and residence orders.',
    simple_summary_bn: '২০২৩ সালে প্রণীত পারিবারিক আদালত আইন বিবাহ বিচ্ছেদ, দাম্পত্য অধিকার পুনরুদ্ধার, দেনমোহর, স্ত্রী ও সন্তানের ভরণপোষণ (খোরপোষ) এবং সন্তানের অভিভাবকত্ব বিরোধ দ্রুত নিষ্পত্তির এখতিয়ার দেয়। পারিবারিক সহিংসতা প্রতিরোধ আইন ২০১০ এর অধীনে আদালত তাৎক্ষণিক সুরক্ষা আদেশ প্রদান করেন।',
    key_provisions: [
      'Section 4: Family Courts established at Senior Assistant Judge and Assistant Judge level.',
      'Section 5: Exclusive jurisdiction over dissolution of marriage, dower, maintenance, guardianship, and conjugal rights.',
      'Section 10 & 13: Mandatory pre-trial and post-trial conciliation between spouses.',
      'Section 16: Immediate attachment of salary or execution proceedings against defaulter spouse.'
    ],
    penalties: 'Failure to pay awarded maintenance results in civil jail term until satisfaction; breach of protection orders entails up to 6 months imprisonment and 10,000 BDT fine.',
    penalties_bn: 'খোরপোষ না দিলে দেনাদার স্বামীকে দেওয়ানি কারাগারে পাঠানোর বিধান রয়েছে; সুরক্ষা আদেশ অমান্য করলে ৬ মাসের কারাদণ্ড হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'File Family Suit', desc: 'File plaint before local Family Court with marriage certificate and child birth records.' },
      { step: 2, title: 'Pre-Trial Conciliation', desc: 'Judge convenes private camera meeting to explore amicable settlement and child support.' },
      { step: 3, title: 'Judgment & Decree Execution', desc: 'Court decrees maintenance amount; enforceable through salary attachment or warrant.' }
    ],
    required_documents: ['Kabin-nama (Nikahnama)', 'Children birth certificates', 'Income and bank statements of spouse'],
    immediate_actions: ['Apply for interim maintenance pendente lite under Family Court rules.', 'File Magistrate petition for protection order if violence exists.'],
    specialist_match: 'Family Law',
    keywords: ['family', 'domestic violence', 'maintenance', 'guardianship', 'family disputes', 'khorkhoposh', 'family court', 'পারিবারিক', 'ভরণপোষণ', 'খোরপোষ', 'অভিভাবকত্ব', 'পারিবারিক আদালত']
  },

  // 5. Marriage & Divorce
  {
    id: 'law-marriage-divorce-bd',
    seq: 5,
    title: 'Muslim Family Laws & Special Marriage: Nikahnama, Talaq, Dower & Child Custody',
    bangla_title: 'মুসলিম পারিবারিক আইন ও বিবাহ বিচ্ছেদ: নিকাহনামা, তালাক নোটিশ, দেনমোহর ও হেফাজত',
    category: 'marriage-divorce',
    category_label: 'Marriage & Divorce',
    category_bangla: 'বিবাহ ও বিবাহ বিচ্ছেদ',
    act_no_year: 'Ordinance VIII of 1961 & Act III of 1872',
    tag: 'Matrimonial Governance & Separation',
    status: 'active',
    acts: [
      'Muslim Family Laws Ordinance, 1961 (Ordinance VIII of 1961)',
      'Muslim Marriages and Divorces (Registration) Act, 1974',
      'Child Marriage Restraint Act, 2017'
    ],
    subcategories: [
      'Marriage registration',
      'Divorce',
      'Dower',
      'Child custody',
      'Marital rights'
    ],
    bangla_subcategories: [
      'বিবাহ নিবন্ধন (নিকাহনামা)',
      'তালাক ও নোটিশ',
      'দেনমোহর আদায়',
      'সন্তানের হেফাজত (হিযানত)',
      'দাম্পত্য অধিকার পুনরুদ্ধার'
    ],
    simple_summary: 'Regulates legal procedures for solemnizing and dissolving marriages in Bangladesh. Talaq requires mandatory written notice to the local Union Parishad / City Corporation Mayor with a copy to the spouse, triggering a 90-day reconciliation period. Dower (Denmohur) is the absolute debt of the husband payable upon demand, irrespective of who initiates divorce.',
    simple_summary_bn: 'বাংলাদেশে বিবাহ ও তালাক কার্যকরের বিধিবিধান নিয়ন্ত্রণ করে। তালাক দিতে হলে স্থানীয় ইউপি চেয়ারম্যান বা মেয়র বরাবর লিখিত নোটিশ পাঠাতে হয় এবং ৯০ দিন পার না হওয়া পর্যন্ত তালাক কার্যকর হয় না। দেনমোহর স্ত্রীর অবিচ্ছেদ্য পাওনা এবং তালাক যে পক্ষই দিক না কেন দেনমোহর পরিশোধ বাধ্যতামূলক।',
    key_provisions: [
      'Section 7 MFLO: Talaq notice to Chairman/Mayor and 90-day statutory arbitration period.',
      'Section 9 MFLO: Failure of husband to maintain wife entitles wife to apply to Arbitration Council.',
      'Section 10 MFLO: Prompt dower is payable on demand; deferred dower payable on divorce or death.',
      'Child Custody (Hizanat): Mother has custody of son until age 7 and daughter until puberty, subject to minor’s welfare.'
    ],
    penalties: 'Under Section 7(2) MFLO, failure to serve statutory Talaq notice is punishable with simple imprisonment up to 1 year or 10,000 BDT fine; child marriage entails up to 2 years imprisonment.',
    penalties_bn: 'তালাকের লিখিত নোটিশ না দিলে সর্বোচ্চ ১ বছর কারাদণ্ড বা ১০,০০০ টাকা জরিমানা হতে পারে; বাল্যবিয়ে করলে ২ বছর পর্যন্ত কারাদণ্ড হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Draft Statutory Talaq Notice', desc: 'Registered Kazi drafts written notice specifying reasons under Section 7 MFLO.' },
      { step: 2, title: 'Service upon Mayor & Spouse', desc: 'Send registered post notice with A/D to Chairman/Mayor and wife/husband.' },
      { step: 3, title: 'Arbitration Council Hearings', desc: 'Mayor convenes 3 arbitration sittings within 90 days; if no reconciliation, Divorce Certificate issued.' }
    ],
    required_documents: ['Original Nikahnama (Marriage Deed)', 'National ID card (NID)', 'Notice postal receipts and acknowledgment cards'],
    immediate_actions: ['Keep registered postal slips of Talaq notice safely.', 'File Family Court suit for prompt dower recovery if unpaid.'],
    specialist_match: 'Matrimonial Law',
    keywords: ['marriage', 'divorce', 'talaq', 'dower', 'denmohur', 'child custody', 'nikahnama', 'kazi', 'তালাক', 'বিবাহ', 'দেনমোহর', 'হেফাজত', 'নিকাহনামা']
  },

  // 6. Inheritance
  {
    id: 'law-inheritance-succession',
    seq: 6,
    title: 'The Succession Act & Islamic Faraiz: Inheritance, Wills, Gifts & Estate Partition',
    bangla_title: 'উত্তরাধিকার ও বণ্টন আইন: ফারায়েজ বণ্টন, উইল, ওয়ারিশান সনদ ও হেবা দলিল',
    category: 'inheritance',
    category_label: 'Inheritance',
    category_bangla: 'উত্তরাধিকার ও বণ্টন',
    act_no_year: 'Act No. XXXIX of 1925',
    tag: 'Estate Distribution & Succession',
    status: 'active',
    acts: [
      'The Succession Act, 1925 (Act XXXIX of 1925)',
      'Muslim Personal Law (Shariat) Application Act, 1937',
      'Partition Act, 1893'
    ],
    subcategories: [
      'Property distribution',
      'Wills',
      'Succession',
      'Gifts',
      'Probate'
    ],
    bangla_subcategories: [
      'পৈত্রিক সম্পত্তি বণ্টন',
      'অসিয়ত / উইল',
      'ওয়ারিশান সনদ ও উত্তরাধিকার',
      'হেবা / দানপত্র দলিল',
      'প্রোবেট ও লেটার অফ অ্যাডমিনিস্ট্রেশন'
    ],
    simple_summary: 'Governs testamentary and intestate succession in Bangladesh. Muslim inheritance is governed by Shariat Faraiz rules where shares of legal heirs (Sharers and Residuaries) are fixed. The Succession Act 1925 provides procedures for obtaining Succession Certificates from District Judge Court to claim bank deposits, shares, and movable assets of deceased persons.',
    simple_summary_bn: 'মৃত ব্যক্তির স্থাবর ও অস্থাবর সম্পত্তি ওয়ারিশদের মধ্যে বণ্টনের আইন। মুসলিম ফারায়েজ অনুযায়ী মা, বাবা, স্ত্রী, কন্যা ও পুত্র সন্তানের সুনির্দিষ্ট অংশ নির্ধারিত হয়। মৃত ব্যক্তির ব্যাংক একাউন্ট, সঞ্চয়পত্র বা শেয়ারের অর্থ উত্তোলনের জন্য জেলা জজ আদালত থেকে সাকসেশন সার্টিফিকেট গ্রহণ করতে হয়।',
    key_provisions: [
      'Section 372 Succession Act: Application for Succession Certificate to recover deceased’s bank debts and securities.',
      'Section 218 & 276: Probate of wills and Letters of Administration for estate management.',
      'Islamic Will (Wasiyat): A Muslim cannot bequeath more than 1/3rd of net estate to non-heirs without consent of all legal heirs.',
      'Section 4 Partition Act: Partition suit among co-sharers to separate joint landed property.'
    ],
    penalties: 'Fraudulently obtaining a succession certificate or concealing genuine heirs is punishable under Penal Code Section 420 and 465 with up to 7 years imprisonment.',
    penalties_bn: 'ওয়ারিশ গোপন করে ভুয়া ওয়ারিশান সনদ বা সাকসেশন সার্টিফিকেট নিলে সর্বোচ্চ ৭ বছর কারাদণ্ড ও জালিয়াতির দায়ে মামলা হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Obtain Warishan Certificate', desc: 'Collect legal heir certificate from City Corporation Ward Councilor or Union Parishad.' },
      { step: 2, title: 'File Succession Case', desc: 'File petition before Joint District Judge Court specifying all bank account and security details.' },
      { step: 3, title: 'Newspaper Citation & Certificate', desc: 'Court publishes public citation in national daily; upon hearing, Succession Certificate is issued.' }
    ],
    required_documents: ['Death Certificate of deceased', 'Warishan Certificate (Legal Heir Certificate)', 'Bank statement or savings certificate ledger'],
    immediate_actions: ['Notify banks to freeze accounts pending succession certificate.', 'Calculate Shariat Faraiz shares with verified advocate.'],
    specialist_match: 'Inheritance & Succession',
    keywords: ['inheritance', 'succession', 'wills', 'faraiz', 'probate', 'warishan', 'gift deed', 'heba', 'উত্তরাধিকার', 'ফারায়েজ', 'বণ্টন', 'উইল', 'সাকসেশন', 'ওয়ারিশ']
  },

  // 7. Property & Land
  {
    id: 'law-land-property-2023',
    seq: 7,
    title: 'Land Crime Prevention and Redress Act, 2023: Land Grabbing, Fake Deeds & Mutation',
    bangla_title: 'ভূমি অপরাধ প্রতিরোধ ও প্রতিকার আইন ২০২৩: জমি দখল, জাল দলিল ও নামজারি বিরোধ',
    category: 'property-land',
    category_label: 'Property & Land',
    category_bangla: 'ভূমি ও স্থাবর সম্পত্তি',
    act_no_year: 'Act No. XXVII of 2023',
    tag: 'Land Ownership, Anti-Grabbing & Records',
    status: 'active',
    acts: [
      'Land Crime Prevention and Redress Act, 2023 (Act XXVII of 2023)',
      'State Acquisition and Tenancy Act, 1950 (Act XXVIII of 1951)',
      'Registration Act, 1908 (Act XVI of 1908)'
    ],
    subcategories: [
      'Land grabbing',
      'Illegal possession',
      'Land fraud',
      'Boundary disputes',
      'Registration',
      'Mutation'
    ],
    bangla_subcategories: [
      'জমি দখল ও জবরদখল',
      'অবৈধ দখল উচ্ছেদ',
      'জাল দলিল ও প্রতারণা',
      'সীমানা বিরোধ',
      'দলিল রেজিস্ট্রেশন',
      'নামজারি ও জমাভাগ'
    ],
    simple_summary: 'Revolutionary legislation enacted in September 2023 to criminalize land grabbing, document fabrication, and illegal dispossession. Under Section 4, producing forged land deeds carries up to 7 years imprisonment. Under Section 7, illegal land grabbing is punishable with up to 2 years imprisonment. Executive Magistrates are empowered to evict land grabbers and restore possession to rightful owners.',
    simple_summary_bn: '২০২৩ সালের সেপ্টেম্বরে পাস হওয়া ঐতিহাসিক আইন যা জমি দখল ও জাল দলিল তৈরিকে সরাসরি ফৌজদারি অপরাধ হিসেবে গণ্য করে। ৪ ধারা অনুযায়ী জাল দলিল তৈরিতে সর্বোচ্চ ৭ বছর এবং ৭ ধারা অনুযায়ী অন্যের জমি জবরদখল করলে সর্বোচ্চ ২ বছর কারাদণ্ড হয়। এক্সিকিউটিভ ম্যাজিস্ট্রেট অবৈধ দখলদার উচ্ছেদ করে প্রকৃত মালিককে জমি ফেরত দেওয়ার ক্ষমতা রাখেন।',
    key_provisions: [
      'Section 4: Preparing forged title deed or Khatian — rigorous imprisonment up to 7 years and fine.',
      'Section 7: Illegal entry, land grabbing, and dispossession without lawful authority — up to 2 years imprisonment.',
      'Section 8: Failure to produce original registered title deed during transfer — criminal liability.',
      'Section 13: Executive Magistrate power to conduct summary inquiry and restore possession to lawful title-holder.'
    ],
    penalties: 'Forging land documents entails up to 7 years imprisonment; illegal land grabbing carries up to 2 years imprisonment and heavy fines.',
    penalties_bn: 'জাল দলিল তৈরির দায়ে ৭ বছর এবং অবৈধ জমি দখলের জন্য ২ বছর কারাদণ্ড ও অর্থদণ্ড হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Gather Chain of Title', desc: 'Compile original registered deed, CS, SA, RS, BS Khatians and up-to-date Dakhila (land tax).' },
      { step: 2, title: 'Executive Magistrate Petition', desc: 'File application under Section 13 of Land Crime Act 2023 or Section 145 CrPC.' },
      { step: 3, title: 'Summary Eviction Hearing', desc: 'AC Land conducts spot investigation; Magistrate issues eviction order and police restoration.' }
    ],
    required_documents: ['Registered Bia Deeds & Sale Deed', 'Latest Mutation Khatian & DCR', 'Land Development Tax (Dakhila) receipt'],
    immediate_actions: ['Apply for certified copies of Khatian from DC Record Room.', 'File petition under Section 7/13 of Land Crime Act 2023 against trespassers.'],
    specialist_match: 'Land & Property Law',
    keywords: ['land', 'property', 'land grabbing', 'illegal possession', 'land fraud', 'mutation', 'namzari', 'khatian', 'জাল দলিল', 'জমি দখল', 'খতিয়ান', 'নামজারি', 'ভূমি অপরাধ']
  },

  // 8. Human Rights
  {
    id: 'law-human-rights-torture',
    seq: 8,
    title: 'Torture and Custodial Death (Prevention) Act, 2013 & Human Rights Safeguards',
    bangla_title: 'নির্যাতন এবং হেফাজতে মৃত্যু নিবারণ আইন ২০১৩ ও মানবাধিকার সুরক্ষা',
    category: 'human-rights',
    category_label: 'Human Rights',
    category_bangla: 'মানবাধিকার আইন',
    act_no_year: 'Act No. L of 2013',
    tag: 'Fundamental Human Rights & Custodial Protection',
    status: 'active',
    acts: [
      'Torture and Custodial Death (Prevention) Act, 2013 (Act L of 2013)',
      'National Human Rights Commission Act, 2009',
      'Article 35(5) Constitution of Bangladesh'
    ],
    subcategories: [
      'Custodial torture',
      'Illegal detention',
      'Extrajudicial actions',
      'Discrimination',
      'Human rights violations'
    ],
    bangla_subcategories: [
      'হেফাজতে নির্যাতন',
      'বেআইনি আটক',
      'বিচারবহির্ভূত পদক্ষেপ',
      'বৈষম্য',
      'মানবাধিকার লঙ্ঘন'
    ],
    simple_summary: 'Enacted pursuant to the UN Convention Against Torture (UNCAT). It makes any physical or mental torture by law enforcement personnel (police, RAB, intelligence agencies) a strict non-bailable criminal offence. The victim or family can file a direct criminal case before the Sessions Judge Court, which must order independent medical examination and judicial inquiry.',
    simple_summary_bn: 'জাতিসংঘের নির্যাতন বিরোধী সনদের আলোকে প্রণীত আইন। পুলিশ, র্যাব বা যেকোনো আইন প্রয়োগকারী সংস্থার হেফাজতে শারীরিক বা মানসিক নির্যাতনকে অজামিনযোগ্য অপরাধ গণ্য করা হয়েছে। ভিকটিম বা তার পরিবার সরাসরি মহানগর বা দায়রা জজ আদালতে মামলা করতে পারেন এবং আদালত তাৎক্ষণিক চিকিৎসক দ্বারা পরীক্ষার নির্দেশ দেন।',
    key_provisions: [
      'Section 2(6): Broad definition of torture including mental duress, severe physical pain, and humiliating treatment.',
      'Section 13: Direct complaint procedure before the Court of Sessions Judge against public servants.',
      'Section 14: Mandatory medical examination of the arrested person within 24 hours by a registered civil surgeon.',
      'Section 15: Minimum 5 years imprisonment and fine for torture; life imprisonment and compensation for custodial death.'
    ],
    penalties: 'Torture in custody carries minimum 5 years imprisonment and 50,000 BDT fine; causing custodial death carries life imprisonment and minimum 100,000 BDT compensation payable directly to victim’s family.',
    penalties_bn: 'হেফাজতে নির্যাতনের জন্য ন্যূনতম ৫ বছর কারাদণ্ড এবং হেফাজতে মৃত্যুর ঘটনায় যাবজ্জীবন কারাদণ্ড ও নিহতের পরিবারকে ক্ষতিপূরণ দেওয়ার বিধান রয়েছে।',
    procedure_steps: [
      { step: 1, title: 'Immediate Medical Documentation', desc: 'Get victim examined by Government Hospital or Civil Surgeon to record injuries.' },
      { step: 2, title: 'File Complaint in Sessions Court', desc: 'File formal complaint petition under Section 13 of Act L of 2013 before Sessions Judge.' },
      { step: 3, title: 'Judicial Inquiry & Trial', desc: 'Court orders judicial probe by an officer not below Superintendent of Police or Judicial Magistrate.' }
    ],
    required_documents: ['Certified medical injury report', 'Arrest memo or remand order copy', 'Photographic / Video evidence of injuries'],
    immediate_actions: ['Demand immediate medical examination from Magistrate upon remand production.', 'Submit complaint copy to National Human Rights Commission (NHRC).'],
    specialist_match: 'Human Rights & Criminal Defense',
    keywords: ['human rights', 'custodial torture', 'illegal detention', 'extrajudicial', 'police brutality', 'section 54', 'মানবাধিকার', 'হেফাজতে নির্যাতন', 'বেআইনি আটক', 'পুলিশ নির্যাতন']
  },

  // 9. Women & Child
  {
    id: 'law-women-child-repression',
    seq: 9,
    title: 'Nari O Shishu Nirjatan Daman Ain, 2000 (Amended 2020): Sexual Violence, Dowry & Harassment',
    bangla_title: 'নারী ও শিশু নির্যাতন দমন আইন ২০০০ (সংশোধিত ২০২০): যৌতুক, ধর্ষণ ও নির্যাতন দমন',
    category: 'women-child',
    category_label: 'Women & Child',
    category_bangla: 'নারী ও শিশু সুরক্ষা',
    act_no_year: 'Act No. VIII of 2000 (Amended 2020)',
    tag: 'Protection of Women and Minors',
    status: 'active',
    acts: [
      'Nari O Shishu Nirjatan Daman Ain, 2000 (Amended 2020)',
      'Dowry Prohibition Act, 2018 (Act No. XXXIX of 2018)',
      'Children Act, 2013'
    ],
    subcategories: [
      'Sexual harassment',
      'Dowry torture',
      'Child abuse',
      'Trafficking',
      'Domestic violence'
    ],
    bangla_subcategories: [
      'যৌন হয়রানি ও নিপীড়ন',
      'যৌতুকের জন্য নির্যাতন',
      'শিশু নির্যাতন ও নিপীড়ন',
      'নারী ও শিশু পাচার',
      'পারিবারিক নির্যাতন'
    ],
    simple_summary: 'Special criminal law establishing dedicated Nari O Shishu Nirjatan Daman Tribunals across every district of Bangladesh. Punishes rape, attempted rape, sexual harassment (Eve-teasing), dowry death and torture (Sec 11), acid throwing, and trafficking. The 2020 amendment incorporated the death penalty for rape under Section 9(1).',
    simple_summary_bn: 'নারী ও শিশুদের প্রতি সহিংসতা রোধে প্রতিটি জেলায় বিশেষ ট্রাইব্যুনাল গঠনকারী আইন। ধর্ষণ, যৌন নিপীড়ন, যৌতুকের জন্য মারধর ও হত্যা (১১ ধারা), এসিড নিক্ষেপ এবং পাচারের বিচার এতে হয়। ২০২০ সালের সংশোধনীতে ধর্ষণের শাস্তি হিসেবে মৃত্যুদণ্ডের বিধান যুক্ত করা হয়েছে।',
    key_provisions: [
      'Section 9(1): Punishment for rape — death sentence or rigorous imprisonment for life, and fine.',
      'Section 10: Sexual harassment and assault on woman’s modesty — rigorous imprisonment up to 10 years.',
      'Section 11(Ka)-(Ga): Death for dowry torture (death/life), grievous hurt (5-12 years), simple hurt (1-3 years).',
      'Section 32: Mandatory medical examination within 24 hours and victim statement recording under Section 22.'
    ],
    penalties: 'Sentences range from 3 years for dowry demand to mandatory death penalty or life imprisonment for rape, acid throwing, and dowry homicide.',
    penalties_bn: 'যৌতুক দাবির জন্য ১-৫ বছর, যৌতুকের কারণে হত্যা বা ধর্ষণের ক্ষেত্রে যাবজ্জীবন সশ্রম কারাদণ্ড থেকে মৃত্যুদণ্ড পর্যন্ত হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Admit to Hospital / OCC', desc: 'Take victim to One-Stop Crisis Center (OCC) in Medical College Hospital for forensic test.' },
      { step: 2, title: 'Register FIR at Thana', desc: 'Thana must lodge FIR without delay; if refused, file directly before Nari O Shishu Tribunal.' },
      { step: 3, title: 'Tribunal Summary Trial', desc: 'Tribunal records victim testimony in camera and concludes trial within 180 working days.' }
    ],
    required_documents: ['Forensic Medical Report from OCC', 'Kabin-nama if matrimonial dispute', 'Audio/Video/WhatsApp proof of dowry demand'],
    immediate_actions: ['Call National Helpline 109 or Police 999 immediately.', 'Preserve unwashed clothes and forensic evidence after any assault.'],
    specialist_match: 'Women & Child Rights',
    keywords: ['women', 'child', 'sexual harassment', 'dowry', 'child abuse', 'trafficking', 'nari shishu', 'rape', 'নারী ও শিশু', 'যৌতুক', 'ধর্ষণ', 'নিপীড়ন', 'ইভটিজিং']
  },

  // 10. Cybercrime & IT
  {
    id: 'law-cyber-security-2023',
    seq: 10,
    title: 'Cyber Security Act, 2023: Online Fraud, Defamation, Hacking & Digital Safety',
    bangla_title: 'সাইবার নিরাপত্তা আইন ২০২৩: অনলাইন প্রতারণা, মানহানি, হ্যাকিং ও সাইবার অপরাধ',
    category: 'cybercrime-it',
    category_label: 'Cybercrime & IT',
    category_bangla: 'সাইবার ও তথ্যপ্রযুক্তি',
    act_no_year: 'Act No. XXVIII of 2023',
    tag: 'Digital Security, Cyber Fraud & Privacy',
    status: 'active',
    acts: [
      'Cyber Security Act, 2023 (Act XXVIII of 2023)',
      'Information and Communication Technology Act, 2006'
    ],
    subcategories: [
      'Hacking',
      'Online fraud',
      'Cyber harassment',
      'Data theft',
      'Identity theft',
      'Digital defamation'
    ],
    bangla_subcategories: [
      'হ্যাকিং ও বেআইনি প্রবেশ',
      'অনলাইন প্রতারণা ও স্ক্যাম',
      'সাইবার হেনস্তা ও ব্ল্যাকমেইল',
      'তথ্য চুরি ও গোপনীয়তা লঙ্ঘন',
      'ভুয়া প্রোফাইল ও পরিচয় চুরি',
      'অনলাইন মানহানি ও অপপ্রচার'
    ],
    simple_summary: 'Replaced the Digital Security Act 2018 in September 2023. Governs hacking, identity theft, financial fraud via bKash/Nagad/cards, defamatory social media postings, and blackmail. Several non-violent speech offences were made bailable with fines, while critical infrastructure hacking and financial cyber fraud remain non-bailable with severe imprisonment.',
    simple_summary_bn: '২০২৩ সালের সেপ্টেম্বরে পাস হওয়া আইন। ফেসবুক/হোয়াটসঅ্যাপে ভুয়া আইডি খুলে ব্ল্যাকমেইল, বিকাশ বা ব্যাংকিং প্রতারণা, ওয়েবসাইট হ্যাকিং এবং ডিজিটাল মানহানির বিচার সাইবার ট্রাইব্যুনালে পরিচালিত হয়। অনলাইন মানহানির ক্ষেত্রে কারাদণ্ডের পরিবর্তে জরিমানার বিধান রাখা হয়েছে।',
    key_provisions: [
      'Section 24: Identity theft, fake social media accounts — imprisonment up to 5 years and fine.',
      'Section 26: Collection or disclosure of identity details without authorization — imprisonment up to 5 years.',
      'Section 29: Publishing defamatory information online — bailable, punishment with fine up to 25 Lakh BDT.',
      'Section 34: Hacking computers and information infrastructure — rigorous imprisonment up to 14 years and fine.'
    ],
    penalties: 'Up to 5 years imprisonment for fake profiles and digital fraud; up to 14 years for critical database hacking; online defamation carries up to 25 Lakh BDT fine.',
    penalties_bn: 'ভুয়া প্রোফাইল ও অনলাইন প্রতারণায় সর্বোচ্চ ৫ বছর, হ্যাকিংয়ে ১৪ বছর কারাদণ্ড এবং অনলাইন মানহানিতে সর্বোচ্চ ২৫ লাখ টাকা জরিমানা।',
    procedure_steps: [
      { step: 1, title: 'Preserve Digital Evidence', desc: 'Save unedited screenshots, URL links, profile IDs, WhatsApp exports, and transaction IDs.' },
      { step: 2, title: 'File Police GD & Cyber Complaint', desc: 'Lodge GD at Thana and report online to Police Cyber Support for Women (PCSW) or CID Cyber Police.' },
      { step: 3, title: 'Cyber Tribunal Case', desc: 'File formal cyber case before the Cyber Tribunal in Dhaka / Divisional headquarters.' }
    ],
    required_documents: ['Full URL and screenshots with timestamp', 'NID copy', 'Bank or MFS transaction statement if money scam'],
    immediate_actions: ['Do not delete extortion messages; take timestamped screen recordings.', 'Call Police Cyber Crime Hotline 01320000888 or 999.'],
    specialist_match: 'Cyber Law & Tech Litigation',
    keywords: ['cyber', 'cybercrime', 'hacking', 'online fraud', 'cyber harassment', 'data theft', 'identity theft', 'facebook', 'bkash fraud', 'সাইবার', 'হ্যাকিং', 'ফেসবুক', 'অনলাইন প্রতারণা', 'মানহানি']
  },

  // 11. Labour
  {
    id: 'law-labour-act-2006',
    seq: 11,
    title: 'Bangladesh Labour Act, 2006 (Amended): Termination, Gratuity, Wages & Safety',
    bangla_title: 'বাংলাদেশ শ্রম আইন ২০০৬ (সংশোধিত): চাকরিচ্যুতি, গ্র্যাচুইটি, বকেয়া বেতন ও ক্ষতিপূরণ',
    category: 'labour',
    category_label: 'Labour',
    category_bangla: 'শ্রম ও কর্মসংস্থান',
    act_no_year: 'Act No. XLII of 2006 (Amended 2013 & 2018)',
    tag: 'Employment Rights & Labour Court Redress',
    status: 'active',
    acts: [
      'The Bangladesh Labour Act, 2006 (Act XLII of 2006)',
      'The Bangladesh Labour Rules, 2015'
    ],
    subcategories: [
      'Wrongful termination',
      'Unpaid wages',
      'Workplace injury',
      'Labour disputes',
      'Trade union rights'
    ],
    bangla_subcategories: [
      'বেআইনি চাকরিচ্যুতি',
      'বকেয়া বেতন ও ভাতা',
      'কর্মক্ষেত্রে দুর্ঘটনা ও ক্ষতিপূরণ',
      'শ্রম বিরোধ ও অসন্তোষ',
      'ট্রেড ইউনিয়ন ও যৌথ দরকষাকষি'
    ],
    simple_summary: 'Protects workers and employees across industrial, commercial, and garment sectors. Section 26 mandates 120 days notice or pay in lieu for termination of permanent workers, plus 30 days wages for every completed year of service (gratuity/separation benefit). Unpaid wages or wrongful dismissal can be contested directly before the Labour Court within strict statutory time limits.',
    simple_summary_bn: 'কারখানা, শিল্পপ্রতিষ্ঠান ও বাণিজ্যিক প্রতিষ্ঠানের কর্মকর্তা-কর্মচারীদের অধিকার সুরক্ষার মূল আইন। স্থায়ী শ্রমিককে বিনা কারণে চাকরিচ্যুত করলে ১২০ দিনের নোটিশ বেতন এবং প্রতি বছর চাকরির জন্য ৩০ দিনের মূল বেতন সমপরিমাণ ক্ষতিপূরণ দিতে হয়। বকেয়া বেতন ও বেআইনি বরখাস্তের বিরুদ্ধে সরাসরি শ্রম আদালতে মামলা করা যায়।',
    key_provisions: [
      'Section 26: Termination of employment by employer upon notice and payment of statutory compensation.',
      'Section 27: Resignation by worker upon 60 days notice with full entitlement to gratuity and provident fund.',
      'Section 121: Recovery of unpaid wages, overtime, and festival allowances via Labour Court petition.',
      'Section 150: Employer liability for compensation in case of workplace accident, injury, or death.'
    ],
    penalties: 'Employers failing to pay legal terminal dues face criminal prosecution, fine up to 25,000 BDT, and distress warrant under Section 307; repeat violations carry double fines.',
    penalties_bn: 'শ্রমিককে আইনানুগ পাওনা না দিলে নিয়োগকর্তার বিরুদ্ধে শ্রম আদালতে মামলা ও অর্থদণ্ডের বিধান রয়েছে।',
    procedure_steps: [
      { step: 1, title: 'Submit Grievance to Employer', desc: 'Submit formal written grievance petition to employer within 30 days under Section 33.' },
      { step: 2, title: 'Department of Inspection (DIFE)', desc: 'If unresolved within 30 days, file complaint before DIFE or Labour Directorate.' },
      { step: 3, title: 'Labour Court Filing', desc: 'File formal Labour Court case within 30 days of grievance decision or expiry of response time.' }
    ],
    required_documents: ['Appointment Letter & ID card', 'Pay slips & bank salary statements', 'Termination letter / grievance submission proof'],
    immediate_actions: ['Submit Section 33 written grievance within 30 days without fail.', 'Preserve time cards, attendance records, and pay slips.'],
    specialist_match: 'Labour & Employment Law',
    keywords: ['labour', 'wrongful termination', 'unpaid wages', 'workplace injury', 'gratuity', 'labour court', 'provident fund', 'শ্রম আইন', 'চাকরিচ্যুতি', 'বকেয়া বেতন', 'গ্র্যাচুইটি', 'শ্রম আদালত']
  },

  // 12. Business & Corporate
  {
    id: 'law-companies-act-1994',
    seq: 12,
    title: 'The Companies Act, 1994: Corporate Governance, Shareholder Rights & Winding Up',
    bangla_title: 'কোম্পানি আইন ১৯৯৪: কর্পোরেট ব্যবস্থাপনা, শেয়ারহোল্ডার অধিকার ও বিরোধ নিষ্পত্তি',
    category: 'business-corporate',
    category_label: 'Business & Corporate',
    category_bangla: 'ব্যবসা ও কর্পোরেট',
    act_no_year: 'Act No. XVIII of 1994',
    tag: 'Corporate Formation, Mergers & Governance',
    status: 'active',
    acts: [
      'The Companies Act, 1994 (Act XVIII of 1994)',
      'Partnership Act, 1932 (Act IX of 1932)'
    ],
    subcategories: [
      'Company formation',
      'Shareholder disputes',
      'Corporate fraud',
      'Partnership disputes',
      'Insolvency'
    ],
    bangla_subcategories: [
      'কোম্পানি গঠন ও নিবন্ধন',
      'শেয়ারহোল্ডারদের অভ্যন্তরীণ বিরোধ',
      'কর্পোরেট জালিয়াতি ও অপব্যবহার',
      'অংশীদারি কারবারের বিরোধ',
      'কোম্পানি অবলুপ্তি ও দেউলিয়াত্ব'
    ],
    simple_summary: 'Regulates private limited companies, public limited companies, and foreign entities in Bangladesh. Section 233 provides powerful protection to minority shareholders against oppression and mismanagement by majority directors. The High Court Division Company Bench holds exclusive jurisdiction to rectify share registers, order management buyouts, or wind up companies.',
    simple_summary_bn: 'বাংলাদেশে প্রাইভেট ও পাবলিক লিমিটেড কোম্পানি গঠন ও পরিচালনার মূল আইন। ২৩৩ ধারার অধীন সংখ্যালঘু শেয়ারহোল্ডাররা সংখ্যাগরিষ্ঠ পরিচালকদের অনিয়ম, অর্থ আত্মসাৎ বা দমনমূলক আচরণের বিরুদ্ধে সরাসরি হাইকোর্টের কোম্পানি বেঞ্চে মামলা করে প্রতিকার পেতে পারেন।',
    key_provisions: [
      'Section 233: Protection of minority shareholders against oppression or prejudicial management.',
      'Section 38: Power of High Court to rectify register of members for illegal share transfers.',
      'Section 241: Grounds on which a company may be wound up by the High Court (just and equitable clause).',
      'Section 106: Removal of directors by ordinary resolution of general meeting.'
    ],
    penalties: 'Directors siphoning company funds face criminal fraud charges, disqualification from holding directorship, and personal asset attachment.',
    penalties_bn: 'কোম্পানির অর্থ তছরুপকারী পরিচালকদের বিরুদ্ধে ফৌজদারি মামলা, পরিচালক পদে অযোগ্যতা এবং ব্যক্তিগত সম্পত্তি বাজেয়াপ্তের আদেশ হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Statutory Inspection of RJSC Files', desc: 'Procure certified copy of Memorandum, Articles, and Form XII from RJSC.' },
      { step: 2, title: 'Company Matter before High Court', desc: 'File petition under Section 233 or Section 38 before Supreme Court Company Bench.' },
      { step: 3, title: 'Interim Injunction & Special Audit', desc: 'Court issues injunction restraining bank operations or appoints independent chartered accountant for special audit.' }
    ],
    required_documents: ['Memorandum & Articles of Association (MoA & AoA)', 'Form XII (List of Directors)', 'Share certificates and audited financial balance sheets'],
    immediate_actions: ['Conduct immediate search of company profile at RJSC portal.', 'Issue formal legal notice demanding inspection of accounts under Section 192.'],
    specialist_match: 'Corporate & Commercial Law',
    keywords: ['business', 'corporate', 'company', 'shareholder', 'rjsc', 'directors', 'partnership', 'section 233', 'কোম্পানি', 'শেয়ারহোল্ডার', 'ব্যবসা', 'পরিচালক', 'আরজেএসসি']
  },

  // 13. Contract
  {
    id: 'law-contract-act-1872',
    seq: 13,
    title: 'The Contract Act, 1872: Commercial Agreements, Breach & Liquidated Damages',
    bangla_title: 'চুক্তি আইন ১৮৭২: বাণিজ্যিক চুক্তি, চুক্তিভঙ্গ ও ক্ষতিপূরণ দাবি',
    category: 'contract',
    category_label: 'Contract',
    category_bangla: 'চুক্তি আইন',
    act_no_year: 'Act No. IX of 1872',
    tag: 'Contractual Enforceability & Breach',
    status: 'active',
    acts: [
      'The Contract Act, 1872 (Act IX of 1872)',
      'Specific Relief Act, 1877 (Act I of 1877)'
    ],
    subcategories: [
      'Breach of contract',
      'Contract drafting',
      'Damages',
      'Commercial agreements',
      'Non-performance'
    ],
    bangla_subcategories: [
      'চুক্তিভঙ্গ ও ব্যত্যয়',
      'চুক্তি প্রণয়ন ও শর্তাদি',
      'ক্ষতিপূরণ ও লোকসান দাবি',
      'বাণিজ্যিক সরবরাহ চুক্তি',
      'চুক্তির বাধ্যবাধকতা অমান্য'
    ],
    simple_summary: 'Defines the legal prerequisites of valid agreements, offer, acceptance, consideration, and remedies for breach. Under Section 73, an aggrieved party is entitled to receive compensation for any loss or damage naturally arising in the usual course of things from a breach of contract.',
    simple_summary_bn: 'বাণিজ্যিক ও ব্যক্তিগত চুক্তির বৈধতা এবং চুক্তিভঙ্গের প্রতিকার নির্ধারণ করে। ৭৩ ধারা মোতাবেক চুক্তিভঙ্গের কারণে স্বাভাবিকভাবে ক্ষতিগ্রস্ত পক্ষ অপর পক্ষের কাছ থেকে উপযুক্ত আর্থিক ক্ষতিপূরণ দাবি করতে পারে।',
    key_provisions: [
      'Section 10: All agreements are contracts if made by free consent of parties competent to contract for lawful consideration.',
      'Section 73: Compensation for loss or damage caused by breach of contract.',
      'Section 74: Compensation for breach of contract where penalty is stipulated in agreement (liquidated damages).',
      'Section 124 & 126: Contracts of Indemnity and Guarantee protecting lenders and creditors.'
    ],
    penalties: 'Courts award compensatory damages, interest, and costs of litigation; intentional fraudulent inducement incurs concurrent criminal charges under Penal Code Sec 420.',
    penalties_bn: 'আদালত চুক্তিভঙ্গকারী পক্ষকে সম্পূর্ণ ক্ষতিপূরণ, সুদ ও খরচা প্রদানের ডিক্রি দেন; প্রতারণামূলক চুক্তি হলে ৪২০ ধারায় ফৌজদারি মামলা হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Serve Legal Notice', desc: 'Advocate serves registered demand notice granting 15 to 30 days to remedy breach.' },
      { step: 2, title: 'File Money Suit or Specific Performance', desc: 'File civil suit in Joint District Judge Court for recovery of liquidated damages or specific performance.' },
      { step: 3, title: 'Attachment before Judgment', desc: 'Apply under Order 38 Rule 5 CPC to attach defendant’s bank account to secure decree.' }
    ],
    required_documents: ['Original signed contract / Agreement on non-judicial stamp', 'Payment receipts, bank transfer slips, invoices', 'Written correspondence & breach notice proof'],
    immediate_actions: ['Issue formal legal notice of breach before limitation period expires.', 'Calculate liquidated damages and consequential losses.'],
    specialist_match: 'Commercial Contracts & Arbitration',
    keywords: ['contract', 'breach of contract', 'damages', 'commercial agreement', 'stamp duty', 'section 73', 'চুক্তি', 'চুক্তিভঙ্গ', 'ক্ষতিপূরণ', 'বাণিজ্যিক চুক্তি']
  },

  // 14. Banking & Finance
  {
    id: 'law-banking-ni-act',
    seq: 14,
    title: 'Negotiable Instruments Act (Sec 138) & Money Loan Courts (Artha Rin Adalat)',
    bangla_title: 'হস্তান্তরযোগ্য দলিল আইন (ধারা ১৩৮) ও অর্থ ঋণ আদালত: চেক ডিজঅনার ও ঋণ আদায়',
    category: 'banking-finance',
    category_label: 'Banking & Finance',
    category_bangla: 'ব্যাংকিং ও অর্থায়ন',
    act_no_year: 'Act XXVI of 1881 & Act VIII of 2003',
    tag: 'Cheque Dishonour, Debt Recovery & Banking Disputes',
    status: 'active',
    acts: [
      'The Negotiable Instruments Act, 1881 (Act XXVI of 1881, Section 138)',
      'Artha Rin Adalat Ain, 2003 (Act No. VIII of 2003)',
      'Bank Company Act, 1991'
    ],
    subcategories: [
      'Cheque dishonour',
      'Loan default',
      'Banking disputes',
      'Mortgage issues',
      'Financial fraud'
    ],
    bangla_subcategories: [
      'চেক বাউন্স ও ডিজঅনার',
      'ব্যাংক ঋণ খেলাপি',
      'ব্যাংকিং লেনদেনের বিরোধ',
      'বন্ধকি সম্পত্তি নিলাম',
      'আর্থিক জালিয়াতি ও প্রতারণা'
    ],
    simple_summary: 'Under Section 138 of the NI Act, a bounced bank cheque due to insufficiency of funds is a strict criminal offence. The payee must serve a formal legal notice within 30 days of dishonour, granting 30 days to pay; if unpaid, a criminal complaint must be filed in court within the next 30 days. Artha Rin Adalat handles institutional bank default recovery.',
    simple_summary_bn: 'অ্যাকাউন্টে পর্যাপ্ত টাকা না থাকার কারণে চেক বাউন্স বা ডিজঅনার হওয়া ১৩৮ ধারায় সরাসরি ফৌজদারি অপরাধ। চেক বাউন্স হওয়ার ৩০ দিনের মধ্যে আইনজীবীর মাধ্যমে লিখিত লিগ্যাল নোটিশ পাঠিয়ে ৩০ দিন সময় দিতে হয়। উক্ত সময়ের মধ্যে টাকা পরিশোধ না করলে পরবর্তী ৩০ দিনের মধ্যে আদালতে মামলা করতে হয়।',
    key_provisions: [
      'Section 138 NI Act: Cheque dishonour for insufficiency of funds — imprisonment up to 1 year, or fine up to thrice the cheque amount, or both.',
      'Section 138(1)(b): Mandatory statutory legal notice within 30 days of cheque return memo.',
      'Section 141 NI Act: Company cheque bouncing makes all active directors personally liable.',
      'Artha Rin Adalat Ain 2003: Special tribunal proceedings for bank loan recovery and auction of mortgaged assets.'
    ],
    penalties: 'Up to 1 year imprisonment and mandatory fine up to triple the cheque face value; 50% must be deposited before filing appeal.',
    penalties_bn: 'সর্বোচ্চ ১ বছর কারাদণ্ড এবং চেকের অংকের সর্বোচ্চ তিনগুণ পর্যন্ত অর্থদণ্ড; আপিল করতে হলে চেকের ৫০% টাকা আদালতে জমা দিতে হয়।',
    procedure_steps: [
      { step: 1, title: 'Obtain Bank Dishonour Memo', desc: 'Collect bank dishonour slip confirming "Insufficient Funds" or "Account Closed".' },
      { step: 2, title: 'Serve 30-Day Legal Notice', desc: 'Advocate sends registered legal notice demanding payment within 30 days.' },
      { step: 3, title: 'File Case in Magistrate Court', desc: 'File formal criminal case under Section 138 within 30 days after notice period expires.' }
    ],
    required_documents: ['Original dishonoured cheque', 'Bank Return Memo (slip)', 'Postal receipt and A/D card of legal notice'],
    immediate_actions: ['Keep track of strict 30-day statutory limitation clocks.', 'Preserve original cheque and bank memo in secure vault.'],
    specialist_match: 'Banking & Financial Crimes',
    keywords: ['banking', 'finance', 'cheque dishonour', 'bounced cheque', 'section 138', 'artha rin', 'loan default', 'চেক ডিজঅনার', 'চেক বাউন্স', 'ব্যাংক ঋণ', 'অর্থ ঋণ আদালত']
  },

  // 15. Tax & VAT
  {
    id: 'law-tax-vat-2023',
    seq: 15,
    title: 'Income Tax Act, 2023 & VAT Act, 2012: Corporate Tax, Audits, Penalties & Appeals',
    bangla_title: 'আয়কর আইন ২০২৩ ও ভ্যাট আইন ২০১২: কর নির্ধারণ, অডিট, জরিমানা ও আপিল ট্রাইব্যুনাল',
    category: 'tax-vat',
    category_label: 'Tax & VAT',
    category_bangla: 'কর ও ভ্যাট',
    act_no_year: 'Act No. XII of 2023 & Act No. XLVII of 2012',
    tag: 'Direct Taxation, Customs & Value Added Tax',
    status: 'active',
    acts: [
      'Income Tax Act, 2023 (Act XII of 2023)',
      'Value Added Tax and Supplementary Duty Act, 2012 (Act XLVII of 2012)',
      'Customs Act, 2023'
    ],
    subcategories: [
      'Income tax',
      'VAT disputes',
      'Tax evasion',
      'Customs duty',
      'Tax appeals'
    ],
    bangla_subcategories: [
      'ব্যক্তিগত ও কর্পোরেট আয়কর',
      'ভ্যাট সংক্রান্ত বিরোধ',
      'কর ফাঁকি ও জরিমানা',
      'কাস্টমস শুল্ক ও খালাস',
      'ট্যাক্সেস আপিল ট্রাইব্যুনাল'
    ],
    simple_summary: 'Enacted in 2023 to replace the 1984 Ordinance. Introduces universal digital self-assessment, stringent proof of submission requirements, and revised transfer pricing rules. Taxpayers disputing unjust assessment orders can appeal to the Commissioner (Appeals), Taxes Appellate Tribunal, and ultimately reference to the High Court Division.',
    simple_summary_bn: '২০২৩ সালে প্রণীত নতুন আয়কর আইন ১৯৮৪ সালের অধ্যাদেশকে প্রতিস্থাপন করেছে। আয়কর রিটার্ন দাখিল, ট্যাক্স অডিট এবং ভ্যাট সংক্রান্ত বিরোধের ক্ষেত্রে করদাতা অতিরিক্ত কর নির্ধারণের বিরুদ্ধে কমিশনার (আপিল) এবং ট্যাক্সেস আপিল ট্রাইব্যুনালে আপিল দায়ের করতে পারেন।',
    key_provisions: [
      'Section 166: Universal Self-Assessment Return filing for individuals and corporate entities.',
      'Section 180: Tax audit process and scrutiny of undisclosed bank transactions.',
      'Section 266: Penalty for deliberate concealment of income or furnishing inaccurate particulars.',
      'VAT Act 2012 Section 121: Appeal to Appellate Tribunal upon depositing 10% disputed tax amount.'
    ],
    penalties: 'Concealment of income incurs penalty up to 100% of tax evaded; tax evasion and failure to file TDS may attract criminal prosecution under Section 311.',
    penalties_bn: 'আয় গোপন করলে ফাঁকিকৃত করের ১০০% পর্যন্ত জরিমানা এবং ভুয়া তথ্য দিলে কারাদণ্ড হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Obtain Assessment Order', desc: 'Procure certified copy of DCT (Deputy Commissioner of Taxes) Assessment Order and Demand Notice.' },
      { step: 2, title: 'File Appeal to Commissioner', desc: 'File formal appeal within 45 days upon payment of admitted tax.' },
      { step: 3, title: 'Taxes Appellate Tribunal', desc: 'If rejected, file appeal before Taxes Appellate Tribunal within 60 days.' }
    ],
    required_documents: ['Annual Tax Return copy with proof of submission (PSR)', 'DCT assessment order and demand notice', 'Audited financial statements and bank certs'],
    immediate_actions: ['Calculate 45-day statutory appeal deadline from date of receipt of demand notice.', 'Pay admitted tax portion to maintain appeal validity.'],
    specialist_match: 'Tax & Customs Law',
    keywords: ['tax', 'vat', 'income tax', 'customs', 'nbr', 'tax appeal', 'tribunal', 'tax evasion', 'আয়কর', 'ভ্যাট', 'কাস্টমস', 'ট্যাক্স', 'এনবিআর']
  },

  // 16. Consumer
  {
    id: 'law-consumer-rights-2009',
    seq: 16,
    title: 'Consumer Rights Protection Act, 2009: Adulteration, Overpricing, Defective Goods & Redress',
    bangla_title: 'ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯: ভেজাল পণ্য, অতিরিক্ত দাম, ওজর ও ক্ষতিপূরণ',
    category: 'consumer',
    category_label: 'Consumer',
    category_bangla: 'ভোক্তা অধিকার',
    act_no_year: 'Act No. XXVI of 2009',
    tag: 'Consumer Protection & Fair Trade Practices',
    status: 'active',
    acts: [
      'Consumer Rights Protection Act, 2009 (Act XXVI of 2009)',
      'Safe Food Act, 2013'
    ],
    subcategories: [
      'Defective products',
      'Unfair trade practices',
      'Overcharging',
      'Adulteration',
      'Consumer compensation'
    ],
    bangla_subcategories: [
      'ত্রুটিপূর্ণ ও মেয়াদোত্তীর্ণ পণ্য',
      'অসাধু ব্যবসায়িক আচরণ',
      'নির্ধারিত মূল্যের চেয়ে অতিরিক্ত দাম',
      'খাদ্য ও ঔষধে ভেজাল',
      'ভোক্তা ক্ষতিপূরণ ও পুরস্কার'
    ],
    simple_summary: 'Protects citizens against adulterated food, expired medicines, defective electronics, overpricing beyond MRP, and misleading commercial advertising. Any citizen can lodge a written complaint with the Directorate of National Consumer Rights Protection (DNCRP) within 30 days. When fines are imposed, 25% of the collected fine is handed directly to the complainant.',
    simple_summary_bn: 'পণ্যে ভেজাল, নির্ধারিত মূল্যের চেয়ে বেশি দাম রাখা, মেয়াদোত্তীর্ণ ঔষধ বিক্রয় এবং ওজনে কারচুপির বিরুদ্ধে সাধারণ নাগরিককে ক্ষমতা প্রদানকারী আইন। ঘটনার ৩০ দিনের মধ্যে ভোক্তা অধিকার সংরক্ষণ অধিদপ্তরে (ডিএনসিআরপি) অভিযোগ দাখিল করা যায়। আরোপিত জরিমানার ২৫% অর্থ অভিযোগকারী নাগরিক সরাসরি পুরস্কার হিসেবে পান।',
    key_provisions: [
      'Section 38: Selling goods at price higher than marked maximum retail price (MRP) — fine up to 50,000 BDT or imprisonment.',
      'Section 41: Selling adulterated medicines or food articles — rigorous imprisonment up to 3 years or 2 Lakh BDT fine.',
      'Section 45: Not giving cash memo / receipt to consumer — fine up to 50,000 BDT.',
      'Section 76(4): 25% of all realized administrative fines paid directly to the citizen complainant.'
    ],
    penalties: 'Up to 3 years imprisonment and 2 Lakh BDT fine for adulteration and commercial deception; administrative cancellation of shop/factory trade license.',
    penalties_bn: 'ভেজাল ও ওজনে কারচুপির দায়ে ৩ বছর পর্যন্ত কারাদণ্ড ও ২ লাখ টাকা জরিমানা; আরোপিত জরিমানার ২৫% অভিযোগকারী ভোক্তা পান।',
    procedure_steps: [
      { step: 1, title: 'Preserve Cash Memo & Product', desc: 'Keep cash memo, product barcode, package, and clear photographs of MRP/expiry.' },
      { step: 2, title: 'Lodge DNCRP Complaint', desc: 'Submit written or online complaint to DNCRP Director General within 30 days.' },
      { step: 3, title: 'Hearing & 25% Fine Award', desc: 'DNCRP conducts hearing; business is fined and 25% check handed over to complainant.' }
    ],
    required_documents: ['Purchase cash memo or digital invoice', 'Photograph of defective product and MRP price tag', 'National ID card of complainant'],
    immediate_actions: ['File DNCRP complaint before the 30-day statutory limitation expires.', 'Call DNCRP Consumer Helpline 16121.'],
    specialist_match: 'Consumer Law & Food Safety',
    keywords: ['consumer', 'consumer rights', 'defective products', 'adulteration', 'overcharging', 'mrp', 'dncrp', 'ভোক্তা অধিকার', 'অতিরিক্ত দাম', 'ভেজাল', 'ক্যাশমেমো']
  },

  // 17. Education
  {
    id: 'law-education-acts-bd',
    seq: 17,
    title: 'Education Acts & High Court Directives: Anti-Ragging, Admission Fraud & Student Rights',
    bangla_title: 'শিক্ষা আইন ও উচ্চ আদালতের নির্দেশনা: র্যাগিং প্রতিরোধ, ভর্তি অনিয়ম ও শিক্ষার্থীর অধিকার',
    category: 'education',
    category_label: 'Education',
    category_bangla: 'শিক্ষা ও বিশ্ববিদ্যালয়',
    act_no_year: 'Private University Act 2010 & High Court Directives',
    tag: 'Academic Regulations & Student Protection',
    status: 'active',
    acts: [
      'Private University Act, 2010 (Act No. XXXV of 2010)',
      'Intermediate and Secondary Education Ordinances',
      'High Court Anti-Ragging Guidelines (Writ Petition No. 12927/2019)'
    ],
    subcategories: [
      'Admission disputes',
      'Ragging',
      'Academic fraud',
      'Certificate disputes',
      'Disciplinary actions'
    ],
    bangla_subcategories: [
      'ভর্তি অনিয়ম ও বাতিল',
      'ক্যাম্পাসে র্যাগিং ও বুলিং',
      'জাল সার্টিফিকেট ও একাডেমিক জালিয়াতি',
      'সার্টিফিকেট ও নম্বরপত্র বিরোধ',
      'বেআইনি বহিষ্কার ও শৃঙ্খলা পদক্ষেপ'
    ],
    simple_summary: 'Governs institutional academic integrity, private university accreditation, and student protections against campus ragging, bullying, and unlawful expulsion. High Court Division directives require every university and college to maintain an Anti-Ragging Committee and Squad; severe ragging constitutes a non-bailable criminal assault.',
    simple_summary_bn: 'বিশ্ববিদ্যালয় ও শিক্ষা প্রতিষ্ঠানে শিক্ষার্থীদের অধিকার, সার্টিফিকেট সংক্রান্ত বিরোধ এবং ক্যাম্পাসে র্যাগিং-বুলিং প্রতিরোধের আইন। মহামান্য হাইকোর্টের নির্দেশনা অনুযায়ী প্রতিটি প্রতিষ্ঠানে র্যাগিং বিরোধী কমিটি থাকতে হবে। র্যাগিং ও শারীরিক নির্যাতন সরাসরি ফৌজদারি অপরাধ হিসেবে গণ্য।',
    key_provisions: [
      'Private University Act Sec 42: UGC power to investigate financial and academic irregularities in universities.',
      'High Court Anti-Ragging Directives: Mandatory expulsion of students engaging in ragging and criminal prosecution.',
      'Disciplinary Due Process: No student can be expelled without formal show-cause notice and fair hearing.',
      'Penal Code Sec 468 & 471: Using forged academic certificates carries up to 7 years imprisonment.'
    ],
    penalties: 'Perpetrators of ragging face academic expulsion and criminal imprisonment under Penal Code 323/325/506; institutions face loss of UGC accreditation.',
    penalties_bn: 'র্যাগিংয়ে জড়িত শিক্ষার্থীদের বহিষ্কার ও ফৌজদারি আদালতে বিচার; জাল সনদের ক্ষেত্রে ৭ বছর পর্যন্ত কারাদণ্ড হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Submit Anti-Ragging Complaint', desc: 'File written complaint to Proctor or Head of Anti-Ragging Committee with witness proof.' },
      { step: 2, title: 'UGC & Ministry Petition', desc: 'If institution covers up, submit formal complaint to University Grants Commission (UGC).' },
      { step: 3, title: 'Writ Petition in High Court', desc: 'If arbitrary expulsion or result cancellation occurs, file Article 102 Writ in High Court.' }
    ],
    required_documents: ['Admission documents and Student ID card', 'Show-cause notice and reply copy', 'Medical injury or eyewitness statements'],
    immediate_actions: ['Preserve CCTV and audio/video proof of campus harassment.', 'Submit formal written complaint to Proctor within 48 hours.'],
    specialist_match: 'Education Law & Student Advocacy',
    keywords: ['education', 'ragging', 'admission', 'academic fraud', 'university', 'ugc', 'certificate', 'শিক্ষা', 'র্যাগিং', 'বিশ্ববিদ্যালয়', 'ভর্তি', 'বহিষ্কার']
  },

  // 18. Medical & Healthcare (The exact domain from user screenshot!)
  {
    id: 'law-medical-healthcare-bd',
    seq: 18,
    title: 'Bangladesh Medical and Dental Council Act, 2010: Medical Negligence, Malpractice & Patient Rights',
    bangla_title: 'বাংলাদেশ মেডিকেল অ্যান্ড ডেন্টাল কাউন্সিল আইন ২০১০: চিকিৎসা অবহেলা, রোগীর অধিকার ও ক্ষতিপূরণ',
    category: 'medical-healthcare',
    category_label: 'Medical & Healthcare',
    category_bangla: 'চিকিৎসা ও স্বাস্থ্যসেবা',
    act_no_year: 'Act No. LXI of 2010',
    tag: 'Medical Practice, Patient Rights & Clinical Negligence',
    status: 'active',
    acts: [
      'Bangladesh Medical and Dental Council Act, 2010 (Act LXI of 2010)',
      'The Medical Practice and Private Clinics and Laboratories (Regulation) Ordinance, 1982',
      'The Penal Code, 1860 (Section 304A - Death by Negligence)'
    ],
    subcategories: [
      'Medical negligence',
      'Malpractice',
      'Patient rights',
      'Medical compensation'
    ],
    bangla_subcategories: [
      'চিকিৎসায় চরম অবহেলা',
      'ভুল চিকিৎসা ও অপচিকিৎসা',
      'রোগীর অধিকার ও গোপনীয়তা',
      'চিকিৎসা ক্ষতিপূরণ দাবি'
    ],
    simple_summary: 'Regulates medical practitioners, hospitals, and diagnostic clinics across Bangladesh. Under the BMDC Act, practising medicine without BMDC registration is punishable with up to 3 years imprisonment. If a patient suffers injury or death due to gross medical negligence (e.g. wrong surgery, wrong blood transfusion, leaving instruments in abdomen), victims can pursue BMDC disciplinary action, criminal charges under Section 304A, and substantial monetary compensation suits in the civil court or High Court.',
    simple_summary_bn: 'বাংলাদেশে চিকিৎসক, ডেন্টাল প্র্যাকটিশনার এবং বেসরকারি ক্লিনিক ও ডায়াগনস্টিক সেন্টারের সেবা নিয়ন্ত্রণকারী আইন। ভুয়া ডাক্তার বা বিএমডিসি সনদহীন চিকিৎসা ৩ বছরের কারাদণ্ডযোগ্য অপরাধ। ভুল চিকিৎসা, অপারেশনের সময় চরম অবহেলা (যেমন পেটে গজ বা কাঁচি রেখে দেওয়া) বা ভুল রক্তের কারণে রোগীর ক্ষতি বা মৃত্যু হলে বিএমডিসিতে লাইসেন্স বাতিলের অভিযোগ, দণ্ডবিধির ৩০৪এ ধারায় মামলা এবং দেওয়ানি আদালতে কোটি টাকার ক্ষতিপূরণ দাবি করা যায়।',
    key_provisions: [
      'Section 22: Practising medicine or surgery without valid BMDC registration — imprisonment up to 3 years or fine up to 1 Lakh BDT.',
      'Section 23: Disciplinary powers of BMDC to cancel or suspend registration of doctor found guilty of infamous professional conduct.',
      'Penal Code Section 304A: Causing death by rash or negligent medical act — imprisonment up to 5 years or fine.',
      'Tort Law & Constitutional Writs: Tortious damages and compensation awarded to patient family for surgical and clinical negligence.'
    ],
    penalties: 'Up to 3 years imprisonment for fake doctors; BMDC license cancellation for guilty practitioners; up to 5 years imprisonment under Section 304A for fatal negligence, plus heavy financial civil compensation.',
    penalties_bn: 'ভুয়া ডাক্তারের জন্য ৩ বছর কারাদণ্ড; ভুল চিকিৎসায় মৃত্যু ঘটালে দণ্ডবিধির ৩০৪এ ধারায় ৫ বছর পর্যন্ত কারাদণ্ড এবং দেওয়ানি আদালতে কোটি টাকার ক্ষতিপূরণ ডিক্রি।',
    procedure_steps: [
      { step: 1, title: 'Secure Complete Medical File', desc: 'Demand and retain all treatment sheets, diagnostic reports, OT notes, doctor prescriptions, and discharge summaries.' },
      { step: 2, title: 'Lodge BMDC Disciplinary Complaint', desc: 'File formal written complaint before the BMDC Registrar for professional inquiry and license cancellation.' },
      { step: 3, title: 'Civil Compensation & Criminal Suit', desc: 'File civil damages suit in District Judge Court and criminal complaint under Section 304A / 338 Penal Code.' }
    ],
    required_documents: ['Original medical prescriptions & doctor advice sheets', 'Diagnostic lab and radiology test reports', 'Operation Theater (OT) notes and hospital discharge card', 'Post-mortem / Death Certificate if fatal outcome'],
    immediate_actions: ['Secure certified copies of the hospital patient bed-head ticket and OT notes immediately.', 'File formal written complaint with BMDC Registrar within 30 days.'],
    specialist_match: 'Medical Negligence & Healthcare Law',
    keywords: ['medical', 'healthcare', 'medical negligence', 'malpractice', 'patient rights', 'medical compensation', 'bmdc', 'doctor', 'hospital', 'wrong treatment', 'ভুল চিকিৎসা', 'ডাক্তার', 'চিকিৎসা অবহেলা', 'হাসপাতাল', 'বিএমডিসি', 'রোগীর অধিকার']
  },

  // 19. Environmental
  {
    id: 'law-environmental-conservation',
    seq: 19,
    title: 'Bangladesh Environment Conservation Act, 1995: Pollution, Hill Cutting & Environment Courts',
    bangla_title: 'বাংলাদেশ পরিবেশ সংরক্ষণ আইন ১৯৯৫: নদী ও বায়ু দূষণ, পাহাড় কাটা ও পরিবেশ আদালত',
    category: 'environmental',
    category_label: 'Environmental',
    category_bangla: 'পরিবেশ আইন',
    act_no_year: 'Act No. I of 1995 (Amended 2010)',
    tag: 'Ecology, River Protection & Industrial Pollution',
    status: 'active',
    acts: [
      'Bangladesh Environment Conservation Act, 1995 (Act I of 1995)',
      'The Environment Court Act, 2010 (Act No. LVI of 2010)',
      'National River Protection Commission Act, 2013'
    ],
    subcategories: [
      'Pollution',
      'Industrial waste',
      'Deforestation',
      'Illegal construction',
      'Environmental compliance'
    ],
    bangla_subcategories: [
      'পরিবেশ ও নদী দূষণ',
      'শিল্প বর্জ্য ও ক্ষতিকর নির্গমন',
      'বন নিধন ও পাহাড় কাটা',
      'জলাশয় ভরাট ও অবৈধ দখল',
      'পরিবেশগত ছাড়পত্র (ইটিপি) বিধিমালা'
    ],
    simple_summary: 'Regulates air, water, and soil pollution, industrial effluent management, and conservation of wetlands and hills. Section 6B strictly prohibits hill cutting without Department of Environment (DoE) clearance. Dedicated Environment Courts and Appellate Courts adjudicate environmental crimes and award environmental compensation (Ecological Compensation) against polluting industries.',
    simple_summary_bn: 'পরিবেশ দূষণ, নদী দখল, কলকারখানার বিষাক্ত বর্জ্য নিঃসরণ এবং পাহাড় কাটা রোধে কার্যকর আইন। পরিবেশ আদালতের মাধ্যমে পরিবেশ দূষণকারী শিল্পপ্রতিষ্ঠানকে কোটি টাকা পরিবেশগত ক্ষতিপূরণ (Environmental Compensation) জরিমানা এবং কারখানা সিলগালার ক্ষমতা রয়েছে।',
    key_provisions: [
      'Section 6B: Absolute restriction on cutting or razing hills without prior approval of Director General.',
      'Section 6C: Prohibition on filling or altering designated wetlands and natural water reservoirs.',
      'Section 12: Mandatory Environmental Clearance Certificate (ECC) and Effluent Treatment Plant (ETP) for factories.',
      'Section 15: Imprisonment up to 10 years and fine up to 10 Lakh BDT for hazardous waste and environmental crimes.'
    ],
    penalties: 'Up to 10 years imprisonment and 10 Lakh BDT fine for hill cutting and industrial waste dumping; repeat offenders face double punishment.',
    penalties_bn: 'পাহাড় কাটা ও ক্ষতিকর বর্জ্য ফেলার জন্য সর্বোচ্চ ১০ বছর কারাদণ্ড ও ১০ লাখ টাকা জরিমানা হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Document Ecological Damage', desc: 'Collect water/air samples, video footage, GPS location, and DoE inspection reports.' },
      { step: 2, title: 'Complaint to DoE Director General', desc: 'Submit formal complaint under Section 17 to Department of Environment (DoE).' },
      { step: 3, title: 'Environment Court Prosecution', desc: 'DoE Inspector or aggrieved person files complaint case before Special Environment Court.' }
    ],
    required_documents: ['Photographs / Video of pollution or hill cutting', 'Water / Air lab test analysis reports', 'DoE inspection memo or show-cause notices'],
    immediate_actions: ['Send urgent written alert to local DoE office and Deputy Commissioner (DC).', 'Initiate Public Interest Litigation (PIL) writ through BELA or legal aid.'],
    specialist_match: 'Environmental Law',
    keywords: ['environmental', 'pollution', 'industrial waste', 'deforestation', 'hill cutting', 'wetlands', 'doe', 'etp', 'পরিবেশ', 'দূষণ', 'পাহাড় কাটা', 'নদী দূষণ', 'পরিবেশ আদালত']
  },

  // 20. Intellectual Property
  {
    id: 'law-intellectual-property-2023',
    seq: 20,
    title: 'The Copyright Act, 2023 & Trade Marks Act, 2009: IP Infringement, Piracy & Counterfeits',
    bangla_title: 'কপিরাইট আইন ২০২৩ ও ট্রেডমার্ক আইন ২০০৯: মেধাস্বত্ব লঙ্ঘন, পাইরেসি ও জাল ব্র্যান্ডিং',
    category: 'intellectual-property',
    category_label: 'Intellectual Property',
    category_bangla: 'মেধাস্বত্ব ও কপিরাইট',
    act_no_year: 'Act No. XXVI of 2023 & Act No. XIX of 2009',
    tag: 'Copyright, Trademarks, Patents & Software IP',
    status: 'active',
    acts: [
      'The Copyright Act, 2023 (Act XXVI of 2023)',
      'The Trade Marks Act, 2009 (Act XIX of 2009)',
      'Patents Act, 2022'
    ],
    subcategories: [
      'Copyright infringement',
      'Trademark disputes',
      'Patent violations',
      'Design theft',
      'Counterfeiting'
    ],
    bangla_subcategories: [
      'কপিরাইট ও সাহিত্য-শিল্পকর্ম লঙ্ঘন',
      'ট্রেডমার্ক ও লোগো নকল',
      'পেটেন্ট ও উদ্ভাবন চুরি',
      'ডিজাইন নকল ও পাইরেসি',
      'জাল ব্র্যান্ডিং ও পণ্য তৈরি'
    ],
    simple_summary: 'Enacted in 2023 to harmonize Bangladesh IP laws with international TRIPS standards, digital media, software, and AI-generated works. Under the Copyright Act and Trade Marks Act, copying trademarks, literary texts, music, cinematographic films, or software without license is a cognizable criminal offence. District Courts can issue immediate Anton Piller search and seizure orders.',
    simple_summary_bn: '২০২৩ সালে পাস হওয়া আধুনিক কপিরাইট আইন এবং ২০০৯ সালের ট্রেডমার্ক আইন। সফটওয়্যার পাইরেসি, ইউটিউব/ফেসবুকে গান-নাটক নকল, বই প্রকাশনা চুরি এবং ব্র্যান্ড লোগো নকল করা সরাসরি ফৌজদারি অপরাধ। আদালত নকল পণ্য বাজেয়াপ্ত করার সার্চ ওয়ারেন্ট এবং ইনজাংশন জারি করতে পারেন।',
    key_provisions: [
      'Copyright Act 2023 Sec 72: Piracy of digital work, software, or films — imprisonment up to 5 years and fine.',
      'Trade Marks Act Sec 73: Applying false trademark or selling counterfeit goods — up to 2 years imprisonment.',
      'Civil Injunction & Anton Piller Order: Power of District Judge to raid infringer warehouses and seize fake stocks.',
      'Section 24: Term of copyright extends throughout life of author plus 60 years post-mortem.'
    ],
    penalties: 'Up to 5 years imprisonment and 5 Lakh BDT fine for commercial software and media piracy; up to 2 years imprisonment for counterfeit trademarking.',
    penalties_bn: 'বাণিজ্যিক পাইরেসি ও সফটওয়্যার চুরির জন্য ৫ বছর পর্যন্ত কারাদণ্ড ও ৫ লাখ টাকা জরিমানা হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Obtain IP Registration Certificate', desc: 'Secure Copyright registration certificate from Copyright Office or Trademark Registry.' },
      { step: 2, title: 'Send Cease & Desist Notice', desc: 'Advocate serves urgent legal notice granting 72 hours to withdraw infringing products.' },
      { step: 3, title: 'File District Court Injunction & Raid', desc: 'File suit before District Judge Court praying for permanent injunction and Anton Piller seizure.' }
    ],
    required_documents: ['Copyright or Trademark Registration Certificate', 'Sample of genuine product alongside counterfeit sample', 'Invoices and market proof of illegal sales'],
    immediate_actions: ['Register IP with Registrar of Copyrights / DPDT immediately.', 'File criminal case with Police Detective Branch (DB) against counterfeiters.'],
    specialist_match: 'Intellectual Property Law',
    keywords: ['intellectual property', 'copyright', 'trademark', 'patent', 'piracy', 'counterfeit', 'logo theft', 'software piracy', 'কপিরাইট', 'ট্রেডমার্ক', 'মেধাস্বত্ব', 'পাইরেসি', 'জাল পণ্য']
  },

  // 21. Immigration
  {
    id: 'law-immigration-overseas-2013',
    seq: 21,
    title: 'Overseas Employment and Migrants Act, 2013: Manpower Fraud, Visa Scams & Migrant Rights',
    bangla_title: 'বৈদেশিক কর্মসংস্থান ও অভিবাসী আইন ২০১৩: আদম পাচার, ভিসা প্রতারণা ও অভিবাসী অধিকার',
    category: 'immigration',
    category_label: 'Immigration',
    category_bangla: 'অভিবাসন ও বৈদেশিক কর্মসংস্থান',
    act_no_year: 'Act No. XLVIII of 2013',
    tag: 'Migrant Workers, Overseas Visas & Recruiting Agencies',
    status: 'active',
    acts: [
      'Overseas Employment and Migrants Act, 2013 (Act XLVIII of 2013)',
      'The Passports Act, 1973',
      'The Foreigners Act, 1946'
    ],
    subcategories: [
      'Visa fraud',
      'Illegal migration',
      'Deportation',
      'Passport disputes',
      'Work permit issues'
    ],
    bangla_subcategories: [
      'ভিসা প্রতারণা ও দালালের ফাঁদ',
      'অবৈধ অভিবাসন ও পাচার',
      'ডিপোর্টেশন ও প্রত্যাবাসন',
      'পাসপোর্ট জব্দ ও জটিলতা',
      'ওয়ার্ক পারমিট ও আকামা বিরোধ'
    ],
    simple_summary: 'Protects Bangladeshi migrant workers seeking employment abroad. Recruiting workers without BMET license, charging excess migration fees, or sending workers on fake visas is a grave criminal offence triable before Special Courts. Victims can recover all cheated money through the BMET arbitration mechanism or criminal trial.',
    simple_summary_bn: 'বিদেশে গমণেচ্ছু কর্মীদের ভিসা প্রতারণা ও আদম দালালদের হাত থেকে রক্ষার আইন। বিএমইটি লাইসেন্স ছাড়া রিক্রুটিং এজেন্সি চালানো, ভুয়া ভিসা দেওয়া বা অতিরিক্ত টাকা নেওয়া জামিনঅযোগ্য অপরাধ। প্রতারিত কর্মী বিএমইটি বা বিশেষ ট্রাইব্যুনালে মামলা করে সম্পূর্ণ অর্থ ফেরত পেতে পারেন।',
    key_provisions: [
      'Section 31: Unlawful recruitment without valid recruiting license — imprisonment up to 5 years and fine.',
      'Section 33: Charging migration fees in excess of government-mandated ceiling — imprisonment up to 5 years.',
      'Section 38: Cheating migrant worker with fake visa or false promises — imprisonment up to 10 years and fine.',
      'Section 43: Establishment of Special Courts for summary trial of migration crimes.'
    ],
    penalties: 'Up to 10 years rigorous imprisonment and minimum 5 Lakh BDT fine for visa fraud and human smuggling; forfeiture of agency security deposit.',
    penalties_bn: 'ভিসা প্রতারণায় ১০ বছর পর্যন্ত সশ্রম কারাদণ্ড এবং ৫ লাখ টাকা জরিমানা; রিক্রুটিং এজেন্সির লাইসেন্স বাতিল ও জামানত বাজেয়াপ্ত।',
    procedure_steps: [
      { step: 1, title: 'Lodge BMET Complaint', desc: 'Submit formal complaint to Director General of BMET with money receipt.' },
      { step: 2, title: 'Arbitration at BMET', desc: 'BMET summons agency to refund money; if unfulfilled, agency security deposit is liquidated.' },
      { step: 3, title: 'Special Court Prosecution', desc: 'File criminal case before Designated Overseas Employment Special Court.' }
    ],
    required_documents: ['Passport copy & BMET Smart Card', 'Money receipts / Bank transfer slips to agency/dalal', 'Offer letter, visa copy, or airline ticket'],
    immediate_actions: ['Keep original money receipts signed by recruiting agency.', 'Report rogue dalals immediately to CID Human Trafficking Wing.'],
    specialist_match: 'Immigration & Migrant Worker Law',
    keywords: ['immigration', 'visa fraud', 'migrant workers', 'bmet', 'manpower agency', 'passport', 'overseas employment', 'অভিবাসন', 'ভিসা প্রতারণা', 'আদম পাচার', 'বিএমইটি', 'দালাল']
  },

  // 22. Administrative
  {
    id: 'law-administrative-tribunals',
    seq: 22,
    title: 'Administrative Tribunals Act, 1980 & Public Service Rules: Govt Service, Dismissal & Pension',
    bangla_title: 'প্রশাসনিক ট্রাইব্যুনাল আইন ১৯৮০ ও সরকারি কর্মচারী বিধিমালা: পদোন্নতি, বরখাস্ত ও পেনশন',
    category: 'administrative',
    category_label: 'Administrative',
    category_bangla: 'প্রশাসনিক ও সরকারি চাকরি',
    act_no_year: 'Act No. VII of 1981',
    tag: 'Civil Servants, Government Service & Tribunals',
    status: 'active',
    acts: [
      'Administrative Tribunals Act, 1980 (Act VII of 1981)',
      'Public Service Act, 2018 (Act No. LVII of 2018)',
      'Government Servants (Discipline and Appeal) Rules, 2018'
    ],
    subcategories: [
      'Government service disputes',
      'Disciplinary actions',
      'Pension and gratuity',
      'Promotion disputes',
      'Tribunal appeals'
    ],
    bangla_subcategories: [
      'সরকারি চাকরির শর্তাবলি ও বিরোধ',
      'বিভাগীয় মামলা ও বরখাস্তের আদেশ',
      'পেনশন, আনুতোষিক ও পিআরএল',
      'জ্যেষ্ঠতা ও পদোন্নতি থেকে বঞ্চিতকরণ',
      'প্রশাসনিক আপিল ট্রাইব্যুনাল'
    ],
    simple_summary: 'Under Article 117 of the Constitution and Act VII of 1981, Administrative Tribunals hold exclusive jurisdiction over terms, conditions, promotion, departmental punishment, dismissal, and pension of civil servants. Ordinary civil courts have no jurisdiction over government service matters. Appeals lie to the Administrative Appellate Tribunal.',
    simple_summary_bn: 'সরকারি কর্মকর্তা-কর্মচারীদের চাকরিচ্যুতি, বিভাগীয় মামলা, পদোন্নতি থেকে বঞ্চিতকরণ এবং পেনশন আটকে রাখার বিরুদ্ধে প্রতিকার পাওয়ার জন্য বিশেষ আদালত। সিভিল কোর্টে সরকারি চাকরির বিষয়ে মামলা করা যায় না; সরাসরি প্রশাসনিক ট্রাইব্যুনাল এবং পরবর্তীতে প্রশাসনিক আপিল ট্রাইব্যুনালে যেতে হয়।',
    key_provisions: [
      'Section 4: Exclusive jurisdiction of Administrative Tribunal over terms and conditions of service of public servants.',
      'Section 4(2): Requirement of exhausting internal departmental administrative appeal before filing tribunal application.',
      'Section 6: Administrative Appellate Tribunal hears appeals against Tribunal orders within 60 days.',
      'Public Service Act Sec 37: Departmental inquiry procedure and natural justice requirements before dismissal.'
    ],
    penalties: 'Tribunals have power to declare dismissal orders illegal, order reinstatement with full back-pay and seniority, and release withheld pension.',
    penalties_bn: 'ট্রাইব্যুনাল অবৈধ বরখাস্তের আদেশ বাতিল করে বকেয়া বেতনসহ চাকরিতে পুনর্বহাল এবং আটকে রাখা পেনশন ছাড়ের নির্দেশ দেন।',
    procedure_steps: [
      { step: 1, title: 'Departmental Appeal', desc: 'Submit statutory departmental appeal to higher authority within 60 days of adverse order.' },
      { step: 2, title: 'File Tribunal Application', desc: 'If appeal rejected or unanswered within 60 days, file case before Administrative Tribunal.' },
      { step: 3, title: 'Appellate Tribunal / Supreme Court', desc: 'Appeal to Administrative Appellate Tribunal; final review before Supreme Court Appellate Division.' }
    ],
    required_documents: ['Appointment and confirmation order', 'Impugned departmental punishment order', 'Copy of departmental appeal and dispatch proof'],
    immediate_actions: ['Exhaust departmental appeal within 60 days without missing deadline.', 'Engage experienced Administrative Tribunal counsel.'],
    specialist_match: 'Administrative & Public Service Law',
    keywords: ['administrative', 'government service', 'pension', 'promotion', 'departmental enquiry', 'tribunal', 'public service act', 'প্রশাসনিক ট্রাইব্যুনাল', 'সরকারি চাকরি', 'পেনশন', 'পদোন্নতি', 'বিভাগীয় মামলা']
  },

  // 23. Election & Political
  {
    id: 'law-election-rpo-1972',
    seq: 23,
    title: 'Representation of the People Order (RPO), 1972: Electoral Code, Disputes & Campaign Laws',
    bangla_title: 'গণপ্রতিনিধিত্ব আদেশ (আরপিও) ১৯৭২: নির্বাচনী আচরণবিধি, মনোনয়নপত্র ও নির্বাচন ট্রাইব্যুনাল',
    category: 'election-political',
    category_label: 'Election & Political',
    category_bangla: 'নির্বাচন ও রাজনৈতিক অধিকার',
    act_no_year: 'President’s Order No. 155 of 1972 (Amended 2023)',
    tag: 'Electoral Rules, Candidate Rights & Petitions',
    status: 'active',
    acts: [
      'Representation of the People Order, 1972 (P.O. 155 of 1972)',
      'Election Commission Secretariat Act, 2009',
      'Code of Conduct for Parliamentary Elections'
    ],
    subcategories: [
      'Election disputes',
      'Nomination rejection',
      'Code of conduct violation',
      'Voting irregularities',
      'Campaign funding'
    ],
    bangla_subcategories: [
      'নির্বাচনী ফলাফল বিরোধ',
      'মনোনয়নপত্র বাতিল ও আপিল',
      'নির্বাচনী আচরণবিধি লঙ্ঘন',
      'ভোটগ্রহণ ও কারচুপি অভিযোগ',
      'নির্বাচনী ব্যয় ও হলফনামা'
    ],
    simple_summary: 'Governs national parliamentary and local government elections in Bangladesh. Regulates candidate eligibility, mandatory asset and loan default disclosures, nomination paper scrutiny, and campaign spending ceilings. Post-election disputes are adjudicated exclusively by Election Tribunals headed by District Judges.',
    simple_summary_bn: 'জাতীয় সংসদ ও স্থানীয় সরকার নির্বাচনের মূল আইন। প্রার্থীর যোগ্যতা, ঋণখেলাপি যাচাই, মনোনয়নপত্র বৈধতা এবং নির্বাচনী আচরণবিধি লঙ্ঘনের বিচার এর মাধ্যমে হয়। রিটার্নিং অফিসার মনোনয়নপত্র বাতিল করলে নির্বাচন কমিশনে এবং নির্বাচনের পর ফলাফল চ্যালেঞ্জ করে নির্বাচন ট্রাইব্যুনালে মামলা করা যায়।',
    key_provisions: [
      'Article 12: Qualification and disqualification for candidature (loan defaulter, tax defaulter rules).',
      'Article 14(5): Appeal against Returning Officer rejection of nomination paper before Election Commission.',
      'Article 49: Election Petitions challenging validity of election results before Election Tribunal.',
      'Article 73-84: Corrupt and illegal practices including bribery, intimidation, and ballot tampering.'
    ],
    penalties: 'Corrupt practices carry up to 7 years rigorous imprisonment and immediate disqualification from contesting elections for 5 years.',
    penalties_bn: 'ভোট কারচুপি ও আচরণবিধি লঙ্ঘনে সর্বোচ্চ ৭ বছর কারাদণ্ড এবং ৫ বছরের জন্য নির্বাচনে অযোগ্য ঘোষণা করা হয়।',
    procedure_steps: [
      { step: 1, title: 'Nomination Appeal to EC', desc: 'File appeal to Election Commission within statutory 3 to 5 days of rejection by Returning Officer.' },
      { step: 2, title: 'Writ in High Court', desc: 'If EC unjustly rejects candidate, file urgent Article 102 Writ in High Court.' },
      { step: 3, title: 'Election Petition', desc: 'Challenge gazetted election result before Election Tribunal within 45 days of gazette.' }
    ],
    required_documents: ['Nomination paper & affidavit with CIB report', 'Returning Officer rejection order', 'Gazette notification of election result'],
    immediate_actions: ['Keep certified copies of nomination papers and bank clearance certificates.', 'File Election Petition within strictly enforced 45-day window.'],
    specialist_match: 'Election Law & Political Rights',
    keywords: ['election', 'rpo', 'nomination', 'vote', 'election commission', 'ballot', 'campaign', 'নির্বাচন', 'মনোনয়নপত্র', 'আরপিও', 'ভোট', 'নির্বাচন কমিশন']
  },

  // 24. Traffic & Transport
  {
    id: 'law-road-transport-2018',
    seq: 24,
    title: 'Road Transport Act, 2018: Reckless Driving, Road Accidents, Driving Licenses & BRTA',
    bangla_title: 'সড়ক পরিবহন আইন ২০১৮: বেপরোয়া গাড়ি চালানো, সড়ক দুর্ঘটনা ও বিআরটিএ বিধিমালা',
    category: 'traffic-transport',
    category_label: 'Traffic & Transport',
    category_bangla: 'সড়ক পরিবহন ও ট্রাফিক',
    act_no_year: 'Act No. XLVII of 2018',
    tag: 'Vehicular Safety, Driving Offenses & Accident Claims',
    status: 'active',
    acts: [
      'Road Transport Act, 2018 (Act XLVII of 2018)',
      'Motor Vehicles Ordinance, 1983 (repealed provisions)'
    ],
    subcategories: [
      'Traffic violations',
      'Road accidents',
      'Licensing disputes',
      'Transport fitness',
      'Vehicle compensation'
    ],
    bangla_subcategories: [
      'ট্রাফিক আইন লঙ্ঘন ও জরিমানা',
      'সড়ক দুর্ঘটনা ও ক্ষতিপূরণ দাবি',
      'ড্রাইভিং লাইসেন্স ও ফিটনেস বিরোধ',
      'যানবাহনের রেজিস্ট্রেশন জটিলতা',
      'মোটর দুর্ঘটনা ক্ষতিপূরণ ট্রাইব্যুনাল'
    ],
    simple_summary: 'Comprehensive road safety law enacted following nationwide student safety movements. Imposes stringent punishments for driving without license, speeding, overloading, and reckless driving. Section 105 prescribes severe sentences for fatal road accidents. A dedicated Financial Assistance Fund provides compensation to road crash victims and their families.',
    simple_summary_bn: 'সড়ক নিরাপত্তা ও দুর্ঘটনা নিয়ন্ত্রণের মূল আইন। লাইসেন্সবিহীন গাড়ি চালানো, ফিটনেসবিহীন গাড়ি এবং বেপরোয়া গতিতে গাড়ি চালিয়ে দুর্ঘটনা ঘটানোর বিরুদ্ধে কঠোর শাস্তি নির্ধারিত। দুর্ঘটনায় নিহত বা পঙ্গু হওয়া ব্যক্তির পরিবার সরকারি সহায়তা তহবিল ও আদালতের মাধ্যমে ক্ষতিপূরণ দাবি করতে পারেন।',
    key_provisions: [
      'Section 66: Driving without valid driving license — imprisonment up to 6 months or 25,000 BDT fine.',
      'Section 72: Driving unfit or uncertified vehicle — imprisonment up to 6 months or 25,000 BDT fine.',
      'Section 98: Reckless and dangerous driving causing grievous hurt — imprisonment up to 3 years and heavy fine.',
      'Section 105: Causing death by reckless or negligent driving — triable under Penal Code 302/304B with up to 5 years or capital punishment if premeditated.'
    ],
    penalties: 'Up to 5 years imprisonment for fatal reckless driving; up to 6 months imprisonment and 25,000 BDT fine for driving without license or fitness certificate.',
    penalties_bn: 'বেপরোয়া গাড়ি চালিয়ে মৃত্যু ঘটালে সর্বোচ্চ ৫ বছর কারাদণ্ড এবং লাইসেন্স না থাকলে ২৫,০০০ টাকা জরিমানা বা ৬ মাসের জেল।',
    procedure_steps: [
      { step: 1, title: 'Lodge Thana Accident FIR', desc: 'Police file FIR under Section 98/105 of Road Transport Act 2018.' },
      { step: 2, title: 'Motor Accident Claim', desc: 'File application before Motor Accident Claims Tribunal for financial compensation.' },
      { step: 3, title: 'BRTA Trustee Board Claim', desc: 'Apply to Road Transport Financial Assistance Fund under Section 53 for immediate ex-gratia grant.' }
    ],
    required_documents: ['Police Accident Report and Seizure list of vehicle', 'Medical death certificate or disability certificate', 'BRTA vehicle registration details'],
    immediate_actions: ['Ensure police seize vehicle and note registration plate number.', 'Apply to BRTA Financial Assistance Fund within 30 days.'],
    specialist_match: 'Motor Accident & Traffic Law',
    keywords: ['traffic', 'transport', 'road accident', 'driving license', 'brta', 'hit and run', 'road safety', 'সড়ক দুর্ঘটনা', 'ট্রাফিক আইন', 'ড্রাইভিং লাইসেন্স', 'বিআরটিএ', 'বেপরোয়া গাড়ি']
  },

  // 25. Agriculture
  {
    id: 'law-land-reforms-2023',
    seq: 25,
    title: 'Land Reforms Act, 2023: Agricultural Land Ceilings, Tenant Rights & Crop Protection',
    bangla_title: 'ভূমি সংস্কার আইন ২০২৩: কৃষি জমির সর্বোচ্চ সীমা, বর্গাচাষীর অধিকার ও ফসল সুরক্ষা',
    category: 'agriculture',
    category_label: 'Agriculture',
    category_bangla: 'কৃষি ও বর্গাচাষী অধিকার',
    act_no_year: 'Act No. XXXVII of 2023',
    tag: 'Agrarian Reforms, Sharecropping & Rural Land',
    status: 'active',
    acts: [
      'Land Reforms Act, 2023 (Act XXXVII of 2023)',
      'Agricultural Pesticides Ordinance, 1971',
      'The Seeds Act, 2018'
    ],
    subcategories: [
      'Agricultural land',
      'Farmers\' rights',
      'Crop disputes',
      'Agricultural tenancy'
    ],
    bangla_subcategories: [
      'কৃষি জমি সুরক্ষা ও হস্তান্তর',
      'কৃষকের ন্যায্য মূল্য ও অধিকার',
      'ফসল বিনষ্ট ও ক্ষতিপূরণ বিরোধ',
      'বর্গাচাষ ও কৃষি ইজারা চুক্তি'
    ],
    simple_summary: 'Passed in 2023 to preserve food security and protect smallholder farmers. Retains strict 60-bigha ceiling on agricultural landholding per family, prohibiting excess acquisition. Provides strong statutory tenancy protection to Bargadars (sharecroppers), requiring 5-year minimum agreements and barring arbitrary eviction from cultivable land.',
    simple_summary_bn: '২০২৩ সালে পাস হওয়া ভূমি সংস্কার আইন কৃষি জমি সুরক্ষা ও কৃষকের অধিকার নিশ্চিত করে। পরিবার প্রতি সর্বোচ্চ ৬০ বিঘা কৃষি জমির মালিকানার ঊর্ধ্বসীমা বহাল রাখা হয়েছে। বর্গাচাষীর লিখিত চুক্তি ন্যূনতম ৫ বছরের জন্য বাধ্যতামূলক এবং জমির মালিক ইচ্ছে করলেই বর্গাচাষীকে ফসল তোলার আগে উচ্ছেদ করতে পারেন না।',
    key_provisions: [
      'Section 4: Maximum agricultural landholding ceiling of 60 standard bighas per family.',
      'Section 9: Bargadar sharecropping agreement valid for minimum 5 years; automatic renewal if terms honoured.',
      'Section 12: Produce distribution ratio: 1/3rd to landowner, 1/3rd to cultivator, 1/3rd for seeds/fertilizer input costs.',
      'Section 15: Ban on converting fertile agricultural land to commercial brick kilns or housing without DC permission.'
    ],
    penalties: 'Violations of land ceiling or illegal eviction of Bargadar attracts fine up to 1 Lakh BDT and forfeiture of excess land to government Khas land pool.',
    penalties_bn: 'বর্গাচাষীকে বেআইনি উচ্ছেদ করলে ১ লাখ টাকা জরিমানা এবং অতিরিক্ত জমি সরকারের খাস খতিয়ানে বাজেয়াপ্ত হতে পারে।',
    procedure_steps: [
      { step: 1, title: 'Register Barga Contract', desc: 'Execute written Barga agreement registered before Union Land Assistant Officer (Tahsil).' },
      { step: 2, title: 'Dispute Hearing before AC Land', desc: 'If landlord breaches contract or attempts illegal eviction, file petition before Assistant Commissioner (Land).' },
      { step: 3, title: 'Appeal to ADC (Revenue)', desc: 'Appeal against AC Land order before Additional Deputy Commissioner (Revenue).' }
    ],
    required_documents: ['Barga sharecropping contract', 'Khatian showing agricultural land classification', 'Receipt of crop distribution'],
    immediate_actions: ['Keep written crop distribution receipts signed by landlord.', 'Report illegal topsoil cutting or kiln construction to AC Land.'],
    specialist_match: 'Agrarian & Land Law',
    keywords: ['agriculture', 'farmers rights', 'crop disputes', 'bargadar', 'sharecropping', 'agricultural land', 'কৃষি জমি', 'বর্গাচাষী', 'কৃষক', 'ভূমি সংস্কার', 'ফসল']
  },

  // 26. International
  {
    id: 'law-international-extradition',
    seq: 26,
    title: 'Extradition Act, 1974 & Cross-Border Treaties: Mutual Legal Assistance & Interpol Red Notices',
    bangla_title: 'প্রত্যর্পণ আইন ১৯৭৪ ও আন্তর্জাতিক দ্বিপাক্ষিক চুক্তি: অপরাধী প্রত্যর্পণ ও ইন্টারপোল রেড নোটিশ',
    category: 'international',
    category_label: 'International',
    category_bangla: 'আন্তর্জাতিক আইন ও চুক্তি',
    act_no_year: 'Act No. LVIII of 1974',
    tag: 'Extradition, Bilateral Treaties & Transnational Crime',
    status: 'active',
    acts: [
      'The Extradition Act, 1974 (Act LVIII of 1974)',
      'Mutual Legal Assistance in Criminal Matters Act, 2012',
      'The Territorial Waters and Maritime Zones Act, 1974'
    ],
    subcategories: [
      'International agreements',
      'Extradition',
      'Cross-border disputes',
      'International human rights'
    ],
    bangla_subcategories: [
      'আন্তর্জাতিক দ্বিপাক্ষিক চুক্তি',
      'প্রত্যর্পণ (এক্সট্রাডিশন)',
      'সীমান্ত বাণিজ্য ও বিরোধ',
      'আন্তর্জাতিক মানবাধিকার কনভেনশন'
    ],
    simple_summary: 'Regulates the extradition of fugitive criminals between Bangladesh and foreign states with bilateral extradition treaties (e.g. India, UAE). Outlines statutory extradition inquiries conducted by Senior Special Magistrates and the issuance of Interpol Red Corner Notices through the National Central Bureau (NCB) in Dhaka.',
    simple_summary_bn: 'বাংলাদেশ ও অন্যান্য দেশের মধ্যে পলাতক অপরাধীদের প্রত্যর্পণ (Extradition) সংক্রান্ত আইন। ভারত, সংযুক্ত আরব আমিরাতসহ বিভিন্ন দেশের সাথে দ্বিপাক্ষিক চুক্তির ভিত্তিতে ইন্টারপোল রেড নোটিশ জারি এবং আদালতের মাধ্যমে অপরাধীকে নিজ দেশে ফেরত পাঠানোর প্রক্রিয়া নিয়ন্ত্রণ করে।',
    key_provisions: [
      'Section 5: Extradition offences — offences punishable with imprisonment for minimum 1 year in both states.',
      'Section 7: Order for magisterial inquiry upon receiving diplomatic requisition from foreign government.',
      'Section 10: Prohibition of extradition for political offences or offences barred by international human rights.',
      'Mutual Legal Assistance Act: Sharing banking evidence and asset freeze orders across international borders.'
    ],
    penalties: 'Fugitive is detained in judicial custody and handed over to foreign authorities upon High Court clearance and executive approval by Ministry of Home Affairs.',
    penalties_bn: 'আদালতের প্রত্যর্পণ শুনানির পর সরকারের অনুমোদনক্রমে আসামিকে বিদেশি আইন প্রয়োগকারী সংস্থার হাতে হস্তান্তর করা হয়।',
    procedure_steps: [
      { step: 1, title: 'Diplomatic Requisition', desc: 'Foreign state submits formal requisition through Ministry of Foreign Affairs.' },
      { step: 2, title: 'Magisterial Inquiry', desc: 'Chief Metropolitan Magistrate conducts judicial hearing to confirm prima facie case.' },
      { step: 3, title: 'Extradition Warrant & Surrender', desc: 'Home Ministry issues surrender warrant for handover to escort officers.' }
    ],
    required_documents: ['Certified foreign arrest warrant & judgment', 'Interpol Red Notice memo', 'Authenticated fingerprints and identification proof'],
    immediate_actions: ['Engage international criminal defense counsel immediately if subject to Red Notice.', 'Verify dual criminality requirement under Act LVIII of 1974.'],
    specialist_match: 'International Criminal & Extradition Law',
    keywords: ['international', 'extradition', 'interpol', 'cross border', 'red notice', 'treaty', 'প্রত্যর্পণ', 'আন্তর্জাতিক আইন', 'ইন্টারপোল', 'রেড নোটিশ', 'দ্বিপাক্ষিক চুক্তি']
  },

  // 27. Anti-Corruption
  {
    id: 'law-anti-corruption-act-2004',
    seq: 27,
    title: 'Anti-Corruption Commission Act, 2004 & Money Laundering Prevention Act: Bribery & Asset Freeze',
    bangla_title: 'দুর্নীতি দমন কমিশন আইন ২০০৪ ও মানিলন্ডারিং প্রতিরোধ আইন: ঘুষ, অর্থপাচার ও সম্পদ জব্দ',
    category: 'anti-corruption',
    category_label: 'Anti-Corruption',
    category_bangla: 'দুর্নীতি দমন ও অর্থপাচার',
    act_no_year: 'Act No. XXIII of 2004 & Act No. V of 2012',
    tag: 'ACC Inquiries, Bribery, Illicit Wealth & Money Laundering',
    status: 'active',
    acts: [
      'Anti-Corruption Commission Act, 2004 (Act XXIII of 2004)',
      'Money Laundering Prevention Act, 2012 (Act No. V of 2012)',
      'The Prevention of Corruption Act, 1947'
    ],
    subcategories: [
      'Bribery',
      'Corruption',
      'Money laundering',
      'Illegal wealth',
      'Financial misconduct'
    ],
    bangla_subcategories: [
      'ঘুষ গ্রহণ ও লেনদেন',
      'দুর্নীতি ও ক্ষমতার অপব্যবহার',
      'মানিলন্ডারিং (অর্থ পাচার)',
      'জ্ঞাত আয়বহির্ভূত সম্পদ অর্জন',
      'আর্থিক কেলেঙ্কারি ও দুর্নীতি'
    ],
    simple_summary: 'Empowers the independent Anti-Corruption Commission (ACC/দুদক) to investigate bribery, abuse of public office, and acquisition of wealth disproportionate to known sources of income. Section 27(1) penalizes possessing illegal wealth with up to 10 years imprisonment and mandatory confiscation of all illicit properties. The Money Laundering Act penalizes transferring illicit capital abroad.',
    simple_summary_bn: 'দুর্নীতি দমন কমিশন (দুদক) এর অনুসন্ধান, তদন্ত ও বিচার প্রক্রিয়া নিয়ন্ত্রণকারী আইন। সরকারি কর্মকর্তা বা জনপ্রতিনিধির ঘুষ গ্রহণ, ক্ষমতার অপব্যবহার, এবং জ্ঞাত আয়ের সাথে অসঙ্গতিপূর্ণ অবৈধ সম্পদ অর্জনের বিচার বিশেষ জজ আদালতে হয়। দোষী প্রমাণিত হলে সম্পূর্ণ অবৈধ সম্পদ রাষ্ট্রের অনুকূলে বাজেয়াপ্ত হয়।',
    key_provisions: [
      'Section 26 ACC Act: Power to issue notice requiring submission of detailed wealth statement.',
      'Section 27(1) ACC Act: Possession of property disproportionate to known sources of income — imprisonment up to 10 years and property confiscation.',
      'Money Laundering Act Sec 4: Laundering proceeds of crime abroad — rigorous imprisonment up to 12 years and fine up to twice value of laundered sum.',
      'Section 14 Money Laundering Act: Court power to order immediate freezing and attachment of bank accounts.'
    ],
    penalties: 'Up to 10 years imprisonment for disproportionate wealth; up to 12 years imprisonment for money laundering; complete forfeiture of bank balances, plots, and apartments to the State.',
    penalties_bn: 'জ্ঞাত আয়বহির্ভূত সম্পদ অর্জনের জন্য ১০ বছর এবং অর্থপাচারে ১২ বছর পর্যন্ত সশ্রম কারাদণ্ড ও সম্পূর্ণ সম্পত্তি বাজেয়াপ্ত।',
    procedure_steps: [
      { step: 1, title: 'ACC Notice of Asset Declaration', desc: 'Submit formal wealth statement under Section 26 within 21 days with tax returns.' },
      { step: 2, title: 'ACC Inquiry & FIR', desc: 'ACC inquiry officer conducts verification; files regular FIR if disproportionate wealth found.' },
      { step: 3, title: 'Special Judge Trial', desc: 'Case tried before Special Judge Court with no provision for discharge without trial.' }
    ],
    required_documents: ['All lifetime Income Tax Returns (IT-10B)', 'Bank statements and source of income documents', 'Land and flat purchase deeds with bank trail'],
    immediate_actions: ['Submit Section 26 wealth statement accurately within 21 days.', 'File Anticipatory Bail petition before High Court if FIR is lodged.'],
    specialist_match: 'Anti-Corruption & White Collar Crime',
    keywords: ['anti corruption', 'acc', 'bribery', 'money laundering', 'illegal wealth', 'dudok', 'hundi', 'দুর্নীতি দমন', 'দুদক', 'ঘুষ', 'মানিলন্ডারিং', 'অবৈধ সম্পদ', 'অর্থ পাচার']
  },

  // 28. Drug & Narcotics
  {
    id: 'law-narcotics-control-2018',
    seq: 28,
    title: 'Narcotics Control Act, 2018: Yaba, Heroin, Ice Trafficking & Non-Bailable Offenses',
    bangla_title: 'মাদকদ্রব্য নিয়ন্ত্রণ আইন ২০১৮: ইয়াবা, হেরোইন, আইস পাচার ও বিশেষ ট্রাইব্যুনাল বিচার',
    category: 'drug-narcotics',
    category_label: 'Drug & Narcotics',
    category_bangla: 'মাদকদ্রব্য নিয়ন্ত্রণ',
    act_no_year: 'Act No. LXIII of 2018 (Amended 2020)',
    tag: 'Narcotics, Controlled Substances & DNC Operations',
    status: 'active',
    acts: [
      'Narcotics Control Act, 2018 (Act LXIII of 2018)',
      'Narcotics Control (Amendment) Act, 2020'
    ],
    subcategories: [
      'Drug possession',
      'Trafficking',
      'Illegal distribution',
      'Controlled substances'
    ],
    bangla_subcategories: [
      'মাদক সংরক্ষণ ও বহন',
      'মাদক চোরাচালান ও পাচার',
      'অবৈধ সরবরাহ ও বাণিজ্য',
      'নিষিদ্ধ রাসায়নিক দ্রব্য'
    ],
    simple_summary: 'Drastic legislation enacted to combat the influx of Yaba (Methamphetamine), Ice (Crystal Meth), Heroin, Phensedyl, and synthetic opioids. Possession of commercial quantities of Schedule Ka drugs (e.g. over 200 grams of Heroin or 400 Yaba pills) carries mandatory death penalty or life imprisonment. Strict bail restrictions apply under Section 63.',
    simple_summary_bn: 'ইয়াবা, হেরোইন, ক্রিস্টাল মেথ (আইস), ফেনসিডিল ও অবৈধ মাদক ব্যবসার বিরুদ্ধে কঠোরতম আইন। বাণিজ্যিক পরিমাণ মাদক বহনের জন্য মৃত্যুদণ্ড বা যাবজ্জীবন সশ্রম কারাদণ্ডের বিধান রয়েছে। ৬৩ ধারার কঠোর শর্তাবলির কারণে মাদক মামলায় ম্যাজিস্ট্রেট কোর্ট থেকে জামিন পাওয়া প্রায় অসম্ভব।',
    key_provisions: [
      'Table of Section 36(1): Specific quantity thresholds dictating punishment tiers from 1 year to death penalty.',
      'Section 36(1) Clause 10: Possession of Yaba over 400 pieces — death penalty or life imprisonment.',
      'Section 63: Strict statutory restriction on granting bail unless court finds reasonable grounds of innocence.',
      'Section 44: Establishment of dedicated Narcotics Control Tribunals.'
    ],
    penalties: 'Possession of small quantities carries 1 to 5 years imprisonment; commercial quantities carry mandatory death sentence or life imprisonment.',
    penalties_bn: 'স্বল্প পরিমাণ মাদকের জন্য ১ থেকে ৫ বছর কারাদণ্ড; বাণিজ্যিক পরিমাণে ইয়াবা বা হেরোইন বহন করলে মৃত্যুদণ্ড বা যাবজ্জীবন কারাদণ্ড।',
    procedure_steps: [
      { step: 1, title: 'Seizure List at Spot', desc: 'Law enforcement prepares search and seizure list under Section 103 CrPC.' },
      { step: 2, title: 'Chemical Examination Report', desc: 'Seized sample sent to Department of Narcotics Control (DNC) Central Chemical Lab.' },
      { step: 3, title: 'Bail Motion in Sessions/High Court', desc: 'Move bail application before Sessions Judge or High Court under Section 498 CrPC.' }
    ],
    required_documents: ['Police Seizure list (Jopto Talika)', 'FIR and Forwarding Memo', 'DNC Chemical Examination Test Report'],
    immediate_actions: ['Scrutinize seizure list for lack of independent witnesses under Section 103 CrPC.', 'Move High Court Division for regular bail under Section 498.'],
    specialist_match: 'Narcotics Defense & Criminal Law',
    keywords: ['drug', 'narcotics', 'yaba', 'heroin', 'ice', 'phensedyl', 'trafficking', 'possession', 'dnc', 'মাদক', 'ইয়াবা', 'হেরোইন', 'আইস', 'ফেনসিডিল', 'মাদকদ্রব্য নিয়ন্ত্রণ']
  },

  // 29. Public Safety
  {
    id: 'law-anti-terrorism-2009',
    seq: 29,
    title: 'Anti-Terrorism Act, 2009 & Arms Act: Public Safety, Explosives, Sabotage & Special Tribunals',
    bangla_title: 'সন্ত্রাস বিরোধী আইন ২০০৯ ও অস্ত্র আইন: জননিরাপত্তা, বিস্ফোরক দ্রব্য ও বিশেষ ট্রাইব্যুনাল',
    category: 'public-safety',
    category_label: 'Public Safety',
    category_bangla: 'জননিরাপত্তা ও সন্ত্রাস দমন',
    act_no_year: 'Act No. XVI of 2009 (Amended 2013) & Act XI of 1878',
    tag: 'Anti-Terrorism, Explosives & Public Order',
    status: 'active',
    acts: [
      'Anti-Terrorism Act, 2009 (Act XVI of 2009)',
      'The Arms Act, 1878 (Act XI of 1878)',
      'The Explosive Substances Act, 1908'
    ],
    subcategories: [
      'Terrorism',
      'Public disorder',
      'Public safety offences',
      'Explosives'
    ],
    bangla_subcategories: [
      'সন্ত্রাসী কর্মকাণ্ড ও নাশকতা',
      'জনশৃঙ্খলা ভঙ্গ ও দাঙ্গা',
      'আইনশৃঙ্খলা বিঘ্নকারী অপরাধ',
      'বিস্ফোরক দ্রব্য ও আগ্নেয়াস্ত্র'
    ],
    simple_summary: 'Addresses violent extremism, sabotage of public utilities, terrorism financing, and unlawful possession of firearms and explosives. Triable exclusively before Anti-Terrorism Special Tribunals. Section 7 prescribes the death penalty for terrorist activities causing fatality, while Section 8-13 penalize membership and financing of banned outfits.',
    simple_summary_bn: 'সন্ত্রাসবাদ, নাশকতা, জননিরাপত্তা বিঘ্নকারী কাজ, অস্ত্র ও বিস্ফোরক রাখার বিরুদ্ধে কঠোর আইন। বিশেষ সন্ত্রাস বিরোধী ট্রাইব্যুনালের মাধ্যমে বিচার পরিচালিত হয়। সন্ত্রাসী হামলায় কারও মৃত্যু হলে সর্বোচ্চ শাস্তি মৃত্যুদণ্ড এবং সন্ত্রাসী সংগঠনের অর্থায়ন ও সদস্য হওয়ার দায়ে দীর্ঘমেয়াদী কারাদণ্ড হয়।',
    key_provisions: [
      'Section 6: Definition of terrorist acts including endangerment of sovereignty, explosion, and extortion of public.',
      'Section 7: Punishment for terrorist act causing death — death penalty or life imprisonment and fine.',
      'Section 16: Freezing of assets and bank accounts of designated terrorist entities and banned outfits.',
      'Arms Act Section 19A: Possession of unlicensed firearms — rigorous imprisonment for life or minimum 10 years.'
    ],
    penalties: 'Mandatory death penalty or life imprisonment for fatal terrorist attacks; minimum 10 years to life imprisonment for unlicensed firearms; forfeiture of all related assets.',
    penalties_bn: 'সন্ত্রাসী হামলায় মৃত্যুর জন্য মৃত্যুদণ্ড; অবৈধ অস্ত্র বহনের জন্য ১০ বছর থেকে যাবজ্জীবন কারাদণ্ড এবং সংশ্লিষ্ট সম্পত্তি রাষ্ট্রের অনুকূলে বাজেয়াপ্ত।',
    procedure_steps: [
      { step: 1, title: 'Thana FIR & Special Squad Investigation', desc: 'Case lodged at Thana and investigated by CTTC or specialized anti-terror squad.' },
      { step: 2, title: 'Ministry Prosecution Sanction', desc: 'Statutory prosecution sanction obtained from Ministry of Home Affairs.' },
      { step: 3, title: 'Anti-Terrorism Special Tribunal', desc: 'Trial conducted before Anti-Terrorism Special Tribunal with strict bail guards.' }
    ],
    required_documents: ['FIR and Bomb disposal / Ballistics expert report', 'Ministry of Home Affairs prosecution sanction memo', 'Seizure list of arms or explosives'],
    immediate_actions: ['Verify whether government prosecution sanction has been lawfully obtained.', 'File criminal revision if detention exceeds statutory inquiry limits.'],
    specialist_match: 'Public Safety & Special Tribunal Defense',
    keywords: ['public safety', 'anti terrorism', 'arms act', 'explosives', 'sabotage', 'terrorist', 'firearms', 'সন্ত্রাস বিরোধী', 'অস্ত্র আইন', 'বিস্ফোরক', 'নাশকতা', 'জননিরাপত্তা']
  },

  // 30. Court & Procedure
  {
    id: 'law-court-procedure-crpc',
    seq: 30,
    title: 'Code of Criminal Procedure (CrPC), 1898 & Evidence Act: Arrest, Bail, FIR & Trial Rules',
    bangla_title: 'ফৌজদারি কার্যবিধি ১৮৯৮ ও সাক্ষ্য আইন: গ্রেপ্তার, আগাম ও নিয়মিত জামিন, এজাহার ও সাক্ষ্য',
    category: 'court-procedure',
    category_label: 'Court & Procedure',
    category_bangla: 'আদালত ও বিচার প্রক্রিয়া',
    act_no_year: 'Act V of 1898 & Act I of 1872 (Amended 2022)',
    tag: 'Procedural Criminal Law, Evidence & Court Practice',
    status: 'active',
    acts: [
      'The Code of Criminal Procedure, 1898 (Act V of 1898)',
      'The Evidence Act, 1872 (Amended 2022 for Digital Evidence)',
      'Civil Court Rules and Orders'
    ],
    subcategories: [
      'Arrest',
      'Bail',
      'FIR',
      'Investigation',
      'Evidence',
      'Trial',
      'Appeal',
      'Execution'
    ],
    bangla_subcategories: [
      'গ্রেপ্তার ও আইনি অধিকার',
      'নিয়মিত ও আগাম জামিন',
      'এজাহার ও অভিযোগপত্র',
      'পুলিশ ও সিআইডি তদন্ত',
      'সাক্ষ্য ও জবানবন্দি (ধারা ১৬৪)',
      'বিচার প্রক্রিয়া ও চার্জ গঠন',
      'আপিল ও রিভিশন',
      'রায় ও ডিক্রি জারি'
    ],
    simple_summary: 'The operational machinery of the Bangladesh criminal justice system. Governs arrest by police (Sec 54), filing of FIR (Sec 154), police remand (Sec 167), Magistrate confessions (Sec 164), framing of charges, trial procedure, regular bail (Sec 496/497), anticipatory bail before the High Court Division (Sec 498), and admissibility of digital records under the 2022 Evidence Act.',
    simple_summary_bn: 'বাংলাদেশের ফৌজদারি বিচার ব্যবস্থার চালিকাশক্তি। ওয়ারেন্ট ছাড়া গ্রেপ্তার (৫৪ ধারা), থানায় এজাহার (১৫৪ ধারা), পুলিশ রিমান্ড (১৬৭ ধারা), ম্যাজিস্ট্রেটের কাছে ১৬৪ ধারার স্বীকারোক্তিমূলক জবানবন্দি, নিয়মিত ও হাইকোর্ট থেকে আগাম জামিন (৪৯৮ ধারা) এবং ডিজিটাল সাক্ষ্যের গ্রহণযোগ্যতা নিয়ন্ত্রণ করে।',
    key_provisions: [
      'Section 154 CrPC: Mandatory duty of Officer-in-Charge of Police Station to register FIR for cognizable offence.',
      'Section 167 CrPC: Remand guidelines and maximum 15 days police detention under strict judicial supervision.',
      'Section 497 CrPC: Discretionary bail in non-bailable offences for minors, women, sick, or infirm persons.',
      'Section 498 CrPC: Power of High Court Division and Sessions Court to grant anticipatory and regular bail.',
      'Evidence Act 2022 Amendment: Admissibility of digital records, emails, CCTV, and mobile forensic extractions.'
    ],
    penalties: 'Abuse of police powers without warrant incurs High Court contempt and criminal liability under Blast landmark guidelines (55 DLR 363); perjury under Section 193 Penal Code carries up to 7 years imprisonment.',
    penalties_bn: 'গ্রেপ্তার নীতি লঙ্ঘনকারী পুলিশ কর্মকর্তার বিরুদ্ধে আদালত অবমাননা ও বিচারিক তদন্ত; মিথ্যা সাক্ষ্য দিলে ৭ বছর পর্যন্ত কারাদণ্ড।',
    procedure_steps: [
      { step: 1, title: 'Anticipatory Bail Application', desc: 'File petition under Section 498 before High Court Division prior to arrest.' },
      { step: 2, title: 'Surrender in Lower Court', desc: 'Surrender before Cognizance Magistrate Court with local bailors and bail bond.' },
      { step: 3, title: 'Trial & 561A Quashment', desc: 'If false or vexatious case, file Criminal Miscellaneous petition under Section 561A to quash proceedings.' }
    ],
    required_documents: ['Certified FIR and Seizure List copy', 'Certified Forwarding memo and remand order', 'Certified order-sheet copies from Magistrate Court'],
    immediate_actions: ['File Anticipatory Bail petition before High Court if false police case is registered.', 'Procure certified copies of all Magistrate court orders.'],
    specialist_match: 'Appellate & Procedural Criminal Defense',
    keywords: ['court', 'procedure', 'crpc', 'arrest', 'bail', 'anticipatory bail', 'fir', 'evidence', 'remand', 'section 498', 'section 54', 'জামিন', 'আগাম জামিন', 'গ্রেপ্তার', 'এজাহার', 'রিমান্ড', 'সাক্ষ্য']
  }
];

// Replace or seed laws in database
console.log(`Current laws in database: ${db.laws ? db.laws.length : 0}`);
db.laws = complete30Laws;

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
console.log(`✅ Successfully saved ${complete30Laws.length} comprehensive laws for ALL 30 Legal Domains to ${dbPath}!`);
