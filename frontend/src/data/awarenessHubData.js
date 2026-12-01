/**
 * Comprehensive Bangladesh Legal Awareness & Educational Hub Dataset
 * Verified against Laws of Bangladesh (bdlaws.minlaw.gov.bd) & Bangladesh Code.
 * Contains:
 *  - 10 Legal Categories (English + Bangla)
 *  - 28 Bilingual Legal Dictionary Terms with simple meanings, explanations, real-life examples, documents & official refs
 *  - 10 Citizen Rights & Educational Articles with practical Bangladesh examples & statutory citations
 *  - 10 Step-by-Step Practical Legal Guides with procedures, required documents, timelines & official sources
 */

export const AWARENESS_CATEGORIES = [
  { id: 'Criminal Law', bn: 'ফৌজদারি আইন', specialty: 'Criminal Law', icon: 'ShieldAlert' },
  { id: 'Civil Law', bn: 'দেওয়ানি আইন', specialty: 'Civil Law', icon: 'Scale' },
  { id: 'Family Law', bn: 'পারিবারিক আইন', specialty: 'Family & Divorce', icon: 'HeartHandshake' },
  { id: 'Land & Property', bn: 'ভূমি ও সম্পত্তি', specialty: 'Land & Property', icon: 'Home' },
  { id: 'Constitutional Law', bn: 'সাংবিধানিক আইন', specialty: 'Constitutional Law', icon: 'Landmark' },
  { id: 'Cybercrime', bn: 'সাইবার অপরাধ', specialty: 'Cybercrime', icon: 'Laptop' },
  { id: 'Labour Law', bn: 'শ্রম আইন', specialty: 'Labour & Workplace', icon: 'Briefcase' },
  { id: 'Consumer Rights', bn: 'ভোক্তা অধিকার', specialty: 'Civil Law', icon: 'ShoppingBag' },
  { id: 'Human Rights', bn: 'মানবাধিকার', specialty: 'Fundamental Rights', icon: 'Users' },
  { id: "Women's Rights", bn: 'নারী ও শিশু অধিকার', specialty: 'Domestic Violence', icon: 'ShieldCheck' }
];

export const AWARENESS_DICTIONARY = [
  {
    id: 'term-fir',
    term: 'FIR (First Information Report)',
    bangla: 'এজাহার / প্রথম তথ্য বিবরণী',
    category: 'Criminal Law',
    citation: 'Section 154, Code of Criminal Procedure (CrPC), 1898',
    definition: 'The first formal written report recorded by the Officer-in-Charge (OC) of a police station when a cognizable (serious) crime occurs, officially starting a criminal investigation.',
    definitionBn: 'কোনো আমলযোগ্য (গুরুতর) অপরাধ সংঘটিত হলে থানায় ভারপ্রাপ্ত কর্মকর্তার (ওসি) কাছে দেওয়া প্রথম লিখিত অভিযোগ, যা আনুষ্ঠানিকভাবে পুলিশি তদন্ত শুরু করে।',
    simpleExplanation: 'An FIR is the starting point of a criminal case for serious offenses such as theft, robbery, assault, murder, fraud, or kidnapping. Once recorded, police have legal authority to investigate and arrest suspects without waiting for a Magistrate warrant. Every citizen has the right to receive a free stamped copy of the FIR.',
    simpleExplanationBn: 'চুরি, ডাকাতি, হামলা, হত্যা, প্রতারণা বা অপহরণের মতো গুরুতর অপরাধের ক্ষেত্রে এজাহার হলো মামলার প্রথম ধাপ। এজাহার নথিভুক্ত হলে পুলিশ ম্যাজিস্ট্রেটের ওয়ারেন্ট ছাড়াই তদন্ত ও আসামি গ্রেপ্তার করতে পারে। অভিযোগকারীর বিনামূল্যে এজাহারের কপি পাওয়ার আইনগত অধিকার রয়েছে।',
    example: 'Rahim’s motorcycle is stolen from outside his office in Mirpur, Dhaka. He goes to Mirpur Model Police Station, submits a written complaint with engine/chassis numbers and CCTV footage. The Duty Officer records an FIR under Section 379 of the Penal Code and hands him a case number copy.',
    exampleBn: 'মিরপুরে অফিসের সামনে থেকে রহিমের মোটরসাইকেল চুরি হয়। তিনি মিরপুর মডেল থানায় ইঞ্জিন ও চেসিস নম্বর এবং সিসিটিভি ফুটেজসহ লিখিত অভিযোগ দেন। পুলিশ দণ্ডবিধির ৩৭৯ ধারায় এজাহার নথিভুক্ত করে তাঁকে মামলার নম্বরসহ একটি কপি দেয়।',
    procedure: [
      'Write down the exact date, time, place, names/descriptions of accused, and what happened.',
      'Submit the written complaint to the Officer-in-Charge (OC) or Duty Officer of the local Thana.',
      'Ensure the officer reads it back to you, signs it, enters it in the FIR book, and gives you a free copy with the FIR number.'
    ],
    requiredDocuments: ['National ID (NID)', 'Written incident statement', 'Evidence (medical report, CCTV, receipts, witness names)'],
    officialReferences: [
      { title: 'Code of Criminal Procedure, 1898 — Section 154', url: 'http://bdlaws.minlaw.gov.bd/act-75.html' },
      { title: 'Bangladesh Police Citizen Portal', url: 'https://www.police.gov.bd/' }
    ],
    relatedSpecialty: 'Criminal Law',
    aiPrompt: 'Explain how to file an FIR in Bangladesh and what to do if the police station refuses to record it.'
  },
  {
    id: 'term-gd',
    term: 'GD (General Diary)',
    bangla: 'সাধারণ ডায়েরি (জিডি)',
    category: 'Criminal Law',
    citation: 'Section 44, Police Act, 1861 & PRB Regulation 377',
    definition: 'An official daily register entry at a police station used to record lost documents, preventive safety concerns, threats, or non-cognizable incidents.',
    definitionBn: 'কোনো গুরুত্বপূর্ণ কাগজপত্র হারানো, নিরাপত্তা হুমকি বা অ-আমলযোগ্য ঘটনার বিষয়ে থানায় নথিভুক্ত করা আনুষ্ঠানিক দৈনন্দিন রেকর্ড।',
    simpleExplanation: 'Unlike an FIR, a GD is not a formal criminal prosecution—it is an official legal record that protects you if something is lost (like an NID, passport, or certificate) or if someone threatens you. In Bangladesh, you can now file Lost/Found GDs online via the Bangladesh Police Online GD app.',
    simpleExplanationBn: 'জিডি কোনো ফৌজদারি মামলা নয়, বরং একটি আইনগত রেকর্ড। এনআইডি, পাসপোর্ট বা সার্টিফিকেট হারালে কিংবা কেউ হুমকি দিলে ভবিষ্যৎ নিরাপত্তার জন্য জিডি করা হয়। বর্তমানে বাংলাদেশ পুলিশের Online GD অ্যাপের মাধ্যমেও হারানো বা প্রাপ্তির জিডি করা যায়।',
    example: 'Nadia loses her National ID card and university transcript on a bus in Chattogram. She files an online GD on the Bangladesh Police portal and uses the verified GD tracking copy to apply for a duplicate NID and certificate.',
    exampleBn: 'চট্টগ্রামে বাসে নাদিয়ার এনআইডি ও বিশ্ববিদ্যালয়ের ট্রান্সক্রিপ্ট হারিয়ে যায়। তিনি বাংলাদেশ পুলিশের অনলাইন জিডি পোর্টালে জিডি করেন এবং সেই কপি দিয়ে নতুন এনআইডি ও সার্টিফিকেটের আবেদন করেন।',
    procedure: [
      'Visit your local police station or open the Bangladesh Police Online GD portal (gd.police.gov.bd).',
      'Provide details of the lost item or security threat along with your NID and mobile number.',
      'Collect the stamped GD entry number and date for official use.'
    ],
    requiredDocuments: ['National ID (NID)', 'Copy or number of lost document (if available)', 'Active mobile number'],
    officialReferences: [
      { title: 'Bangladesh Police Online GD Portal', url: 'https://gd.police.gov.bd/' },
      { title: 'The Police Act, 1861 — Section 44', url: 'http://bdlaws.minlaw.gov.bd/act-12.html' }
    ],
    relatedSpecialty: 'Criminal Law',
    aiPrompt: 'What is the difference between a GD and an FIR in Bangladesh, and how do I file an online GD?'
  },
  {
    id: 'term-bail',
    term: 'Bail & Anticipatory Bail',
    bangla: 'জামিন ও আগাম জামিন',
    category: 'Criminal Law',
    citation: 'Sections 496, 497 & 498, CrPC, 1898',
    definition: 'Temporary conditional release of an accused person from custody upon submitting a bail bond promising to appear in court on scheduled hearing dates.',
    definitionBn: 'আদালতের নির্ধারিত তারিখে হাজির হওয়ার শর্তে মুচলেকা বা বন্ডের বিনিময়ে অভিযুক্ত ব্যক্তির সাময়িক মুক্তি।',
    simpleExplanation: 'Bail is not an acquittal—it protects personal liberty while a case is pending. In bailable offences (Sec 496), bail is a legal right. In non-bailable offences (Sec 497), the court uses discretion. If you fear arrest in a false case, you can apply directly to the High Court Division for Anticipatory Bail (আগাম জামিন) under Section 498 CrPC before being arrested.',
    simpleExplanationBn: 'জামিন মানে মামলা থেকে খালাস নয়, বরং বিচার চলাকালে ব্যক্তিস্বাধীনতা রক্ষা। জামিনযোগ্য ধারায় জামিন পাওয়া অধিকার। আর মিথ্যা মামলায় গ্রেপ্তারের আশঙ্কা থাকলে গ্রেপ্তারের আগেই হাইকোর্ট বিভাগে ফৌজদারি কার্যবিধির ৪৯৮ ধারায় আগাম জামিনের আবেদন করা যায়।',
    example: 'Karim discovers he has been falsely named in a land-related criminal FIR in Gazipur. Before police arrest him, his Supreme Court advocate files a Section 498 Anticipatory Bail petition in the High Court Division, which grants him 6 weeks bail to surrender before the District Sessions Judge.',
    exampleBn: 'গাজীপুরে জমি সংক্রান্ত একটি মিথ্যা ফৌজদারি মামলায় করিমের নাম জড়ানো হয়। গ্রেপ্তার হওয়ার আগেই সুপ্রিম কোর্টের আইনজীবীর মাধ্যমে তিনি হাইকোর্টে ৪৯৮ ধারায় আগাম জামিন আবেদন করেন এবং ৬ সপ্তাহের জামিন পান।',
    procedure: [
      'Obtain a certified or readable copy of the FIR / complaint.',
      'Engage an enrolled advocate (District Court for regular bail; High Court Division for anticipatory bail).',
      'Appear before the court with a local surety (bailor) and execute the bail bond.'
    ],
    requiredDocuments: ['Certified FIR copy', 'National ID of accused and surety/bailor', 'Medical or alibi documents (if applicable)'],
    officialReferences: [
      { title: 'Code of Criminal Procedure, 1898 — Sections 496–498', url: 'http://bdlaws.minlaw.gov.bd/act-75.html' }
    ],
    relatedSpecialty: 'Anticipatory Bail',
    aiPrompt: 'Explain how Anticipatory Bail under Section 498 CrPC works in Bangladesh High Court.'
  },
  {
    id: 'term-remand',
    term: 'Police Remand',
    bangla: 'পুলিশ রিমান্ড (জিজ্ঞাসাবাদ হেফাজত)',
    category: 'Criminal Law',
    citation: 'Section 167, CrPC, 1898 & BLAST Guidelines (55 DLR 363)',
    definition: 'Court-authorized temporary custody of an arrested suspect given to police for interrogation when investigation cannot be completed within 24 hours.',
    definitionBn: 'গ্রেপ্তারের ২৪ ঘণ্টার মধ্যে তদন্ত শেষ না হলে ম্যাজিস্ট্রেটের আদেশে জিজ্ঞাসাবাদের জন্য আসামিকে সাময়িকভাবে পুলিশ হেফাজতে দেওয়া।',
    simpleExplanation: 'Police cannot keep any arrested person beyond 24 hours without producing them before a Magistrate (Article 33 of the Constitution). A Magistrate may grant police remand for a maximum of 15 days in total, strictly under Supreme Court BLAST safeguards prohibiting torture and requiring medical checkups before and after remand.',
    simpleExplanationBn: 'সংবিধানের ৩৩ অনুচ্ছেদ অনুযায়ী গ্রেপ্তারকৃত ব্যক্তিকে ২৪ ঘণ্টার মধ্যে ম্যাজিস্ট্রেটের সামনে হাজির করতে হয়। ম্যাজিস্ট্রেট সর্বোচ্চ ১৫ দিন পর্যন্ত রিমান্ড মঞ্জুর করতে পারেন, তবে সুপ্রিম কোর্টের নির্দেশনা অনুযায়ী রিমান্ডে কোনো শারীরিক নির্যাতন সম্পূর্ণ নিষিদ্ধ এবং আগে-পরে স্বাস্থ্য পরীক্ষা বাধ্যতামূলক।',
    example: 'After an arrest in a commercial fraud case, the Investigating Officer requests 7 days remand. The accused’s lawyer opposes remand before the CMM Court, citing lack of necessity; the Magistrate rejects police remand and orders jail-gate interrogation instead.',
    exampleBn: 'একটি ব্যবসায়িক প্রতারণা মামলায় তদন্ত কর্মকর্তা ৭ দিনের রিমান্ড আবেদন করেন। আসামির আইনজীবীর আপত্তির পর ম্যাজিস্ট্রেট পুলিশ রিমান্ড নামঞ্জুর করে জেলগেটে জিজ্ঞাসাবাদের আদেশ দেন।',
    procedure: [
      'Ensure family immediately contacts a criminal defense lawyer upon arrest.',
      'Lawyer files a Remand Cancellation & Bail Petition before the Cognizance Magistrate.',
      'Request medical examination record before and after any custody order.'
    ],
    requiredDocuments: ['Arrest forwarding report', 'Vakalatnama signed by family/accused', 'Medical history (if ill or elderly)'],
    officialReferences: [
      { title: 'Code of Criminal Procedure, 1898 — Section 167', url: 'http://bdlaws.minlaw.gov.bd/act-75.html' },
      { title: 'Torture and Custodial Death (Prevention) Act, 2013', url: 'http://bdlaws.minlaw.gov.bd/act-1129.html' }
    ],
    relatedSpecialty: 'Bail & Remand',
    aiPrompt: 'What are the legal safeguards against unlawful police remand in Bangladesh?'
  },
  {
    id: 'term-cr-case',
    term: 'CR Case (Complaint Register Case)',
    bangla: 'সিআর মামলা (আদালতে সরাসরি নালিশি মামলা)',
    category: 'Criminal Law',
    citation: 'Section 200, Code of Criminal Procedure (CrPC), 1898',
    definition: 'A criminal complaint filed directly before a Judicial or Metropolitan Magistrate Court without going through a police station FIR.',
    definitionBn: 'থানায় না গিয়ে বা থানা মামলা না নিলে সরাসরি জুডিশিয়াল বা মেট্রোপলিটন ম্যাজিস্ট্রেট আদালতে দায়ের করা ফৌজদারি নালিশি মামলা।',
    simpleExplanation: 'If a local police station refuses to record your FIR, or for cases like Section 138 Cheque Dishonour and defamation, you can file a CR Case directly before the Magistrate. The Magistrate examines the complainant on oath (Sec 200) and either issues a summons/warrant directly or orders police/PBI/CID to investigate.',
    simpleExplanationBn: 'থানা এজাহার না নিলে অথবা চেক ডিজঅনার ও মানহানির মতো মামলায় সরাসরি ম্যাজিস্ট্রেট আদালতে সিআর মামলা করা যায়। ম্যাজিস্ট্রেট বাদীর জবানবন্দি নিয়ে সরাসরি সমন বা ওয়ারেন্ট জারি করতে পারেন কিংবা পিবিআই/সিআইডিকে তদন্তের নির্দেশ দেন।',
    example: 'A business partner issues a Tk 5 lakh bounced cheque and refuses to pay after a 30-day legal notice. The victim’s advocate files a CR Case directly in the Chief Metropolitan Magistrate Court under Section 138 of the NI Act.',
    exampleBn: 'এক ব্যবসায়িক অংশীদারের ৫ লাখ টাকার চেক বাউন্স হয় এবং ৩০ দিনের নোটিশের পরও টাকা না দেওয়ায় ভুক্তভোগী আইনজীবীর মাধ্যমে সরাসরি সিএমএম আদালতে ১৩৮ ধারায় সিআর মামলা করেন।',
    procedure: [
      'Consult an advocate to draft a Complaint Petition stating facts, witnesses, and applicable sections.',
      'Attach documentary evidence (notice copy, postal receipt, medical paper, or cheque memo).',
      'Appear before the Magistrate for initial oath examination (Section 200 CrPC).'
    ],
    requiredDocuments: ['Complaint petition', 'Photocopies of all supporting evidence', 'NID of complainant', 'Witness list'],
    officialReferences: [
      { title: 'Code of Criminal Procedure, 1898 — Section 200', url: 'http://bdlaws.minlaw.gov.bd/act-75.html' }
    ],
    relatedSpecialty: 'Criminal Law',
    aiPrompt: 'When and how should I file a CR Case in Magistrate Court in Bangladesh?'
  },
  {
    id: 'term-injunction',
    term: 'Temporary & Permanent Injunction',
    bangla: 'অস্থায়ী ও চিরস্থায়ী নিষেধাজ্ঞা (ইনজাংশন)',
    category: 'Civil Law',
    citation: 'Order 39 Rules 1–2, CPC, 1908 & Sections 52–57, Specific Relief Act, 1877',
    definition: 'A court order prohibiting a party from doing a specific act—such as constructing on disputed land, demolishing a boundary wall, or selling contested property—until the suit is decided.',
    definitionBn: 'মামলা নিষ্পত্তি না হওয়া পর্যন্ত কোনো পক্ষকে বিরোধীয় জমিতে নির্মাণকাজ, দখল পরিবর্তন বা সম্পত্তি বিক্রি করা থেকে বিরত রাখার আদালতের নির্দেশ।',
    simpleExplanation: 'An injunction is an emergency shield in civil disputes. If someone tries to illegally build on or sell property you own while a court case is pending, you can apply for an urgent Temporary Injunction (Status Quo). Violating a court injunction can result in up to 6 months civil imprisonment and property attachment.',
    simpleExplanationBn: 'দেওয়ানি বিরোধে নিষেধাজ্ঞা একটি জরুরি সুরক্ষা কবচ। মামলা চলাকালে কেউ বিরোধীয় জমি বিক্রি বা নির্মাণকাজ শুরু করলে আদালত তাৎক্ষণিক অস্থায়ী নিষেধাজ্ঞা (Status Quo) দিতে পারেন। এই আদেশ অমান্য করলে সর্বোচ্চ ৬ মাসের দেওয়ানি কারাদণ্ড হতে পারে।',
    example: 'A neighbor begins building a brick wall encroaching 4 feet into Salma’s ancestral plot in Cumilla. Salma files a Title Suit with an urgent Order 39 injunction petition; the Assistant Judge orders an immediate stay halting construction.',
    exampleBn: 'কুমিল্লায় সালমার পৈত্রিক জমির ৪ ফুট ভেতরে প্রতিবেশী দেয়াল নির্মাণ শুরু করে। সালমা স্বত্বের মামলার সাথে জরুরি নিষেধাজ্ঞার আবেদন করলে সহকারী জজ আদালত তাৎক্ষণিক নির্মাণকাজ বন্ধের নির্দেশ দেন।',
    procedure: [
      'File a civil plaint (e.g., Title Suit) before the competent Civil Court.',
      'Submit an urgent Temporary Injunction petition with an affidavit showing immediate irreparable loss.',
      'Serve the court’s stay order immediately upon the opposing party and local police station.'
    ],
    requiredDocuments: ['Title deeds and latest Khatian', 'Land tax (Khajna) receipt', 'Photographs of ongoing encroachment', 'Sworn affidavit'],
    officialReferences: [
      { title: 'Code of Civil Procedure, 1908', url: 'http://bdlaws.minlaw.gov.bd/act-86.html' },
      { title: 'Specific Relief Act, 1877', url: 'http://bdlaws.minlaw.gov.bd/act-36.html' }
    ],
    relatedSpecialty: 'Civil Law',
    aiPrompt: 'How can I obtain an urgent temporary injunction against illegal construction on my land in Bangladesh?'
  },
  {
    id: 'term-ni138',
    term: 'Section 138 Cheque Dishonour Notice',
    bangla: 'চেক ডিজঅনার ও ৩০ দিনের লিগ্যাল নোটিশ (ধারা ১৩৮)',
    category: 'Civil Law',
    citation: 'Section 138, Negotiable Instruments Act, 1881',
    definition: 'A mandatory 30-day statutory legal notice sent through an advocate after a bank cheque bounces due to insufficient funds or account closure.',
    definitionBn: 'অ্যাকাউন্টে টাকা না থাকায় চেক বাউন্স হলে ব্যাংকের রিটার্ন মেমো পাওয়ার ৩০ দিনের মধ্যে আইনজীবীর মাধ্যমে পাঠাতে হয় এমন বাধ্যতামূলক আইনি নোটিশ।',
    simpleExplanation: 'Section 138 follows a strict 30-30-30 day timeline that cannot be extended: (1) Send written legal notice within 30 days of the bank return memo; (2) Give the drawer 30 clear days to pay; (3) If unpaid, file a CR Case within the next 30 days. Punishment can be up to 1 year imprisonment and a fine up to three times the cheque amount.',
    simpleExplanationBn: '১৩৮ ধারায় সময়সীমা অত্যন্ত কঠোর (৩০-৩০-৩০ নিয়ম): ১) ব্যাংক মেমো পাওয়ার ৩০ দিনের মধ্যে লিগ্যাল নোটিশ পাঠাতে হবে; ২) টাকা পরিশোধের জন্য ৩০ দিন অপেক্ষা করতে হবে; ৩) টাকা না দিলে পরবর্তী ৩০ দিনের মধ্যে মামলা করতে হবে। শাস্তি সর্বোচ্চ ১ বছর কারাদণ্ড ও চেকের তিন গুণ পর্যন্ত জরিমানা।',
    example: 'Tanvir receives a Tk 2,00,000 cheque from a supplier that bounces on May 1. His lawyer sends a registered AD legal notice on May 12 (within 30 days). After 30 days pass without payment, he files a Section 138 case in the Magistrate Court.',
    exampleBn: 'তানভীরের পাওয়া ২ লাখ টাকার চেক ১ মে বাউন্স হয়। ১২ মে (৩০ দিনের মধ্যে) তাঁর আইনজীবী রেজিস্টার্ড ডাকযোগে লিগ্যাল নোটিশ পাঠান। ৩০ দিন পার হওয়ার পরও টাকা না দেওয়ায় তিনি ম্যাজিস্ট্রেট আদালতে মামলা দায়ের করেন।',
    procedure: [
      'Present the cheque to the bank within 6 months of its issue date and collect the official Cheque Return Memo.',
      'Serve a registered AD legal notice through an advocate within 30 days of receiving the memo.',
      'Wait 30 full days from receipt; if unpaid, file a Section 138 CR Case within the following 30 days.'
    ],
    requiredDocuments: ['Original bounced cheque', 'Bank Dishonour Return Memo', 'Advocate Legal Notice copy', 'Registered postal receipt & AD card'],
    officialReferences: [
      { title: 'The Negotiable Instruments Act, 1881 — Section 138', url: 'http://bdlaws.minlaw.gov.bd/act-46.html' }
    ],
    relatedSpecialty: 'Cheque Dishonour',
    aiPrompt: 'Explain the exact 30-30-30 day legal timeline for Section 138 cheque bounce cases in Bangladesh.'
  },
  {
    id: 'term-affidavit',
    term: 'Affidavit & Notary Public',
    bangla: 'হলফনামা ও নোটারি পাবলিক',
    category: 'Civil Law',
    citation: 'The Oaths Act, 1873 & Notaries Ordinance, 1961',
    definition: 'A sworn written statement of facts signed voluntarily before a Notary Public or First Class Magistrate affirming that the information is true under penalty of perjury.',
    definitionBn: 'নোটারি পাবলিক বা প্রথম শ্রেণির ম্যাজিস্ট্রেটের সামনে শপথপূর্বক স্বাক্ষরিত লিখিত বিবৃতি, যেখানে প্রদত্ত তথ্য সত্য বলে ঘোষণা করা হয়।',
    simpleExplanation: 'Citizens routinely need affidavits for name corrections in certificates, age declarations, marriage affidavits, lost documents, or court petitions. Remember: a Notary affidavit cannot replace mandatory statutory registration (such as a registered land sale deed or Kabinnama).',
    simpleExplanationBn: 'সার্টিফিকেটে নাম সংশোধন, বয়স ঘোষণা, কাগজপত্র হারানো বা আদালতের আবেদনে হলফনামা প্রয়োজন হয়। তবে মনে রাখবেন, শুধু নোটারি হলফনামা জমির রেজিস্ট্রিকৃত দলিল বা কাবিননামার বিকল্প নয়।',
    example: 'To fix a spelling mismatch between his SSC certificate and NID ("Md. Hasan" vs "Mohammad Hasan"), Hasan executes a First Class Magistrate Affidavit on Tk 300 non-judicial stamp paper and submits it to the Education Board.',
    exampleBn: 'এসএসসি সার্টিফিকেট ও এনআইডিতে নামের বানানের অমিল সংশোধনের জন্য হাসান ৩০০ টাকার নন-জুডিশিয়াল স্ট্যাম্পে প্রথম শ্রেণির ম্যাজিস্ট্রেটের মাধ্যমে হলফনামা করে শিক্ষা বোর্ডে জমা দেন।',
    procedure: [
      'Draft the affidavit accurately on prescribed non-judicial stamp paper (typically Tk 300).',
      'Appear in person with your original NID before a Notary Public or First Class Magistrate.',
      'Sign and receive the official seal, serial number, and attestation signature.'
    ],
    requiredDocuments: ['Original NID / Passport', 'Supporting documents (e.g., SSC certificate, birth registration)', 'Non-judicial stamp paper'],
    officialReferences: [
      { title: 'The Notaries Ordinance, 1961', url: 'http://bdlaws.minlaw.gov.bd/act-312.html' }
    ],
    relatedSpecialty: 'Civil Law',
    aiPrompt: 'When is a First Class Magistrate Affidavit required versus a Notary Public affidavit in Bangladesh?'
  },
  {
    id: 'term-denmohur',
    term: 'Denmohur (Dower)',
    bangla: 'দেনমোহর (মোহরানা)',
    category: 'Family Law',
    citation: 'Section 10, Muslim Family Laws Ordinance, 1961 & Family Courts Act, 2023',
    definition: 'A mandatory sum of money or property that a Muslim husband is legally obligated to pay to his wife as a mark of respect and financial security upon marriage.',
    definitionBn: 'বিবাহের মাধ্যমে মুসলিম স্বামীর ওপর স্ত্রীর আইনগত ও অপরিহার্য আর্থিক পাওনা, যা স্ত্রীর সুরক্ষা ও সম্মানের প্রতীক।',
    simpleExplanation: 'Denmohur is an absolute debt—even if the wife initiates divorce (Talaq-e-Tafweez), her right to unpaid Denmohur cannot be cancelled. Prompt dower (মুয়াজ্জল) is payable immediately on demand; deferred dower (মুয়াজ্জাল/বাকি) is payable upon divorce or death. If unpaid, the wife can file a low-fee Family Court suit.',
    simpleExplanationBn: 'দেনমোহর স্ত্রীর অবিচ্ছেদ্য ঋণ—স্ত্রী নিজে তালাক দিলেও তাঁর বকেয়া দেনমোহর নষ্ট হয় না। তাৎক্ষণিক দেনমোহর চাওয়ামাত্র এবং বাকি দেনমোহর তালাক বা মৃত্যুর পর পরিশোধ করতে হয়। না দিলে পারিবারিক আদালতে খুব কম কোর্ট ফিতে মামলা করা যায়।',
    example: 'After divorce, Farzana’s ex-husband refuses to pay her Tk 4,00,000 remaining Denmohur. She files a Family Court suit with her Nikahnama (Kabinnama); the court decrees full payment enforceable by salary attachment.',
    exampleBn: 'তালাকের পর ফারজানার প্রাক্তন স্বামী তাঁর বাকি ৪ লাখ টাকা দেনমোহর দিতে অস্বীকার করেন। তিনি নিকাহনামাসহ পারিবারিক আদালতে মামলা করলে আদালত সম্পূর্ণ টাকা পরিশোধের ডিক্রি দেন।',
    procedure: [
      'Review Column 13–16 of your registered Nikahnama (Kabinnama) to verify total, prompt, and paid dower.',
      'Serve a formal legal notice requesting unpaid Denmohur.',
      'File a Family Court suit (nominal court fee) before the Assistant Judge / Family Court.'
    ],
    requiredDocuments: ['Certified copy of Nikahnama (Kabinnama)', 'Divorce notice (if divorced)', 'NID of applicant'],
    officialReferences: [
      { title: 'Muslim Family Laws Ordinance, 1961 — Section 10', url: 'http://bdlaws.minlaw.gov.bd/act-305.html' },
      { title: 'Family Courts Act, 2023', url: 'http://bdlaws.minlaw.gov.bd/' }
    ],
    relatedSpecialty: 'Dower & Denmohur',
    aiPrompt: 'How can a wife recover unpaid Denmohur (dower) through Family Court in Bangladesh?'
  },
  {
    id: 'term-talaq-notice',
    term: 'Section 7 Talaq Notice',
    bangla: 'তালাক নোটিশ ও ৯০ দিনের সালিশি প্রক্রিয়া (ধারা ৭)',
    category: 'Family Law',
    citation: 'Section 7, Muslim Family Laws Ordinance, 1961',
    definition: 'Mandatory written divorce notice sent to the local Union Parishad Chairman or City Corporation Mayor (with a copy to the spouse), starting a 90-day statutory reconciliation period.',
    definitionBn: 'তালাক কার্যকরের জন্য স্থানীয় ইউপি চেয়ারম্যান বা সিটি কর্পোরেশন মেয়র এবং অপর পক্ষকে লিখিত নোটিশ পাঠানো, যার মাধ্যমে ৯০ দিনের বাধ্যতামূলক সালিশি সময় শুরু হয়।',
    simpleExplanation: 'Verbal "tin talaq" alone does NOT legally end a marriage in Bangladesh. Under Section 7, written notice must be served to the Chairman/Mayor and spouse, followed by 3 arbitration sittings over 90 days (or until childbirth if the wife is pregnant). Failure to send written notice is a criminal offence punishable by up to 1 year jail or Tk 10,000 fine.',
    simpleExplanationBn: 'বাংলাদেশের আইনে শুধু মৌখিক তিন তালাকে বিবাহ বিচ্ছেদ হয় না। ৭ ধারা অনুযায়ী চেয়ারম্যান বা মেয়র এবং স্বামী/স্ত্রীকে লিখিত নোটিশ দিতে হয় এবং ৯০ দিন (গর্ভবতী হলে সন্তান জন্মদান পর্যন্ত) অপেক্ষা করতে হয়। নোটিশ না দিলে সর্বোচ্চ ১ বছর কারাদণ্ড বা ১০,০০০ টাকা জরিমানা হতে পারে।',
    example: 'After issuing a registered Talaq affidavit via a Kazi, Imran sends copies by Registered AD post to both the Dhaka South City Corporation Zone office and his wife. Only after 90 days without reconciliation does the Divorce Certificate take legal effect.',
    exampleBn: 'কাজির মাধ্যমে তালাকনামা করে ইমরান রেজিস্টার্ড ডাকযোগে ঢাকা দক্ষিণ সিটি কর্পোরেশন ও স্ত্রীর ঠিকানায় নোটিশ পাঠান। ৯০ দিনে আপস না হওয়ায় তালাক আইনগতভাবে কার্যকর হয়।',
    procedure: [
      'Execute written Talaq deed before a licensed Muslim Marriage & Divorce Registrar (Kazi).',
      'Send copies by Registered Post with AD to the local Chairman/Mayor and the spouse.',
      'Attend Arbitration Council reconciliation notices; collect final Divorce Certificate after 90 days.'
    ],
    requiredDocuments: ['Original Nikahnama', 'NID copies of both spouses', 'Registered postal receipts & AD cards'],
    officialReferences: [
      { title: 'Muslim Family Laws Ordinance, 1961 — Section 7', url: 'http://bdlaws.minlaw.gov.bd/act-305.html' }
    ],
    relatedSpecialty: 'Family & Divorce',
    aiPrompt: 'What is the legal procedure for divorce (Talaq) and the 90-day notice period in Bangladesh?'
  },
  {
    id: 'term-hizanat',
    term: 'Hizanat (Child Custody) & Guardianship',
    bangla: 'সন্তানের হেফাজত (হিযানত) ও অভিভাবকত্ব',
    category: 'Family Law',
    citation: 'Guardians and Wards Act, 1890 & Family Courts Act, 2023',
    definition: 'Legal right to physical care and upbringing of a minor child after parental separation, decided strictly according to the paramount welfare of the child.',
    definitionBn: 'বাবা-মায়ের বিচ্ছেদের পর অপ্রাপ্তবয়স্ক সন্তানের লালন-পালন ও কাছে রাখার আইনগত অধিকার, যেখানে সন্তানের সর্বোত্তম কল্যাণই চূড়ান্ত বিবেচ্য।',
    simpleExplanation: 'Under Muslim personal law as applied in Bangladesh, a mother generally has primary custody (Hizanat) of a son up to age 7 and a daughter until puberty, while the father remains financially responsible for maintenance. However, Supreme Court rulings firmly establish that the "best interest and welfare of the child" overrides strict age rules.',
    simpleExplanationBn: 'মুসলিম আইনে সাধারণত পুত্র সন্তানের ৭ বছর এবং কন্যা সন্তানের বয়োঃসন্ধিকাল পর্যন্ত মা হেফাজতের অধিকারী হন, তবে ভরণপোষণের দায়িত্ব বাবার থাকে। বাংলাদেশের উচ্চ আদালতের রায় অনুযায়ী বয়সের চেয়েও সন্তানের সার্বিক কল্যাণই সবচেয়ে বড় মানদণ্ড।',
    example: 'Even though her son turned 8, a mother in Sylhet retains custody through Family Court because the child attends school near her home and the court determines staying with the mother best serves his welfare while granting the father weekend visitation.',
    exampleBn: 'ছেলের বয়স ৮ বছর হলেও সিলেটের পারিবারিক আদালত সন্তানের পড়াশোনা ও মানসিক কল্যাণ বিবেচনায় মায়ের কাছেই হেফাজত বহাল রাখেন এবং বাবাকে সাপ্তাহিক সাক্ষাতের অনুমতি দেন।',
    procedure: [
      'File a Guardianship & Custody suit in the local Family Court.',
      'Present evidence of child’s schooling, emotional well-being, and safe living environment.',
      'Seek interim custody or visitation orders while the main case proceeds.'
    ],
    requiredDocuments: ['Child’s birth certificate', 'School enrollment documents', 'Parents’ Nikahnama / Divorce Certificate'],
    officialReferences: [
      { title: 'The Guardians and Wards Act, 1890', url: 'http://bdlaws.minlaw.gov.bd/act-64.html' }
    ],
    relatedSpecialty: 'Child Custody',
    aiPrompt: 'How do Bangladesh Family Courts decide child custody (Hizanat) and visitation rights?'
  },
  {
    id: 'term-faraiz',
    term: 'Faraiz & Warishan Certificate',
    bangla: 'ফারায়েজ (উত্তরাধিকার বণ্টন) ও ওয়ারিশান সনদ',
    category: 'Family Law',
    citation: 'Muslim Personal Law (Shariat) Application Act, 1937 & Succession Act, 1925',
    definition: 'Fixed legal shares of a deceased person’s property distributed among heirs, supported by an official Warishan (Legal Heir) Certificate.',
    definitionBn: 'মৃত ব্যক্তির স্থাবর ও অস্থাবর সম্পত্তি উত্তরাধিকারীদের মধ্যে নির্ধারিত অংশে বণ্টনের নিয়ম এবং সরকারি ওয়ারিশান সনদ।',
    simpleExplanation: 'When a person passes away, their property passes automatically to legal heirs (parents, spouse, sons, daughters). Daughters have an absolute, non-waivable share (typically half of a son’s share under Muslim Faraiz). A Warishan Certificate from the Union Parishad or City Corporation is required for land mutation, while a District Judge Succession Certificate is required to withdraw bank funds.',
    simpleExplanationBn: 'কোনো ব্যক্তি মারা গেলে তাঁর সম্পত্তি বাবা-মা, স্বামী/স্ত্রী, ছেলে ও মেয়েদের মধ্যে বণ্টন হয়। কন্যাসন্তানকে সম্পত্তি থেকে বঞ্চিত করা বেআইনি। জমি নামজারির জন্য ইউপি/সিটি কর্পোরেশনের ওয়ারিশান সনদ এবং ব্যাংকের টাকা তোলার জন্য জেলা জজ আদালতের সাকসেশন সার্টিফিকেট লাগে।',
    example: 'After her father passes away in Rajshahi, Rina’s brothers try to mutate the land excluding her. Rina submits her Warishan Certificate and files an objection before the AC (Land) to secure her rightful legal share.',
    exampleBn: 'রাজশাহীতে বাবার মৃত্যুর পর ভাইয়েরা রিনাকে বাদ দিয়ে জমি নামজারি করতে চাইলে রিনা ওয়ারিশান সনদসহ এসি (ল্যান্ড) অফিসে আপত্তি জানিয়ে নিজের ন্যায্য অংশ রক্ষা করেন।',
    procedure: [
      'Obtain the official Death Certificate.',
      'Apply at the Union Parishad / Pourashava / City Corporation Ward Councilor office for a Warishan Certificate listing ALL heirs.',
      'For land: apply for inheritance mutation at AC (Land). For bank accounts: file a Succession Case in Joint District Judge Court.'
    ],
    requiredDocuments: ['Death Certificate', 'NIDs/Birth Certificates of all legal heirs', 'Warishan Certificate', 'Land Khatian or Bank statement'],
    officialReferences: [
      { title: 'The Succession Act, 1925', url: 'http://bdlaws.minlaw.gov.bd/act-138.html' }
    ],
    relatedSpecialty: 'Family & Divorce',
    aiPrompt: 'How is ancestral property divided under Bangladesh inheritance law and how do I get a Warishan Certificate?'
  },
  {
    id: 'term-khatian',
    term: 'Khatian (CS, SA, RS, BS / Porcha)',
    bangla: 'খতিয়ান / পর্চা (সিএস, এসএ, আরএস, বিএস)',
    category: 'Land & Property',
    citation: 'State Acquisition and Tenancy Act, 1950 (Sections 143–144)',
    definition: 'The official government Record of Rights (RoR) showing who owns a parcel of land, its Mouza, Dag (plot) number, total area, and land tax liability.',
    definitionBn: 'জমির মালিকানা, মৌজা, দাগ নম্বর, জমির পরিমাণ ও খাজনার বিবরণ সংবলিত সরকারের আনুষ্ঠানিক স্বত্বলিপি।',
    simpleExplanation: 'Before buying any land in Bangladesh, checking the chain of Khatians (CS → SA → RS → BS/City Jarip) is essential to prove genuine ownership. You can verify and order certified Khatians online through the Ministry of Land’s e-Porcha portal (eporcha.gov.bd).',
    simpleExplanationBn: 'বাংলাদেশে জমি কেনার আগে সিএস, এসএ, আরএস এবং বিএস খতিয়ানের ধারাবাহিকতা যাচাই করা অত্যন্ত জরুরি। ভূমি মন্ত্রণালয়ের eporcha.gov.bd পোর্টাল থেকে অনলাইনে খতিয়ান যাচাই ও সার্টিফায়েড কপি সংগ্রহ করা যায়।',
    example: 'Before paying booking money for a plot in Savar, Rafiq checks the seller’s BS Khatian number on eporcha.gov.bd and discovers the land actually belongs to a different co-sharer—saving him from a major land scam.',
    exampleBn: 'সাভারে জমি কেনার আগে রফিক eporcha.gov.bd-এ বিএস খতিয়ান যাচাই করে দেখেন জমিটির আসল মালিক অন্যজন—ফলে তিনি বড় ধরনের প্রতারণা থেকে বেঁচে যান।',
    procedure: [
      'Collect the Mouza name, JL number, Khatian number, and Dag (plot) number from the seller.',
      'Verify online at eporcha.gov.bd or land.gov.bd.',
      'Apply for a certified Khatian copy via online payment or District Record Room.'
    ],
    requiredDocuments: ['Mouza & Dag/Khatian numbers', 'NID', 'Online application fee'],
    officialReferences: [
      { title: 'Ministry of Land — Smart Land Services (e-Porcha)', url: 'https://eporcha.gov.bd/' },
      { title: 'State Acquisition and Tenancy Act, 1950', url: 'http://bdlaws.minlaw.gov.bd/act-241.html' }
    ],
    relatedSpecialty: 'Mutation & Khatian',
    aiPrompt: 'How do I verify CS, SA, RS, and BS Khatians before buying land in Bangladesh?'
  },
  {
    id: 'term-mutation',
    term: 'Mutation (Namjari & Jamabhag)',
    bangla: 'নামজারি ও জমাভাগ (খারিজ)',
    category: 'Land & Property',
    citation: 'Section 143, State Acquisition and Tenancy Act, 1950',
    definition: 'The legal process of updating the government land record (Khatian) to replace the previous owner’s name with the new buyer’s or heir’s name after purchase or inheritance.',
    definitionBn: 'জমি ক্রয় বা উত্তরাধিকার সূত্রে পাওয়ার পর সরকারি খতিয়ানে পূর্ববর্তী মালিকের নাম বাদ দিয়ে নতুন মালিকের নাম অন্তর্ভুক্ত করার প্রক্রিয়া।',
    simpleExplanation: 'Simply registering a Sale Deed at the Sub-Registry office is NOT enough—you must complete e-Mutation (ই-নামজারি) through the AC (Land) office within 28 working days. Without mutation, you cannot pay Land Development Tax (Khajna) in your own name and risk duplicate sales by fraudsters.',
    simpleExplanationBn: 'সাব-রেজিস্ট্রি অফিসে দলিল রেজিস্ট্রি করাই যথেষ্ট নয়—অবশ্যই এসি (ল্যান্ড) অফিসের মাধ্যমে ই-নামজারি সম্পন্ন করতে হবে। নামজারি ছাড়া নিজের নামে খাজনা দেওয়া যায় না এবং প্রতারণার ঝুঁকি থাকে।',
    example: 'After buying 5 decimals of land in Narayanganj, Shahin applies on mutation.land.gov.bd with his registered deed and via-deed, attends the AC (Land) hearing, pays the Tk 1,170 government fee, and receives his QR-coded digital DCR and mutated Khatian.',
    exampleBn: 'নারায়ণগঞ্জে ৫ শতাংশ জমি কেনার পর শাহীন mutation.land.gov.bd-এ আবেদন করে ১,১৭০ টাকা সরকারি ফিতে শুনানি শেষে কিউআর কোডযুক্ত ডিসিআর ও নামজারি খতিয়ান সংগ্রহ করেন।',
    procedure: [
      'Apply online at mutation.land.gov.bd with scanned deed, via-deeds, Khatian, and NID.',
      'Union Land Office (Tahsil) verifies possession and submits a field report.',
      'Attend the AC (Land) hearing, pay the official government fee (Tk 1,170), and download your digital Khatian & DCR.'
    ],
    requiredDocuments: ['Registered Sale Deed / Warishan Certificate', 'Previous Khatian & Via-Deeds', 'Up-to-date Khajna receipt', 'NID & Passport photo'],
    officialReferences: [
      { title: 'e-Mutation Portal — Ministry of Land', url: 'https://mutation.land.gov.bd/' }
    ],
    relatedSpecialty: 'Mutation & Khatian',
    aiPrompt: 'What is the complete step-by-step e-Mutation (Namjari) process and official government fee in Bangladesh?'
  },
  {
    id: 'term-land-crime-2023',
    term: 'Land Grabbing & Fake Deed Offence',
    bangla: 'জমি জবরদখল ও জাল দলিল অপরাধ (ভূমি অপরাধ আইন ২০২৩)',
    category: 'Land & Property',
    citation: 'Sections 4, 7 & 8, Land Crime Prevention and Redress Act, 2023',
    definition: 'Creating forged deeds, selling someone else’s land, or forcefully occupying land without lawful title—now a serious non-bailable criminal offense in Bangladesh.',
    definitionBn: 'বৈধ মালিকানা ছাড়া জোরপূর্বক জমি দখল, জাল দলিল তৈরি বা অন্যের জমি বিক্রি করা—যা ২০২৩ সালের আইনে জামিন-অযোগ্য ফৌজদারি অপরাধ।',
    simpleExplanation: 'Before 2023, land victims had to wait decades in civil courts. Under the Land Crime Prevention and Redress Act, 2023, forceful land grabbing and forged deeds carry up to 7 years rigorous imprisonment and fine, and an Executive Magistrate can swiftly restore possession to the rightful owner.',
    simpleExplanationBn: '২০২৩ সালের ভূমি অপরাধ প্রতিরোধ ও প্রতিকার আইনে জাল দলিল তৈরি ও জোরপূর্বক জমি দখলের জন্য সর্বোচ্চ ৭ বছর সশ্রম কারাদণ্ড ও অর্থদণ্ডের বিধান করা হয়েছে। পাশাপাশি নির্বাহী ম্যাজিস্ট্রেট সংক্ষিপ্ত প্রক্রিয়ায় প্রকৃত মালিকের দখল ফিরিয়ে দিতে পারেন।',
    example: 'A local muscleman erects a tin shed overnight on an expatriate’s fenced land in Sylhet. The owner’s family petitions the Executive Magistrate under Section 8 of the 2023 Act with valid deeds and Khatian, leading to eviction of the grabber and criminal prosecution.',
    exampleBn: 'সিলেটে এক প্রবাসীর জমিতে প্রভাবশালী ব্যক্তি রাতারাতি টিনের ঘর তুলে দখল করে। ভুক্তভোগী পরিবার বৈধ দলিল ও খতিয়ানসহ ২০২৩ সালের আইনের ৮ ধারায় নির্বাহী ম্যাজিস্ট্রেটের কাছে আবেদন করে দখল উদ্ধার করে।',
    procedure: [
      'Gather your registered deed, mutated Khatian, and up-to-date Khajna receipt.',
      'File a criminal complaint under the Land Crime Act 2023 or petition the Executive Magistrate for recovery of possession.',
      'Request police protection if there is an imminent threat of violence.'
    ],
    requiredDocuments: ['Original registered deed', 'Mutated Khatian & Khajna receipt', 'Photos/videos of illegal occupation', 'Local witness statements'],
    officialReferences: [
      { title: 'Land Crime Prevention and Redress Act, 2023 (Act XXVII of 2023)', url: 'http://bdlaws.minlaw.gov.bd/' }
    ],
    relatedSpecialty: 'Land Crime Act 2023',
    aiPrompt: 'How does the Land Crime Prevention and Redress Act 2023 help recover illegally occupied land quickly?'
  },
  {
    id: 'term-writ',
    term: 'Writ Petition (Article 102)',
    bangla: 'রিট পিটিশন (সংবিধানের ১০২ অনুচ্ছেদ)',
    category: 'Constitutional Law',
    citation: 'Article 102, Constitution of the People’s Republic of Bangladesh',
    definition: 'A constitutional petition filed directly before the High Court Division of the Supreme Court to enforce fundamental rights or challenge illegal actions of government authorities.',
    definitionBn: 'নাগরিকের মৌলিক অধিকার লঙ্ঘিত হলে বা সরকারি কর্তৃপক্ষের বেআইনি সিদ্ধান্ত বাতিল করতে সরাসরি হাইকোর্ট বিভাগে দায়ের করা সাংবিধানিক আবেদন।',
    simpleExplanation: 'When a government ministry, municipal body, public university, or police authority violates your constitutional rights and no other speedy remedy exists, Article 102 empowers the High Court Division to issue 5 types of writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.',
    simpleExplanationBn: 'কোনো সরকারি সংস্থা, পুলিশ বা কর্তৃপক্ষ নাগরিকের মৌলিক অধিকার লঙ্ঘন করলে এবং অন্য কোনো দ্রুত প্রতিকার না থাকলে সংবিধানের ১০২ অনুচ্ছেদে হাইকোর্ট বিভাগে রিট করে তাৎক্ষণিক স্থগিতাদেশ ও প্রতিকার পাওয়া যায়।',
    example: 'A city authority issues an illegal demolition notice on a valid commercial building without any hearing. The owner’s Supreme Court lawyer files a Writ Petition under Article 102, and the High Court stays the demolition order.',
    exampleBn: 'কোনো শুনানি ছাড়াই কর্তৃপক্ষ একটি বৈধ ভবন ভাঙার নোটিশ দিলে মালিক সুপ্রিম কোর্টের আইনজীবীর মাধ্যমে ১০২ অনুচ্ছেদে রিট করেন এবং হাইকোর্ট ভবন ভাঙার ওপর স্থগিতাদেশ দেন।',
    procedure: [
      'Have a Supreme Court advocate serve a "Notice of Demand for Justice" to the authority.',
      'Draft and file the Writ Petition before the High Court Division Writ Bench.',
      'Obtain a Rule Nisi and interim stay order, followed by final hearing.'
    ],
    requiredDocuments: ['Copy of the challenged government order/notice', 'Demand for Justice notice copy', 'Supporting ownership/service records', 'NID'],
    officialReferences: [
      { title: 'Constitution of Bangladesh — Article 102', url: 'http://bdlaws.minlaw.gov.bd/act-367.html' }
    ],
    relatedSpecialty: 'Writ Petitions',
    aiPrompt: 'When can an ordinary citizen file a Writ Petition under Article 102 of the Bangladesh Constitution?'
  },
  {
    id: 'term-habeas-corpus',
    term: 'Habeas Corpus',
    bangla: 'হেবিয়াস কর্পাস (আটক ব্যক্তিকে আদালতে হাজিরের আদেশ)',
    category: 'Constitutional Law',
    citation: 'Article 102(2)(b)(i), Constitution of Bangladesh & Section 491 CrPC',
    definition: 'A constitutional writ ordering authorities or any person holding someone in unlawful detention to produce the detained individual immediately before the High Court.',
    definitionBn: 'বেআইনিভাবে আটক বা নিখোঁজ কোনো ব্যক্তিকে তাৎক্ষণিকভাবে উচ্চ আদালতে সশরীরে হাজির করার সাংবিধানিক আদেশ।',
    simpleExplanation: 'Literally meaning "produce the body," Habeas Corpus is the ultimate safeguard against unlawful police detention, secret custody, or illegal confinement by private individuals. Any family member or concerned citizen can file it in the High Court Division.',
    simpleExplanationBn: 'কোনো ব্যক্তিকে বেআইনিভাবে আটকে রাখা হলে বা পুলিশ গ্রেপ্তারের পর ২৪ ঘণ্টার মধ্যে আদালতে হাজির না করলে পরিবারের যেকোনো সদস্য হাইকোর্টে হেবিয়াস কর্পাস রিট করে তাঁর মুক্তি নিশ্চিত করতে পারেন।',
    example: 'A student is detained without warrant and not produced in court for 48 hours. His father files an urgent Habeas Corpus writ in the High Court Division; the bench orders police to produce him in court the next morning.',
    exampleBn: 'এক শিক্ষার্থীকে ওয়ারেন্ট ছাড়া আটক করে ৪৮ ঘণ্টা পার হলেও আদালতে হাজির না করায় তাঁর বাবা হাইকোর্টে হেবিয়াস কর্পাস রিট করেন এবং আদালত পরদিন সকালেই তাঁকে হাজিরের নির্দেশ দেন।',
    procedure: [
      'File a GD at the local police station documenting the disappearance/detention.',
      'Immediately contact a Supreme Court advocate to file an urgent Habeas Corpus petition.',
      'Present proof of detention/identity before the High Court Division.'
    ],
    requiredDocuments: ['GD copy', 'NID & photograph of detained person', 'Affidavit by family member'],
    officialReferences: [
      { title: 'Constitution of Bangladesh — Articles 32, 33 & 102', url: 'http://bdlaws.minlaw.gov.bd/act-367.html' }
    ],
    relatedSpecialty: 'Constitutional Law',
    aiPrompt: 'How does a Habeas Corpus petition protect a citizen against unlawful detention in Bangladesh?'
  },
  {
    id: 'term-cyber-extortion',
    term: 'Cyber Blackmail & Digital Evidence',
    bangla: 'সাইবার ব্ল্যাকমেইল ও ডিজিটাল প্রমাণ সংরক্ষণ',
    category: 'Cybercrime',
    citation: 'Cyber Security Act, 2023 & Pornography Control Act, 2012 (Sec 8)',
    definition: 'Threatening to leak private photos, videos, or hacked data online to extort money or harass someone—a punishable criminal offense where screenshots, URLs, and chat logs act as legal evidence.',
    definitionBn: 'ব্যক্তিগত ছবি, ভিডিও বা হ্যাক করা তথ্য অনলাইনে ছড়িয়ে দেওয়ার হুমকি দিয়ে অর্থ আদায় বা হয়রানি করা—যেখানে স্ক্রিনশট, প্রোফাইল লিংক ও চ্যাটলগ বৈধ ডিজিটাল সাক্ষ্য হিসেবে গণ্য হয়।',
    simpleExplanation: 'Under the amended Evidence Act (2022), Cyber Security Act 2023, and Pornography Control Act 2012, digital blackmail carries up to 5–7 years imprisonment. NEVER delete chats or pay blackmailers. Preserve full-screen screenshots with URLs and contact Police Cyber Support for Women (01320-000888) or CID Cyber Centre (01320-010148).',
    simpleExplanationBn: 'সংশোধিত সাক্ষ্য আইন ২০২২, সাইবার নিরাপত্তা আইন ২০২৩ এবং পর্নোগ্রাফি নিয়ন্ত্রণ আইন ২০১২ অনুযায়ী সাইবার ব্ল্যাকমেইলের শাস্তি ৫ থেকে ৭ বছর পর্যন্ত কারাদণ্ড। কখনোই চ্যাট মুছে ফেলবেন না বা টাকা দেবেন না—ইউআরএলসহ স্ক্রিনশট রেখে পুলিশের সাইবার ইউনিটে যোগাযোগ করুন।',
    example: 'A university student in Dhaka is threatened by a fake Facebook account demanding Tk 20,000 via bKash not to post edited photos. She saves the profile URL, screenshots, and bKash number, then messages Police Cyber Support for Women—who trace and arrest the offender.',
    exampleBn: 'একটি ভুয়া ফেসবুক আইডি থেকে এডিট করা ছবি ছড়ানোর হুমকি দিয়ে ২০,০০০ টাকা দাবি করা হয়। ভুক্তভোগী শিক্ষার্থী প্রোফাইল লিংক, স্ক্রিনশট ও বিকাশ নম্বর সংরক্ষণ করে Police Cyber Support for Women-এ অভিযোগ করলে পুলিশ অপরাধীকে শনাক্ত করে।',
    procedure: [
      'Do NOT delete chats, call logs, or block the account before capturing evidence.',
      'Record full-screen screenshots showing profile URLs, timestamps, and phone/MFS numbers.',
      'Report to Police Cyber Support for Women (01320-000888), CID Cyber Centre (01320-010148), or file a Cyber Tribunal complaint.'
    ],
    requiredDocuments: ['Profile URLs & unedited screenshots', 'Phone numbers / bKash / Nagad transaction numbers', 'NID & written complaint'],
    officialReferences: [
      { title: 'Evidence (Amendment) Act, 2022 — Digital Evidence', url: 'http://bdlaws.minlaw.gov.bd/act-24.html' },
      { title: 'CID Bangladesh Cyber Police Centre', url: 'https://www.cid.gov.bd/' }
    ],
    relatedSpecialty: 'Cybercrime',
    aiPrompt: 'What exact digital evidence should I preserve and where should I report cyber blackmail in Bangladesh?'
  },
  {
    id: 'term-online-fraud',
    term: 'Online & MFS Financial Fraud',
    bangla: 'অনলাইন ও মোবাইল ব্যাংকিং (বিকাশ/নগদ) প্রতারণা',
    category: 'Cybercrime',
    citation: 'Cyber Security Act, 2023 & Section 420 Penal Code, 1860',
    definition: 'Deceiving citizens online through fake e-commerce pages, OTP phishing, impersonating bank officials, or bogus job offers to steal money via mobile financial services or cards.',
    definitionBn: 'ভুয়া অনলাইন শপ, ওটিপি (OTP) চুরি, ব্যাংক কর্মকর্তা সেজে ফোন বা ভুয়া চাকরির প্রলোভনে বিকাশ/নগদ বা কার্ড থেকে অর্থ আত্মসাৎ করা।',
    simpleExplanation: 'Sharing an OTP or PIN allows scammers to empty accounts instantly. If defrauded, immediately call your bank/MFS helpline (e.g., 16247 for bKash, 16167 for Nagad) to freeze the recipient wallet, save transaction IDs, and file a GD/FIR at your police station or CID Cyber Centre.',
    simpleExplanationBn: 'প্রতারণার শিকার হলে প্রথম ৩০ মিনিটের মধ্যে সংশ্লিষ্ট ব্যাংক বা বিকাশ (১৬২৪৭)/নগদ (১৬১৬৭) হেল্পলাইনে কল করে প্রতারকের অ্যাকাউন্ট ফ্রিজ করার আবেদন করুন এবং ট্রানজেকশন আইডিসহ থানায় জিডি বা মামলা করুন।',
    example: 'Sajid pays Tk 15,000 advance to an online gadget page that immediately blocks him. He preserves the page URL, chat history, and bKash TrxID, reports to bKash fraud desk and local Thana, and files a DNCRP + cyber complaint.',
    exampleBn: 'সাজিদ একটি অনলাইন পেজে ১৫,০০০ টাকা অগ্রিম পাঠানোর পর পেজটি তাঁকে ব্লক করে দেয়। তিনি পেজের লিংক, চ্যাট ও ট্রানজেকশন আইডি নিয়ে বিকাশ হেল্পলাইন, থানা ও ভোক্তা অধিকারে অভিযোগ করেন।',
    procedure: [
      'Immediately notify your bank or MFS provider to flag/freeze the scammer’s account.',
      'Save all TrxIDs, phone numbers, chat logs, and website/Facebook URLs.',
      'File a GD/FIR at the police station or report to CID Cyber Centre.'
    ],
    requiredDocuments: ['Transaction ID (TrxID) & SMS receipts', 'Scammer phone numbers & page URLs', 'NID'],
    officialReferences: [
      { title: 'The Penal Code, 1860 — Section 420 (Cheating)', url: 'http://bdlaws.minlaw.gov.bd/act-11.html' }
    ],
    relatedSpecialty: 'Digital Safety',
    aiPrompt: 'I was scammed through an online shop via bKash in Bangladesh. What legal steps can I take to recover my money?'
  },
  {
    id: 'term-labour-grievance',
    term: 'Wrongful Termination & Section 33 Grievance',
    bangla: 'বেআইনি চাকরিচ্যুতি ও ধারা ৩৩ শ্রম অভিযোগ',
    category: 'Labour Law',
    citation: 'Sections 26, 27 & 33, Bangladesh Labour Act, 2006 (Amended 2018)',
    definition: 'A worker’s statutory right to challenge unlawful dismissal, retrenchment, or unpaid termination benefits by sending a written grievance within 30 days and filing in Labour Court.',
    definitionBn: 'কোনো শ্রমিক বা কর্মীকে আইন বহির্ভূতভাবে চাকরিচ্যুত করা হলে ৩০ দিনের মধ্যে মালিককে লিখিত অভিযোগ ও পরবর্তীতে শ্রম আদালতে মামলা করার অধিকার।',
    simpleExplanation: 'Under Section 26 of the Bangladesh Labour Act 2006, an employer terminating a permanent worker without misconduct must provide 120 days written notice (or pay in lieu) plus 30 days wages for every completed year of service. If dismissed unfairly, you MUST send a written grievance to the employer within 30 days before filing in Labour Court.',
    simpleExplanationBn: 'বাংলাদেশ শ্রম আইন ২০০৬-এর ২৬ ধারা অনুযায়ী কোনো স্থায়ী কর্মীকে অকারণে বরখাস্ত করলে ১২০ দিনের নোটিশ (বা সমপরিমাণ বেতন) এবং প্রতি বছর চাকরির জন্য ৩০ দিনের মজুরি দিতে হয়। অন্যায়ভাবে চাকরিচ্যুত হলে ৩০ দিনের মধ্যে মালিককে লিখিত অভিযোগ (Grievance) জানাতে হয়।',
    example: 'After 5 years at a garments buying house in Dhaka, Mizan is verbally fired without notice or dues. Within 15 days he sends a registered Section 33 grievance letter; when the employer fails to reply in 30 days, he files a Labour Court case recovering full notice pay and service benefits.',
    exampleBn: 'ঢাকায় ৫ বছর চাকরির পর মিজানকে কোনো নোটিশ ও পাওনা ছাড়াই মৌখিকভাবে বের করে দেওয়া হয়। তিনি ১৫ দিনের মধ্যে ৩৩ ধারায় রেজিস্টার্ড অভিযোগ পাঠান এবং সমাধান না হওয়ায় শ্রম আদালতে মামলা করে সব পাওনা আদায় করেন।',
    procedure: [
      'Send a written Section 33 grievance letter by Registered Post to your employer within 30 days of termination.',
      'Wait 30 days for the employer’s written decision.',
      'If rejected or unanswered, file a complaint in the Labour Court within the next 30 days.'
    ],
    requiredDocuments: ['Appointment letter & ID card', 'Salary slips / bank payroll statements', 'Termination letter (if any)', 'Section 33 letter & postal receipt'],
    officialReferences: [
      { title: 'Bangladesh Labour Act, 2006 — Section 33', url: 'http://bdlaws.minlaw.gov.bd/act-952.html' },
      { title: 'Department of Inspection for Factories and Establishments (DIFE)', url: 'https://dife.gov.bd/' }
    ],
    relatedSpecialty: 'Labour & Workplace',
    aiPrompt: 'My employer fired me without notice or salary in Bangladesh. How do I use Section 33 of the Labour Act 2006?'
  },
  {
    id: 'term-dncrp',
    term: 'DNCRP Consumer Complaint (25% Fine Reward)',
    bangla: 'ভোক্তা অধিকার অভিযোগ (জরিমানার ২৫% পুরস্কার)',
    category: 'Consumer Rights',
    citation: 'Sections 40, 60 & 76, Consumer Rights Protection Act, 2009',
    definition: 'A free, fast government complaint mechanism to penalize sellers for overcharging above MRP, selling expired/adulterated goods, or cheating on weight or promised services.',
    definitionBn: 'নির্ধারিত মূল্যের (MRP) বেশি দাম রাখা, মেয়াদোত্তীর্ণ বা ভেজাল পণ্য বিক্রি কিংবা ওজনে কম দেওয়ার বিরুদ্ধে সরকারি ভোক্তা অধিকার অধিদপ্তরে বিনামূল্যে অভিযোগ দায়ের।',
    simpleExplanation: 'Any consumer can lodge a complaint within 30 days of purchase using the receipt/cash memo via the DNCRP app, hotline 16121, or email. If the business is fined after a quick hearing, Section 76 entitles the complainant to receive 25% of the collected fine as a legal reward!',
    simpleExplanationBn: 'পণ্য কেনার ৩০ দিনের মধ্যে রশিদসহ ভোক্তা অধিকার হটলাইন ১৬১২১ বা অনলাইনে বিনামূল্যে অভিযোগ করা যায়। অভিযোগ প্রমাণিত হয়ে ব্যবসায়ীকে জরিমানা করা হলে আইনের ৭৬ ধারা অনুযায়ী অভিযোগকারী জরিমানার ২৫% অর্থ পুরস্কার হিসেবে পান।',
    example: 'A restaurant in Uttara charges Tk 45 for a Tk 20 MRP water bottle and prints it on the bill. Tariq uploads a photo of the receipt to the DNCRP portal; after a brief hearing, the restaurant is fined Tk 20,000 and Tariq receives Tk 5,000 (25%).',
    exampleBn: 'উত্তরার একটি রেস্টুরেন্ট ২০ টাকার পানির বোতল ৪৫ টাকা বিল করে। তারেক রশিদের ছবিসহ ভোক্তা অধিকার পোর্টালে অভিযোগ করেন; শুনানি শেষে রেস্টুরেন্টকে ২০,০০০ টাকা জরিমানা করা হয় এবং তারেক ৫,০০০ টাকা (২৫%) পান।',
    procedure: [
      'Always collect a printed or written cash memo / receipt and photograph the product MRP/expiry.',
      'Submit a complaint within 30 days via DNCRP website (dncrp.gov.bd), hotline 16121, or email.',
      'Attend the brief administrative hearing with your original receipt.'
    ],
    requiredDocuments: ['Purchase receipt / cash memo', 'Photos of MRP, expiry date, or defect', 'NID & mobile number'],
    officialReferences: [
      { title: 'Consumer Rights Protection Act, 2009', url: 'http://bdlaws.minlaw.gov.bd/act-1015.html' },
      { title: 'Directorate of National Consumer Rights Protection (DNCRP)', url: 'https://dncrp.gov.bd/' }
    ],
    relatedSpecialty: 'Civil Law',
    aiPrompt: 'How do I file a complaint with DNCRP in Bangladesh for overcharging or fake products?'
  },
  {
    id: 'term-human-rights-art33',
    term: 'Rights on Arrest & Against Custodial Torture',
    bangla: 'গ্রেপ্তারের সময় নাগরিক অধিকার ও নির্যাতন বিরোধী আইন',
    category: 'Human Rights',
    citation: 'Article 33 & 35(5), Constitution of Bangladesh; Torture and Custodial Death (Prevention) Act, 2013',
    definition: 'Constitutional and statutory guarantees that every arrested citizen must be informed of the grounds of arrest, allowed a lawyer, presented before a Magistrate within 24 hours, and never subjected to torture.',
    definitionBn: 'গ্রেপ্তারের কারণ জানা, পছন্দের আইনজীবীর পরামর্শ নেওয়া, ২৪ ঘণ্টার মধ্যে আদালতে হাজির হওয়া এবং হেফাজতে যেকোনো নির্যাতন থেকে সুরক্ষার সাংবিধানিক অধিকার।',
    simpleExplanation: 'Under Article 35(5) of the Constitution and the 2013 Act, physical or mental torture in police custody is a severe crime punishable by minimum 5 years to life imprisonment. Even during an arrest, officers must show identity and notify the person’s family immediately.',
    simpleExplanationBn: 'সংবিধানের ৩৫(৫) অনুচ্ছেদ এবং ২০১৩ সালের আইন অনুযায়ী পুলিশ হেফাজতে শারীরিক বা মানসিক নির্যাতন গুরুতর অপরাধ, যার শাস্তি ন্যূনতম ৫ বছর থেকে যাবজ্জীবন কারাদণ্ড। গ্রেপ্তারের সাথে সাথে পরিবারকে জানানো বাধ্যতামূলক।',
    example: 'During a late-night checkpoint stop, a citizen calmly asks the officer for identification and the specific legal ground under Section 54 CrPC and calls a family member—exercising his constitutional rights under Article 33.',
    exampleBn: 'রাতের চেকপোস্টে এক নাগরিক শান্তভাবে কর্মকর্তার পরিচয় ও গ্রেপ্তারের কারণ জানতে চান এবং পরিবারকে ফোন করে অবহিত করেন—যা সংবিধানের ৩৩ অনুচ্ছেদে তাঁর মৌলিক অধিকার।',
    procedure: [
      'Ask politely for the officer’s name, badge/ID, and the warrant or specific reason for arrest.',
      'Exercise your right to inform a family member and consult an advocate immediately.',
      'If mistreated in custody, inform the Magistrate at the 24-hour production hearing and request an immediate medical examination.'
    ],
    requiredDocuments: ['Arrest memo / forwarding sheet', 'Medical examination report', 'Witness details'],
    officialReferences: [
      { title: 'Constitution of Bangladesh — Articles 33 & 35', url: 'http://bdlaws.minlaw.gov.bd/act-367.html' },
      { title: 'Torture and Custodial Death (Prevention) Act, 2013', url: 'http://bdlaws.minlaw.gov.bd/act-1129.html' },
      { title: 'National Human Rights Commission Bangladesh (NHRC)', url: 'https://nhrc.org.bd/' }
    ],
    relatedSpecialty: 'Fundamental Rights',
    aiPrompt: 'What are my constitutional rights if police stop or arrest me in Bangladesh?'
  },
  {
    id: 'term-protection-order',
    term: 'Domestic Violence Protection & Residence Order',
    bangla: 'পারিবারিক সহিংসতা সুরক্ষা ও বসবাস আদেশ',
    category: "Women's Rights",
    citation: 'Sections 14, 15 & 16, Domestic Violence (Prevention and Protection) Act, 2010',
    definition: 'Emergency Magistrate Court orders prohibiting an abusive spouse or family member from committing violence, contacting/harassing the victim, or evicting her from the shared household.',
    definitionBn: 'নির্যাতনকারী স্বামী বা পরিবারের সদস্যকে সহিংসতা বন্ধ, হয়রানি নিষিদ্ধ এবং ভুক্তভোগীকে স্বামীর বাসা থেকে উচ্ছেদ না করার জন্য ম্যাজিস্ট্রেট আদালতের জরুরি আদেশ।',
    simpleExplanation: 'Domestic violence includes physical, psychological, sexual, and economic abuse (such as withholding money or snatching salary). Under the 2010 Act, a Judicial Magistrate can issue an urgent Protection Order, Residence Order (right to stay in the shared home), and Maintenance Order—even without filing for divorce. Call 109 (24/7) or 16430 for free government legal aid.',
    simpleExplanationBn: 'শারীরিক, মানসিক, যৌন ও অর্থনৈতিক নির্যাতন—সবই পারিবারিক সহিংসতা। ২০১০ সালের আইনে বিচ্ছেদ না করেও ম্যাজিস্ট্রেট আদালত থেকে তাৎক্ষণিক সুরক্ষা আদেশ, বাসস্থানে থাকার অধিকার এবং ভরণপোষণের আদেশ পাওয়া যায়। জরুরি সহায়তায় ১০৯ এবং বিনামূল্যে আইনি সহায়তায় ১৬৪৩০ নম্বরে কল করুন।',
    example: 'After facing repeated verbal threats and being locked out of her matrimonial home in Khulna, Shila calls Helpline 109 and applies through a District Legal Aid lawyer for a Section 15 Residence Order, allowing her and her child to live safely in the house.',
    exampleBn: 'খুলনায় নির্যাতন ও বাসা থেকে বের করে দেওয়ার পর শিলা ১০৯ হেল্পলাইনে কল করেন এবং সরকারি আইনি সহায়তার (১৬৪৩০) মাধ্যমে ১৫ ধারায় বসবাস ও সুরক্ষা আদেশ অর্জন করেন।',
    procedure: [
      'In immediate danger, call 999 (Emergency) or 109 (Women & Children Helpline).',
      'Visit a Government Hospital One-Stop Crisis Centre (OCC) for free medical documentation.',
      'Apply before the Judicial Magistrate (or through District Legal Aid Office, 16430) for Protection, Residence & Compensation Orders.'
    ],
    requiredDocuments: ['Medical injury report / OCC record', 'Nikahnama / ID card', 'Written petition detailing incidents'],
    officialReferences: [
      { title: 'Domestic Violence (Prevention and Protection) Act, 2010', url: 'http://bdlaws.minlaw.gov.bd/act-1052.html' },
      { title: 'National Legal Aid Services Organization (NLASO — 16430)', url: 'https://nlaso.gov.bd/' }
    ],
    relatedSpecialty: 'Domestic Violence',
    aiPrompt: 'How can a woman obtain a Protection Order and Residence Order under the Domestic Violence Act 2010 in Bangladesh?'
  },
  {
    id: 'term-dowry-2018',
    term: 'Dowry Prohibition (Joutuk Nirodh Ain)',
    bangla: 'যৌতুক নিরোধ আইন ২০১৮',
    category: "Women's Rights",
    citation: 'Sections 3, 4 & 6, Dowry Prohibition Act, 2018',
    definition: 'Strict criminal prohibition against demanding, giving, or taking dowry before, during, or after marriage—punishable by up to 5 years imprisonment and Tk 50,000 fine.',
    definitionBn: 'বিবাহের আগে, বিবাহের সময় বা বিবাহের পর যৌতুক দাবি করা, দেওয়া বা নেওয়া সম্পূর্ণ নিষিদ্ধ—যার শাস্তি সর্বোচ্চ ৫ বছর কারাদণ্ড এবং ৫০,০০০ টাকা জরিমানা।',
    simpleExplanation: 'Both demanding dowry (Sec 3) and giving/abetting dowry (Sec 4) are criminal offenses. Note that voluntary wedding gifts given to the bride or groom without demand are NOT considered dowry. Section 6 also punishes filing a proven malicious/false dowry case with up to 5 years imprisonment.',
    simpleExplanationBn: 'যৌতুক দাবি করা (ধারা ৩) এবং যৌতুক দেওয়া (ধারা ৪)—উভয়ই শাস্তিযোগ্য অপরাধ। তবে দাবি ছাড়া স্বেচ্ছায় দেওয়া উপহার যৌতুক হিসেবে গণ্য হয় না। পাশাপাশি ধারা ৬ অনুযায়ী মিথ্যা ও হয়রানিমূলক যৌতুক মামলা করলে ৫ বছর পর্যন্ত কারাদণ্ডের বিধান রয়েছে।',
    example: 'Six months after marriage, a husband’s family demands Tk 3 lakh to buy a shop and threatens divorce. The wife’s family preserves the call recordings and files a Section 3 complaint before the Judicial Magistrate Court.',
    exampleBn: 'বিয়ের ৬ মাস পর শ্বশুরবাড়ি থেকে ব্যবসার জন্য ৩ লাখ টাকা যৌতুক দাবি ও হুমকি দেওয়া হয়। ভুক্তভোগী কল রেকর্ড সংরক্ষণ করে জুডিশিয়াল ম্যাজিস্ট্রেট আদালতে ৩ ধারায় মামলা দায়ের করেন।',
    procedure: [
      'Preserve messages, call recordings, or witness accounts of any dowry demand.',
      'File a complaint directly in the Judicial Magistrate Court under Section 3 of the Dowry Prohibition Act, 2018 (or Thana FIR if accompanied by physical cruelty under Nari O Shishu Ain).',
      'Contact Helpline 109 or National Legal Aid 16430 if free legal representation is needed.'
    ],
    requiredDocuments: ['Nikahnama (Marriage certificate)', 'Evidence of demand (texts, witnesses, bank transfers)', 'Medical report (if assaulted)'],
    officialReferences: [
      { title: 'Dowry Prohibition Act, 2018 (Act XXXIX of 2018)', url: 'http://bdlaws.minlaw.gov.bd/act-1255.html' }
    ],
    relatedSpecialty: 'Domestic Violence',
    aiPrompt: 'What are the punishments and complaint procedures under the Dowry Prohibition Act 2018 in Bangladesh?'
  }
];

export const AWARENESS_ARTICLES = [
  {
    id: 'art-fundamental-rights',
    title: 'Your Fundamental Rights Under the Constitution of Bangladesh (Articles 26–47A)',
    bangla_title: 'বাংলাদেশের সংবিধান অনুযায়ী নাগরিকের মৌলিক অধিকারসমূহ (অনুচ্ছেদ ২৬–৪৭ক)',
    category: 'Constitutional Law',
    readTime: '6 min read',
    date: 'Nov 2026',
    author: 'Law_BD Constitutional Desk',
    excerpt: 'Every citizen of Bangladesh is guaranteed equality before law, protection of life and liberty, freedom of speech, and direct access to the High Court if rights are violated.',
    excerptBn: 'বাংলাদেশের প্রতিটি নাগরিকের জন্য আইনের দৃষ্টিতে সমতা, জীবন ও ব্যক্তিস্বাধীনতার নিরাপত্তা, বাকস্বাধীনতা এবং অধিকার লঙ্ঘনে সরাসরি হাইকোর্টে যাওয়ার সাংবিধানিক নিশ্চয়তা রয়েছে।',
    summary: 'Part III of the Constitution of the People’s Republic of Bangladesh is the supreme charter of citizen rights. Any government order or law that violates these rights is automatically void under Article 26.',
    summaryBn: 'গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধানের তৃতীয় ভাগ নাগরিকদের মৌলিক অধিকারের সর্বোচ্চ দলিল। অনুচ্ছেদ ২৬ অনুযায়ী মৌলিক অধিকারের সাথে অসামঞ্জস্যপূর্ণ যেকোনো আইন বাতিল বলে গণ্য হয়।',
    sections: [
      {
        heading: 'Equality & Non-Discrimination (Articles 27 & 28)',
        headingBn: 'সমতা ও বৈষম্যহীনতা (অনুচ্ছেদ ২৭ ও ২৮)',
        body: 'All citizens are equal before law and entitled to equal protection of law. The State cannot discriminate against any citizen solely on grounds of religion, race, caste, sex, or place of birth. Women have equal rights with men in all spheres of State and public life.',
        bodyBn: 'সকল নাগরিক আইনের দৃষ্টিতে সমান এবং সমান আশ্রয় লাভের অধিকারী। ধর্ম, গোষ্ঠী, বর্ণ, নারী-পুরুষ ভেদ বা জন্মস্থানের কারণে রাষ্ট্র কোনো নাগরিকের প্রতি বৈষম্য করতে পারবে না।'
      },
      {
        heading: 'Life, Personal Liberty & Safeguards on Arrest (Articles 31, 32 & 33)',
        headingBn: 'জীবন, ব্যক্তিস্বাধীনতা ও গ্রেপ্তার সুরক্ষা (অনুচ্ছেদ ৩১, ৩২ ও ৩৩)',
        body: 'No person can be deprived of life or personal liberty except in accordance with law. Any arrested person must be informed of the grounds of arrest, allowed to consult a lawyer of their choice, and produced before a Magistrate within 24 hours.',
        bodyBn: 'আইনানুগ প্রক্রিয়া ছাড়া কারো জীবন বা ব্যক্তিস্বাধীনতা হরণ করা যাবে না। গ্রেপ্তারকৃত ব্যক্তিকে অবশ্যই গ্রেপ্তারের কারণ জানাতে হবে, পছন্দের আইনজীবীর পরামর্শ নেওয়ার সুযোগ দিতে হবে এবং ২৪ ঘণ্টার মধ্যে ম্যাজিস্ট্রেটের সামনে হাজির করতে হবে।'
      },
      {
        heading: 'Freedom of Movement, Speech, Profession & Privacy (Articles 36–43)',
        headingBn: 'চলাফেরা, বাকস্বাধীনতা, পেশা ও গোপনীয়তার অধিকার (অনুচ্ছেদ ৩৬–৪৩)',
        body: 'Subject to reasonable legal restrictions, every citizen has the right to move freely across Bangladesh, express thoughts and opinions, practice any lawful profession or business, practice their religion, and enjoy privacy of home and correspondence.',
        bodyBn: 'আইনসঙ্গত যুক্তিসঙ্গত বাধানিষেধ সাপেক্ষে প্রত্যেক নাগরিকের স্বাধীনভাবে চলাফেরা, মতপ্রকাশ, বৈধ পেশা গ্রহণ, ধর্ম পালন এবং গৃহ ও যোগাযোগের গোপনীয়তা রক্ষার অধিকার রয়েছে।'
      },
      {
        heading: 'How to Enforce Your Rights (Articles 44 & 102)',
        headingBn: 'অধিকার লঙ্ঘিত হলে প্রতিকার (অনুচ্ছেদ ৪৪ ও ১০২)',
        body: 'Article 44 makes the right to move the High Court Division a fundamental right in itself. If any government official or public body violates your fundamental rights, an enrolled Supreme Court advocate can file a Writ Petition under Article 102 for immediate relief.',
        bodyBn: 'কোনো সরকারি সংস্থা বা কর্মকর্তা আপনার মৌলিক অধিকার লঙ্ঘন করলে সংবিধানের ৪৪ ও ১০২ অনুচ্ছেদ অনুযায়ী সরাসরি হাইকোর্ট বিভাগে রিট পিটিশন দায়ের করে দ্রুত প্রতিকার পাওয়া যায়।'
      }
    ],
    practicalExample: 'If a public university unfairly cancels a student’s admission without giving them a chance to be heard, the student can challenge the decision via an Article 102 Writ Petition on grounds of violation of Article 31 (right to fair legal treatment).',
    practicalExampleBn: 'কোনো সরকারি বিশ্ববিদ্যালয় আত্মপক্ষ সমর্থনের সুযোগ না দিয়ে অন্যায়ভাবে কোনো শিক্ষার্থীর ভর্তি বাতিল করলে, শিক্ষার্থী ৩১ অনুচ্ছেদ লঙ্ঘনের অভিযোগে ১০২ অনুচ্ছেদে হাইকোর্টে রিট করে প্রতিকার পেতে পারেন।',
    officialReferences: [
      { title: 'Constitution of the People’s Republic of Bangladesh (Part III)', url: 'http://bdlaws.minlaw.gov.bd/act-367.html' }
    ],
    relatedSpecialty: 'Constitutional Law',
    aiPrompt: 'Explain my fundamental constitutional rights in Bangladesh and when I can file an Article 102 Writ Petition.'
  },
  {
    id: 'art-police-arrest-rights',
    title: 'Police & Arrest Procedures in Bangladesh: What Every Citizen Must Know',
    bangla_title: 'পুলিশি জিজ্ঞাসাবাদ ও গ্রেপ্তার প্রক্রিয়া: প্রতিটি নাগরিকের যা জানা জরুরি',
    category: 'Criminal Law',
    readTime: '7 min read',
    date: 'Nov 2026',
    author: 'Law_BD Criminal Justice Board',
    excerpt: 'Know your exact rights during a police stop, search, or arrest—including warrant rules, the 24-hour Magistrate rule, and the Supreme Court’s landmark BLAST guidelines.',
    excerptBn: 'পুলিশের তল্লাশি, জিজ্ঞাসাবাদ বা গ্রেপ্তারের সময় ওয়ারেন্টের নিয়ম, ২৪ ঘণ্টার মধ্যে আদালতে হাজিরার বিধান এবং সুপ্রিম কোর্টের ব্লাস্ট নির্দেশনা সম্পর্কে বিস্তারিত জানুন।',
    summary: 'While police have legal duties to maintain law and order, Bangladesh law places strict boundaries on arrest and search powers to prevent harassment and unlawful detention.',
    summaryBn: 'আইনশৃঙ্খলা রক্ষায় পুলিশের ক্ষমতা থাকলেও নাগরিক হয়রানি রোধে বাংলাদেশের সংবিধান ও ফৌজদারি কার্যবিধিতে গ্রেপ্তার ও তল্লাশির সুনির্দিষ্ট সীমারেখা রয়েছে।',
    sections: [
      {
        heading: 'Right to Verify Officer Identity & Arrest Grounds',
        headingBn: 'পুলিশের পরিচয় ও গ্রেপ্তারের কারণ জানার অধিকার',
        body: 'Under the Supreme Court’s BLAST directives (55 DLR 363 / Appellate Division 2016), an arresting officer must disclose their identity and show their ID card if asked, immediately record a Memorandum of Arrest signed by a witness or family member, and inform the detainee why they are being arrested.',
        bodyBn: 'সুপ্রিম কোর্টের ব্লাস্ট নির্দেশনা অনুযায়ী গ্রেপ্তারকারী কর্মকর্তাকে পরিচয়পত্র দেখাতে হবে, সাক্ষী বা পরিবারের উপস্থিতিতে গ্রেপ্তার মেমো তৈরি করতে হবে এবং গ্রেপ্তারের সুনির্দিষ্ট কারণ জানাতে হবে।'
      },
      {
        heading: 'Right to Inform Family & Consult a Lawyer',
        headingBn: 'পরিবারকে জানানো ও আইনজীবীর পরামর্শ নেওয়ার অধিকার',
        body: 'Within 12 hours of arrest (or immediately where practicable), police must notify a relative or friend of the arrestee’s whereabouts. Article 33 guarantees the right to consult and be defended by a lawyer of your choice.',
        bodyBn: 'গ্রেপ্তারের সাথে সাথেই পরিবার বা ঘনিষ্ঠজনকে আটকের স্থান জানাতে হবে এবং সংবিধানের ৩৩ অনুচ্ছেদ অনুযায়ী পছন্দের আইনজীবীর সাথে কথা বলার সুযোগ দিতে হবে।'
      },
      {
        heading: 'Strict 24-Hour Rule & Search Safeguards',
        headingBn: '২৪ ঘণ্টার মধ্যে আদালতে হাজিরা ও তল্লাশির নিয়ম',
        body: 'Police must present any arrested person before the nearest Judicial Magistrate within 24 hours (excluding travel time). Under Section 103 CrPC, house searches require at least two respectable local witnesses and a signed seizure list (জব্দ তালিকা). Women may only be searched by a female officer with strict regard to decency.',
        bodyBn: 'যাতায়াতের সময় বাদে ২৪ ঘণ্টার মধ্যে আসামিকে ম্যাজিস্ট্রেট আদালতে হাজির করতেই হবে। বাসা তল্লাশির সময় ১০৩ ধারা অনুযায়ী দুইজন স্থানীয় নিরপেক্ষ সাক্ষী ও জব্দ তালিকা বাধ্যতামূলক। নারীর দেহ তল্লাশি কেবল নারী পুলিশ সদস্যই করতে পারবেন।'
      }
    ],
    practicalExample: 'If plainclothes officers approach your home at night without showing official ID cards or a warrant, you can politely ask for their Thana name and ID, call National Emergency 999 to verify the patrol, and notify a neighbor or family member.',
    practicalExampleBn: 'রাতে সাদা পোশাকে কেউ পরিচয়পত্র বা ওয়ারেন্ট ছাড়া বাসায় এলে শান্তভাবে থানার নাম ও আইডি দেখতে চান, ৯৯৯ নম্বরে কল করে পুলিশের পরিচয় যাচাই করুন এবং প্রতিবেশী ও পরিবারকে জানান।',
    officialReferences: [
      { title: 'Code of Criminal Procedure, 1898 (Sections 54, 61, 103, 167)', url: 'http://bdlaws.minlaw.gov.bd/act-75.html' },
      { title: 'Constitution of Bangladesh — Article 33', url: 'http://bdlaws.minlaw.gov.bd/act-367.html' }
    ],
    relatedSpecialty: 'Criminal Law',
    aiPrompt: 'What should I do step-by-step if a family member is arrested by police in Bangladesh?'
  },
  {
    id: 'art-womens-rights',
    title: 'Women’s Legal Rights in Bangladesh: Protection, Denmohur, Property & Workplace Safety',
    bangla_title: 'বাংলাদেশে নারীর আইনগত অধিকার: সুরক্ষা, দেনমোহর, সম্পত্তি ও কর্মক্ষেত্র নিরাপত্তা',
    category: "Women's Rights",
    readTime: '7 min read',
    date: 'Nov 2026',
    author: 'Law_BD Family & Gender Rights Desk',
    excerpt: 'A practical plain-language guide to women’s rights under Domestic Violence Act 2010, Dowry Prohibition Act 2018, Muslim Family Laws 1961, and High Court anti-harassment directives.',
    excerptBn: 'পারিবারিক সহিংসতা প্রতিরোধ আইন ২০১০, যৌতুক নিরোধ আইন ২০১৮, দেনমোহর ও কর্মক্ষেত্রে যৌন হয়রানি প্রতিরোধে হাইকোর্টের নির্দেশনা সম্পর্কে সহজ ভাষায় জানুন।',
    summary: 'Bangladesh provides strong statutory protections for women across marriage, inheritance, domestic safety, and workplace dignity—backed by free government legal aid via Helpline 16430.',
    summaryBn: 'বিবাহ, উত্তরাধিকার, পারিবারিক নিরাপত্তা এবং কর্মক্ষেত্রে মর্যাদা রক্ষায় বাংলাদেশে নারীদের জন্য শক্তিশালী আইন ও ১৬৪৩০ হেল্পলাইনের মাধ্যমে সম্পূর্ণ বিনামূল্যে সরকারি আইনি সহায়তা রয়েছে।',
    sections: [
      {
        heading: 'Protection Against Domestic Violence & Right to Residence',
        headingBn: 'পারিবারিক সহিংসতা থেকে সুরক্ষা ও বসবাসের অধিকার',
        body: 'Under the Domestic Violence (Prevention and Protection) Act, 2010, a woman facing physical, mental, or economic abuse can obtain an urgent Magistrate Protection Order and Residence Order—allowing her to stay safely in the shared home and receive monthly maintenance.',
        bodyBn: 'পারিবারিক সহিংসতা প্রতিরোধ আইন ২০১০ অনুযায়ী শারীরিক, মানসিক বা অর্থনৈতিক নির্যাতনের শিকার নারী ম্যাজিস্ট্রেট আদালত থেকে সুরক্ষা আদেশ, স্বামীর বাসায় থাকার অধিকার ও ভরণপোষণের আদেশ পেতে পারেন।'
      },
      {
        heading: 'Dower (Denmohur), Maintenance & Inheritance',
        headingBn: 'দেনমোহর, ভরণপোষণ ও পৈত্রিক সম্পত্তির অধিকার',
        body: 'Denmohur is a wife’s absolute debt and cannot be forcibly waived. During marriage and the 90-day Iddat period after divorce, the husband must pay maintenance, plus full child maintenance regardless of custody. Daughters hold legally guaranteed inheritance shares.',
        bodyBn: 'দেনমোহর স্ত্রীর অবিচ্ছেদ্য পাওনা। বিবাহিত অবস্থায় ও তালাকের পর ইদ্দতকালীন ভরণপোষণ এবং সন্তানের সম্পূর্ণ খরচ বাবাকে বহন করতে হয়। পাশাপাশি পৈত্রিক সম্পত্তিতে কন্যার অংশ আইনত নিশ্চিত।'
      },
      {
        heading: 'Workplace Safety & Anti-Harassment Directive (2009 HCD Ruling)',
        headingBn: 'কর্মক্ষেত্রে নিরাপত্তা ও যৌন হয়রানি প্রতিরোধ নির্দেশনা',
        body: 'Following the landmark 2009 High Court Division judgment, every office, factory, and educational institution in Bangladesh must maintain a 5-member Sexual Harassment Complaint Committee headed by a woman. Women workers are also entitled to 16 weeks paid maternity leave under the Labour Act 2006.',
        bodyBn: '২০০৯ সালের হাইকোর্টের নির্দেশনা অনুযায়ী প্রতিটি অফিস, কারখানা ও শিক্ষাপ্রতিষ্ঠানে নারী নেতৃত্বাধীন যৌন হয়রানি প্রতিরোধ কমিটি থাকা বাধ্যতামূলক। শ্রম আইন অনুযায়ী নারী কর্মীরা ১৬ সপ্তাহের সবেতন মাতৃত্বকালীন ছুটি পাওয়ার অধিকারী।'
      }
    ],
    practicalExample: 'If a woman’s salary is forcibly taken by in-laws or she is threatened with eviction, she can call Helpline 109 (Women & Children) or 16430 (National Legal Aid) to get a free government advocate and apply for an immediate Protection Order.',
    practicalExampleBn: 'কোনো নারীর বেতনের টাকা জোর করে নিয়ে নিলে বা বাসা থেকে বের করে দেওয়ার হুমকি দিলে তিনি ১০৯ বা ১৬৪৩০ (সরকারি আইনি সহায়তা) নম্বরে কল করে বিনামূল্যে আইনজীবী নিয়ে সুরক্ষা আদেশের আবেদন করতে পারেন।',
    officialReferences: [
      { title: 'Domestic Violence (Prevention and Protection) Act, 2010', url: 'http://bdlaws.minlaw.gov.bd/act-1052.html' },
      { title: 'Nari O Shishu Nirjatan Daman Ain, 2000', url: 'http://bdlaws.minlaw.gov.bd/act-835.html' },
      { title: 'National Legal Aid Services Organization (16430)', url: 'https://nlaso.gov.bd/' }
    ],
    relatedSpecialty: 'Domestic Violence',
    aiPrompt: 'What legal protections and free government helplines exist for women facing domestic abuse or dowry demands in Bangladesh?'
  },
  {
    id: 'art-child-protection',
    title: 'Child Protection, Juvenile Justice & Prevention of Child Marriage in Bangladesh',
    bangla_title: 'শিশু সুরক্ষা, শিশু আইন ও বাল্যবিবাহ প্রতিরোধ আইন',
    category: 'Human Rights',
    readTime: '5 min read',
    date: 'Nov 2026',
    author: 'Law_BD Child & Human Rights Unit',
    excerpt: 'Learn how the Children Act 2013 and Child Marriage Restraint Act 2017 protect minors under age 18 from abuse, hazardous labour, unlawful detention, and early marriage.',
    excerptBn: 'শিশু আইন ২০১৩ ও বাল্যবিবাহ নিরোধ আইন ২০১৭ কীভাবে ১৮ বছরের নিচের শিশুদের নির্যাতন, ঝুঁকিপূর্ণ শ্রম ও বাল্যবিবাহ থেকে সুরক্ষা দেয় তা জানুন।',
    summary: 'Under Bangladesh law, every person below 18 years of age is legally a child entitled to special protection, child-friendly courts, and emergency rescue via Child Helpline 1098.',
    summaryBn: 'বাংলাদেশের আইনে ১৮ বছরের কম বয়সী প্রত্যেক ব্যক্তি শিশু হিসেবে গণ্য এবং শিশু হেল্পলাইন ১০৯৮-এর মাধ্যমে জরুরি সুরক্ষা ও বিশেষ শিশু আদালতের অধিকারী।',
    sections: [
      {
        heading: 'Minimum Marriage Age & Reporting Child Marriage (2017 Act)',
        headingBn: 'বিবাহের ন্যূনতম বয়স ও বাল্যবিবাহ প্রতিরোধ (২০১৭ আইন)',
        body: 'The legal minimum age for marriage is 18 years for females and 21 years for males. Organizing, solemnizing, or participating in a child marriage is punishable by up to 2 years imprisonment or Tk 50,000–1,00,000 fine. Any citizen can stop a child marriage anonymously by calling 109, 1098, or 999.',
        bodyBn: 'আইনত মেয়ের বিয়ের ন্যূনতম বয়স ১৮ এবং ছেলের ২১ বছর। বাল্যবিবাহের আয়োজন বা রেজিস্ট্রি করলে সর্বোচ্চ ২ বছর কারাদণ্ড ও ১ লাখ টাকা পর্যন্ত জরিমানা হতে পারে। ১০৯, ১০৯৮ বা ৯৯৯ নম্বরে গোপনে কল করে যেকোনো নাগরিক বাল্যবিবাহ বন্ধ করতে পারেন।'
      },
      {
        heading: 'Child-Friendly Justice & Ban on Handcuffing Minors (Children Act 2013)',
        headingBn: 'শিশু-বান্ধব বিচার ও শিশুকে হাতকড়া নিষিদ্ধ (শিশু আইন ২০১৩)',
        body: 'Children in conflict with the law cannot be kept with adult prisoners, cannot be handcuffed, and must be tried strictly in dedicated Children’s Courts (শিশু আদালত) with a Child Affairs Police Officer and Probation Officer present.',
        bodyBn: 'আইনের সংস্পর্শে আসা কোনো শিশুকে প্রাপ্তবয়স্ক আসামির সাথে রাখা যাবে না, হাতকড়া পরানো সম্পূর্ণ নিষিদ্ধ এবং কেবল বিশেষ শিশু আদালতে প্রোবেশন কর্মকর্তার উপস্থিতিতে বিচার হতে হবে।'
      }
    ],
    practicalExample: 'A teacher learns that a 15-year-old student’s marriage has been arranged for the weekend. She calls Child Helpline 1098; the Upazila Nirbahi Officer (UNO) and local police intervene immediately to stop the marriage and secure a written undertaking from the parents.',
    practicalExampleBn: 'একজন শিক্ষক জানতে পারেন ১৫ বছর বয়সী এক ছাত্রীর বিয়ে ঠিক হয়েছে। তিনি শিশু হেল্পলাইন ১০৯৮-এ কল করলে ইউএনও ও পুলিশ তাৎক্ষণিক হস্তক্ষেপ করে বাল্যবিবাহ বন্ধ করেন।',
    officialReferences: [
      { title: 'The Children Act, 2013 (Act XXIV of 2013)', url: 'http://bdlaws.minlaw.gov.bd/act-1119.html' },
      { title: 'Child Marriage Restraint Act, 2017', url: 'http://bdlaws.minlaw.gov.bd/act-1207.html' }
    ],
    relatedSpecialty: 'Child Custody',
    aiPrompt: 'How can a citizen legally report child abuse or stop a child marriage in Bangladesh?'
  },
  {
    id: 'art-consumer-rights',
    title: 'Consumer Rights in Bangladesh: Stop Overcharging, Fake Products & Online Scams',
    bangla_title: 'বাংলাদেশে ভোক্তা অধিকার: অতিরিক্ত দাম, ভেজাল পণ্য ও অনলাইন প্রতারণার প্রতিকার',
    category: 'Consumer Rights',
    readTime: '5 min read',
    date: 'Nov 2026',
    author: 'Law_BD Consumer Protection Desk',
    excerpt: 'Discover how the Consumer Rights Protection Act 2009 empowers ordinary shoppers to file free complaints to DNCRP within 30 days—and earn 25% of the collected fine.',
    excerptBn: 'ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯ ব্যবহার করে কীভাবে ৩০ দিনের মধ্যে বিনামূল্যে অভিযোগ করবেন এবং জরিমানার ২৫% পুরস্কার পাবেন তা জানুন।',
    summary: 'Every buyer of goods or services—from groceries and medicines to hospitals, restaurants, and online e-commerce shops—is protected under the Consumer Rights Protection Act, 2009.',
    summaryBn: 'নিত্যপণ্য, ওষুধ, রেস্টুরেন্ট, হাসপাতাল থেকে শুরু করে অনলাইন শপিং—সকল ক্ষেত্রে ক্রেতারা ভোক্তা অধিকার সংরক্ষণ আইন ২০০৯-এর অধীনে সুরক্ষিত।',
    sections: [
      {
        heading: 'Common Violations You Can Report Immediately',
        headingBn: 'যেসব অনিয়মের বিরুদ্ধে তাৎক্ষণিক অভিযোগ করা যায়',
        body: 'Selling above printed Maximum Retail Price (MRP), selling expired medicines or food, failing to display price charts, cheating in weight/measurement, false advertising, or delivering defective products from an online store without promised refund.',
        bodyBn: 'গায়ের দামের (MRP) বেশি রাখা, মেয়াদোত্তীর্ণ খাদ্য বা ওষুধ বিক্রি, মূল্যতালিকা না টানানো, ওজনে কম দেওয়া, মিথ্যা বিজ্ঞাপন এবং অনলাইনে ত্রুটিপূর্ণ পণ্য দিয়ে টাকা ফেরত না দেওয়া।'
      },
      {
        heading: 'Fast Resolution & 25% Statutory Incentive (Section 76)',
        headingBn: 'দ্রুত নিষ্পত্তি ও জরিমানার ২৫% পুরস্কার (ধারা ৭৬)',
        body: 'File online via the DNCRP app or call 16121 within 30 days of the incident with a photo of the receipt. DNCRP officers summon the seller for an administrative hearing, impose fines up to Tk 50,000–2,00,000, and award 25% of the fine directly to you.',
        bodyBn: 'ঘটনার ৩০ দিনের মধ্যে রশিদের ছবিসহ ১৬১২১ নম্বরে কল বা ভোক্তা অধিকার ওয়েবসাইটে অভিযোগ করলে দ্রুত শুনানিতে ব্যবসায়ীকে জরিমানা করা হয় এবং জরিমানার ২৫% অভিযোগকারীকে প্রদান করা হয়।'
      }
    ],
    practicalExample: 'A pharmacy sells expired baby formula. The parent keeps the cash memo and takes a photo of the expiry date, submits a complaint on dncrp.gov.bd, and receives compensation plus 25% of the penalty after DNCRP’s hearing.',
    practicalExampleBn: 'একটি ফার্মেসি মেয়াদোত্তীর্ণ শিশুখাদ্য বিক্রি করে। অভিভাবক রশিদ ও মেয়াদের ছবিসহ ভোক্তা অধিকারে অভিযোগ করলে ফার্মেসিকে জরিমানা করা হয় এবং অভিভাবক জরিমানার ২৫% পান।',
    officialReferences: [
      { title: 'Consumer Rights Protection Act, 2009', url: 'http://bdlaws.minlaw.gov.bd/act-1015.html' },
      { title: 'DNCRP Official Complaint Portal (16121)', url: 'https://dncrp.gov.bd/' }
    ],
    relatedSpecialty: 'Civil Law',
    aiPrompt: 'How do I file a consumer rights complaint at DNCRP in Bangladesh and what proof is needed?'
  },
  {
    id: 'art-cyber-safety',
    title: 'Cyber Safety & Digital Harassment: How CID & Police Cyber Support Protect Citizens',
    bangla_title: 'সাইবার নিরাপত্তা ও অনলাইন হয়রানি: ভুক্তভোগীদের সুরক্ষায় পুলিশ ও আইনি প্রতিকার',
    category: 'Cybercrime',
    readTime: '6 min read',
    date: 'Nov 2026',
    author: 'Law_BD Cyber Safety Cell',
    excerpt: 'Practical steps for students, women, and families facing fake profiles, account hacking, intimate photo blackmail, or mobile financial scams.',
    excerptBn: 'ভুয়া আইডি, অ্যাকাউন্ট হ্যাকিং, গোপন ছবি দিয়ে ব্ল্যাকমেইল বা অনলাইন প্রতারণার শিকার হলে তাৎক্ষণিক করণীয় ও সরকারি সাইবার হেল্পলাইনসমূহ জানুন।',
    summary: 'You do not have to suffer online harassment in silence. Bangladesh Police operates dedicated, confidential cyber units that assist victims quickly without public exposure.',
    summaryBn: 'অনলাইন হয়রানির শিকার হলে নীরবে সহ্য করবেন না। বাংলাদেশ পুলিশের বিশেষায়িত সাইবার ইউনিটগুলো সম্পূর্ণ গোপনীয়তার সাথে ভুক্তভোগীদের দ্রুত আইনি সহায়তা দেয়।',
    sections: [
      {
        heading: 'Golden Rules of Digital Evidence Preservation',
        headingBn: 'ডিজিটাল প্রমাণ সংরক্ষণের সোনালি নিয়ম',
        body: 'Never delete threatening messages, never pay extortion money via bKash/Nagad, and do not immediately block the offender before copying their exact profile URL (facebook.com/...) and taking full-screen screenshots showing date and time.',
        bodyBn: 'কখনোই হুমকির চ্যাট মুছে ফেলবেন না, ব্ল্যাকমেইলারকে টাকা পাঠাবেন না এবং প্রোফাইল লিংক ও তারিখ-সময়সহ পূর্ণ স্ক্রিনশট নেওয়ার আগে আইডি ব্লক করবেন না।'
      },
      {
        heading: 'Official Confidential Cyber Helplines in Bangladesh',
        headingBn: 'বাংলাদেশের সরকারি সাইবার সহায়তা নম্বরসমূহ',
        body: 'Women victims can message the official "Police Cyber Support for Women - PCSW" Facebook page or call 01320-000888 (24/7). All citizens can contact CID Cyber Police Centre at 01320-010148 or report to DMP Cyber Crime Investigation Division.',
        bodyBn: 'নারীরা গোপনে Police Cyber Support for Women (PCSW) হটলাইন ০১৩২০-০০০৮৮৮ নম্বরে এবং যেকোনো নাগরিক সিআইডি সাইবার পুলিশ সেন্টার ০১৩২০-০১০১৪৮ নম্বরে যোগাযোগ করতে পারেন।'
      }
    ],
    practicalExample: 'Someone hacks an undergraduate student’s Facebook account and messages her friends asking for money. She takes screenshots of the fake requests, collects the scammer’s Nagad number, files a GD at her local Thana, and reports to PCSW (01320-000888) to trace the hacker.',
    practicalExampleBn: 'হ্যাকার এক শিক্ষার্থীর ফেসবুক আইডি দখল করে বন্ধুদের কাছে টাকা চায়। তিনি স্ক্রিনশট ও হ্যাকারের নগদ নম্বর নিয়ে থানায় জিডি করেন এবং PCSW-এ অভিযোগ করে দ্রুত প্রতিকার পান।',
    officialReferences: [
      { title: 'CID Cyber Police Centre', url: 'https://www.cid.gov.bd/' },
      { title: 'Pornography Control Act, 2012', url: 'http://bdlaws.minlaw.gov.bd/act-1091.html' }
    ],
    relatedSpecialty: 'Cybercrime',
    aiPrompt: 'Someone created a fake profile and is blackmailing me online in Bangladesh. What exact steps should I take?'
  },
  {
    id: 'art-land-crime-2023',
    title: 'Land Crime Prevention & Redress Act 2023: Protecting Your Land Against Grabbers',
    bangla_title: 'ভূমি অপরাধ প্রতিরোধ ও প্রতিকার আইন ২০২৩: জমি দখল ও জাল দলিল প্রতিরোধ',
    category: 'Land & Property',
    readTime: '6 min read',
    date: 'Nov 2026',
    author: 'Law_BD Property Law Editorial',
    excerpt: 'Under the landmark 2023 law, land grabbing and fake deeds are now non-bailable crimes with up to 7 years prison and fast possession recovery via Executive Magistrate.',
    excerptBn: '২০২৩ সালের যুগান্তকারী ভূমি অপরাধ আইনে অবৈধ দখল ও জাল দলিল এখন জামিন-অযোগ্য অপরাধ—৭ বছর পর্যন্ত শাস্তি ও নির্বাহী ম্যাজিস্ট্রেটের মাধ্যমে দ্রুত দখল উদ্ধারের উপায় জানুন।',
    summary: 'The Land Crime Prevention and Redress Act, 2023 transformed land protection in Bangladesh by adding swift criminal accountability alongside traditional civil title suits.',
    summaryBn: 'ভূমি অপরাধ প্রতিরোধ ও প্রতিকার আইন ২০২৩ সাধারণ মানুষের জমি রক্ষায় দ্রুত ফৌজদারি বিচার ও দখল পুনরুদ্ধারের কার্যকর পথ তৈরি করেছে।',
    sections: [
      {
        heading: 'Key Offences Punishable Under the 2023 Act',
        headingBn: '২০২৩ সালের আইনে শাস্তিযোগ্য প্রধান অপরাধসমূহ',
        body: 'Creating forged deeds (Sec 4), selling more land than owned or selling someone else’s land (Sec 5–6), forcefully grabbing or obstructing lawful possession (Sec 7), and tampering with boundary pillars—carrying 2 to 7 years imprisonment and heavy fines.',
        bodyBn: 'জাল দলিল তৈরি (ধারা ৪), নিজের মালিকানার চেয়ে বেশি জমি বিক্রি (ধারা ৫–৬), জোরপূর্বক দখল (ধারা ৭) এবং সীমানা পিলার অপসারণ—যার শাস্তি ২ থেকে ৭ বছর কারাদণ্ড ও অর্থদণ্ড।'
      },
      {
        heading: 'Smart Preventive Checklist for Every Landowner',
        headingBn: 'জমির মালিকদের জন্য জরুরি সতর্কতামূলক করণীয়',
        body: 'Always complete e-Mutation (mutation.land.gov.bd), pay annual Land Development Tax (ldtax.gov.bd) online, keep certified copies of CS/SA/RS/BS Khatians, and verify deeds at the Sub-Registry office before purchasing.',
        bodyBn: 'অবশ্যই ই-নামজারি সম্পন্ন করুন, প্রতি বছর অনলাইনে ভূমি উন্নয়ন কর (ldtax.gov.bd) পরিশোধ করুন এবং জমি কেনার আগে সাব-রেজিস্ট্রি অফিসে মূল বালাম যাচাই করুন।'
      }
    ],
    practicalExample: 'An owner living in Dhaka checks ldtax.gov.bd annually and keeps his mutated BS Khatian updated. When an encroacher attempts to occupy his village plot, his up-to-date digital records enable immediate Executive Magistrate action under Section 8.',
    practicalExampleBn: 'ঢাকায় বসবাসরত এক মালিক নিয়মিত অনলাইনে খাজনা ও বিএস খতিয়ান হালনাগাদ রাখেন। গ্রামে তাঁর জমি দখলের চেষ্টা হলে হালনাগাদ কাগজপত্র দেখিয়েই তিনি ৮ ধারায় দ্রুত প্রতিকার পান।',
    officialReferences: [
      { title: 'Ministry of Land — Smart Land Services Portal', url: 'https://land.gov.bd/' },
      { title: 'Online Land Development Tax (LDTax)', url: 'https://ldtax.gov.bd/' }
    ],
    relatedSpecialty: 'Land Crime Act 2023',
    aiPrompt: 'Someone is trying to grab my family land using a fake deed in Bangladesh. How do I use the Land Crime Act 2023?'
  },
  {
    id: 'art-labour-rights',
    title: 'Workplace & Worker Rights Under Bangladesh Labour Act, 2006',
    bangla_title: 'বাংলাদেশ শ্রম আইন ২০০৬: কর্মক্ষেত্র, বেতন ও ছাঁটাই সংক্রান্ত অধিকার',
    category: 'Labour Law',
    readTime: '6 min read',
    date: 'Nov 2026',
    author: 'Law_BD Employment Law Desk',
    excerpt: 'Understand mandatory appointment letters, 7-working-day salary payment deadlines, maternity leave, notice pay, and how to claim unpaid dues at DIFE or Labour Court.',
    excerptBn: 'নিয়োগপত্র, ৭ কর্মদিবসের মধ্যে বেতন পরিশোধ, মাতৃত্বকালীন ছুটি, ছাঁটাই সুবিধা এবং শ্রম আদালতে বকেয়া আদায়ের নিয়ম জানুন।',
    summary: 'Every worker in factories, shops, commercial establishments, and private offices covered under the Bangladesh Labour Act, 2006 has enforceable rights to fair wages, safe conditions, and lawful termination procedures.',
    summaryBn: 'কারখানা, দোকান ও বাণিজ্যিক প্রতিষ্ঠানে কর্মরত প্রত্যেক শ্রমিক ও কর্মচারীর ন্যায্য মজুরি, নিরাপদ কর্মপরিবেশ এবং আইনসম্মত চাকরি বিধি পাওয়ার অধিকার রয়েছে।',
    sections: [
      {
        heading: 'Appointment Letter, Salary Deadline & Overtime',
        headingBn: 'নিয়োগপত্র, বেতন পরিশোধের সময়সীমা ও ওভারটাইম',
        body: 'Employers must issue a written Appointment Letter and photo ID card (Sec 5). Monthly wages MUST be paid within 7 working days after the wage period ends (Sec 123). Standard hours are 8 hours/day (48 hours/week), with overtime paid at double the basic rate.',
        bodyBn: 'প্রতিটি কর্মীকে লিখিত নিয়োগপত্র ও পরিচয়পত্র দিতে হবে (ধারা ৫)। মাস শেষ হওয়ার ৭ কর্মদিবসের মধ্যে বেতন পরিশোধ বাধ্যতামূলক (ধারা ১২৩)। ওভারটাইমের ক্ষেত্রে মূল মজুরির দ্বিগুণ হারে ভাতা প্রাপ্য।'
      },
      {
        heading: 'Maternity Benefits & Unlawful Dismissal Remedies',
        headingBn: 'মাতৃত্বকালীন সুবিধা ও অন্যায় বরখাস্তের প্রতিকার',
        body: 'Eligible female workers receive 16 weeks (8 weeks pre-delivery + 8 weeks post-delivery) fully paid maternity leave. If terminated unfairly, workers can send a Section 33 grievance within 30 days and call DIFE’s free Labour Helpline 16357.',
        bodyBn: 'যোগ্য নারী কর্মীরা ১৬ সপ্তাহের সবেতন মাতৃত্বকালীন ছুটি পান। অন্যায়ভাবে চাকরিচ্যুত হলে ৩০ দিনের মধ্যে ৩৩ ধারায় লিখিত অভিযোগ এবং শ্রম হেল্পলাইন ১৬৩৫৭-এ অভিযোগ করা যায়।'
      }
    ],
    practicalExample: 'A commercial firm withholds 2 months salary from 12 employees. The workers keep copies of their appointment letters and attendance records, complain to DIFE Helpline 16357, and recover their unpaid wages through conciliation.',
    practicalExampleBn: 'একটি প্রতিষ্ঠান ১২ জন কর্মীর ২ মাসের বেতন আটকে রাখে। কর্মীরা নিয়োগপত্র ও হাজিরার প্রমাণসহ শ্রম হেল্পলাইন ১৬৩৫৭-এ অভিযোগ করে সমঝোতার মাধ্যমে বকেয়া বেতন আদায় করেন।',
    officialReferences: [
      { title: 'Bangladesh Labour Act, 2006', url: 'http://bdlaws.minlaw.gov.bd/act-952.html' },
      { title: 'DIFE Labour Helpline (16357)', url: 'https://dife.gov.bd/' }
    ],
    relatedSpecialty: 'Labour & Workplace',
    aiPrompt: 'My employer has not paid my salary for 2 months in Bangladesh. What legal action can I take under Labour Act 2006?'
  },
  {
    id: 'art-cheque-138',
    title: 'Cheque Dishonour (Section 138 NI Act): Never Miss the 30-30-30 Day Rule',
    bangla_title: 'চেক ডিজঅনার মামলা (ধারা ১৩৮): ৩০-৩০-৩০ দিনের সময়সীমা কেন জরুরি?',
    category: 'Civil Law',
    readTime: '5 min read',
    date: 'Oct 2026',
    author: 'Law_BD Commercial Review',
    excerpt: 'Missing even one day in the Section 138 statutory timeline can permanently bar criminal cheque recovery. Learn how to protect your money step by step.',
    excerptBn: 'চেক বাউন্স হলে ১ দিন দেরি হলেও ফৌজদারি মামলা করার সুযোগ নষ্ট হতে পারে। ১৩৮ ধারার ৩০-৩০-৩০ নিয়ম সঠিকভাবে জানুন।',
    summary: 'Section 138 of the Negotiable Instruments Act, 1881 is one of the most widely used commercial recovery laws in Bangladesh—with strict, non-extendable statutory deadlines.',
    summaryBn: 'ব্যবসায়িক ও ব্যক্তিগত পাওনা আদায়ে হস্তান্তরযোগ্য দলিল আইন ১৮৮১-এর ১৩৮ ধারা অত্যন্ত কার্যকর, তবে এর সময়সীমা এক দিনও বাড়ানো যায় না।',
    sections: [
      {
        heading: 'The Strict 30-30-30 Day Statutory Formula',
        headingBn: 'কঠোর ৩০-৩০-৩০ দিনের আইনি সময়সীমা',
        body: 'Step A: Deposit the cheque within 6 months of its date. Step B: Within 30 days of receiving the bank’s Dishonour Memo, send a registered legal notice via an advocate. Step C: Wait 30 clear days from the drawer’s receipt of notice. Step D: If unpaid, file a CR Case in the Magistrate Court within the next 30 days.',
        bodyBn: '১) চেকের তারিখের ৬ মাসের মধ্যে ব্যাংকে জমা দিন। ২) বাউন্স মেমো পাওয়ার ৩০ দিনের মধ্যে আইনজীবীর মাধ্যমে লিগ্যাল নোটিশ পাঠান। ৩) নোটিশ পাওয়ার পর ৩০ দিন অপেক্ষা করুন। ৪) টাকা না দিলে পরবর্তী ৩০ দিনের মধ্যে ম্যাজিস্ট্রেট আদালতে মামলা করুন।'
      },
      {
        heading: 'Penalties & Compensation',
        headingBn: 'শাস্তি ও ক্ষতিপূরণ',
        body: 'Upon conviction, the court can sentence the drawer to up to 1 year imprisonment and/or impose a fine up to three times the cheque value, from which the complainant recovers their due amount.',
        bodyBn: 'অপরাধ প্রমাণিত হলে আসামির সর্বোচ্চ ১ বছর কারাদণ্ড এবং চেকের টাকার তিন গুণ পর্যন্ত অর্থদণ্ড হতে পারে, যা থেকে বাদী তাঁর পাওনা ফেরত পান।'
      }
    ],
    practicalExample: 'A wholesaler holds a Tk 3 lakh cheque dated January 10. It bounces on February 5. He immediately visits a lawyer on February 10 to send the Section 138 notice—well before the March 7 deadline—preserving his full right to recover the funds.',
    practicalExampleBn: 'এক পাইকারি ব্যবসায়ীর ৩ লাখ টাকার চেক ৫ ফেব্রুয়ারি বাউন্স হয়। তিনি ১০ ফেব্রুয়ারির মধ্যেই আইনজীবীর মাধ্যমে নোটিশ পাঠিয়ে ৩০ দিনের সময়সীমা রক্ষা করেন।',
    officialReferences: [
      { title: 'The Negotiable Instruments Act, 1881 — Section 138', url: 'http://bdlaws.minlaw.gov.bd/act-46.html' }
    ],
    relatedSpecialty: 'Cheque Dishonour',
    aiPrompt: 'My cheque bounced yesterday in Bangladesh. Walk me through the exact Section 138 deadlines and notice format.'
  },
  {
    id: 'art-citizen-responsibilities',
    title: 'Everyday Legal Responsibilities of Citizens in Bangladesh',
    bangla_title: 'বাংলাদেশের নাগরিকদের দৈনন্দিন আইনগত দায়িত্ব ও কর্তব্য',
    category: 'Family Law',
    readTime: '5 min read',
    date: 'Nov 2026',
    author: 'Law_BD Civic Education Desk',
    excerpt: 'Rights go hand-in-hand with civic duties: marriage & birth registration, written rental agreements, traffic compliance, tax honesty, and safeguarding public property.',
    excerptBn: 'অধিকারের পাশাপাশি প্রতিটি নাগরিকের কিছু মৌলিক আইনগত দায়িত্ব রয়েছে—বিবাহ ও জন্ম নিবন্ধন, বাড়িভাড়া চুক্তি, ট্রাফিক আইন ও সঠিক প্রমাণ সংরক্ষণ।',
    summary: 'Most common legal troubles in Bangladesh—lost property claims, unregistered marriages, tenant evictions, or road penalties—can be prevented by following simple everyday legal responsibilities.',
    summaryBn: 'দৈনন্দিন জীবনে কয়েকটি সহজ আইনগত দায়িত্ব পালন করলে জমিজমা, বিবাহ, বাড়িভাড়া ও লেনদেন সংক্রান্ত বেশিরভাগ জটিলতা আগেই এড়ানো সম্ভব।',
    sections: [
      {
        heading: 'Register Marriages, Births & Land Transactions Properly',
        headingBn: 'বিবাহ, জন্ম ও জমি ক্রয় সঠিকভাবে নিবন্ধন করুন',
        body: 'Always register marriages with a licensed Kazi and keep a certified Kabinnama copy. Register every child’s birth within 45 days. Never buy land or pay large loans purely on verbal trust—use written agreements and registered deeds.',
        bodyBn: 'সর্বদা সরকারি লাইসেন্সপ্রাপ্ত কাজির মাধ্যমে বিবাহ নিবন্ধন করে কাবিননামা সংরক্ষণ করুন। শিশুর ৪৫ দিনের মধ্যে জন্মনিবন্ধন করুন। কখনোই মৌখিক বিশ্বাসে বড় আর্থিক লেনদেন বা জমি ক্রয় করবেন না।'
      },
      {
        heading: 'Tenant-Landlord Agreements & Road Safety',
        headingBn: 'বাড়িভাড়া চুক্তি ও সড়ক নিরাপত্তা আইন',
        body: 'Under the Premises Rent Control Act, 1991, both landlords and tenants should sign a written rental agreement and exchange monthly rent receipts. On the road, carry a valid driving license, helmet, and vehicle fitness under the Road Transport Act, 2018.',
        bodyBn: 'বাড়িভাড়া নিয়ন্ত্রণ আইন ১৯৯১ অনুযায়ী লিখিত চুক্তি ও প্রতি মাসের ভাড়ার রশিদ নেওয়া উভয় পক্ষের জন্য নিরাপদ। পাশাপাশি সড়ক পরিবহন আইন ২০১৮ মেনে বৈধ লাইসেন্স ও হেলমেট ব্যবহার করুন।'
      }
    ],
    practicalExample: 'A tenant in Dhanmondi keeps a signed rental agreement and monthly rent receipts. When the landlord tries to unlawfully retain his 2-month security deposit without cause, the written agreement helps resolve the dispute smoothly.',
    practicalExampleBn: 'ধানমন্ডির এক ভাড়াটিয়া লিখিত চুক্তি ও ভাড়ার রশিদ সংরক্ষণ করায় বাসা ছাড়ার সময় বাড়িওয়ালা অন্যায়ভাবে অগ্রিম জামানত আটকে রাখতে পারেননি।',
    officialReferences: [
      { title: 'Constitution of Bangladesh — Article 21 (Duties of Citizens)', url: 'http://bdlaws.minlaw.gov.bd/act-367.html' },
      { title: 'Premises Rent Control Act, 1991', url: 'http://bdlaws.minlaw.gov.bd/act-747.html' }
    ],
    relatedSpecialty: 'Civil Law',
    aiPrompt: 'What are the legal rights and responsibilities of a tenant and landlord under Bangladesh law?'
  }
];

export const AWARENESS_GUIDES = [
  {
    id: 'guide-fir-gd',
    title: 'Step-by-Step Guide: How to File an FIR or General Diary (GD) in Bangladesh',
    bangla_title: 'ধাপে ধাপে গাইড: থানায় এজাহার (FIR) ও সাধারণ ডায়েরি (GD) করার সম্পূর্ণ নিয়ম',
    category: 'Criminal Law',
    difficulty: 'Essential',
    estimatedTime: '30–60 mins',
    summary: 'Know when to file a GD versus an FIR, how to submit an Online GD from your phone, and what legal steps to take if a police station refuses to record your FIR.',
    summaryBn: 'কখন জিডি এবং কখন এজাহার করবেন, ঘরে বসে কীভাবে অনলাইন জিডি করবেন এবং থানা মামলা না নিলে কী করবেন তার সম্পূর্ণ ধাপে ধাপে নির্দেশিকা।',
    whenToUse: 'Use a GD for lost documents (NID, passport, phone, certificates) or security threats. Use an FIR for serious crimes (theft, assault, fraud, robbery, kidnapping).',
    whenToUseBn: 'কাগজপত্র বা মোবাইল হারানো কিংবা হুমকির ক্ষেত্রে জিডি করুন। চুরি, হামলা, প্রতারণা, ডাকাতি বা অপহরণের মতো গুরুতর অপরাধে এজাহার (FIR) করুন।',
    steps: [
      {
        title: 'Prepare Clear Written Facts',
        titleBn: 'ঘটনার স্পষ্ট লিখিত বিবরণ তৈরি করুন',
        desc: 'Write the exact date, time, location, what happened in chronological order, names/descriptions of accused (if known), and names of eyewitnesses. Keep it factual and concise.',
        descBn: 'ঘটনার তারিখ, সময়, স্থান, ধারাবাহিক বিবরণ, অভিযুক্তের নাম বা বর্ণনা (জানা থাকলে) এবং সাক্ষীদের নাম স্পষ্টভাবে লিখুন।'
      },
      {
        title: 'For Lost Items: Use Online GD (gd.police.gov.bd)',
        titleBn: 'হারানো বা প্রাপ্তির ক্ষেত্রে অনলাইন জিডি ব্যবহার করুন',
        desc: 'Download the Bangladesh Police "Online GD" app or visit gd.police.gov.bd, verify with your NID and mobile number, upload item details, and receive a digitally verified GD tracking copy without visiting the Thana.',
        descBn: 'বাংলাদেশ পুলিশের Online GD অ্যাপ বা gd.police.gov.bd-এ এনআইডি ও মোবাইল নম্বর দিয়ে তথ্য জমা দিলে থানায় না গিয়েই ডিজিটাল জিডি কপি পাওয়া যায়।'
      },
      {
        title: 'For Serious Crimes: Submit Written FIR at Local Thana',
        titleBn: 'গুরুতর অপরাধে স্থানীয় থানায় লিখিত এজাহার জমা দিন',
        desc: 'Go to the Police Station covering the incident area. Hand your written complaint to the Duty Officer / Officer-in-Charge (OC). Police are legally bound under Section 154 CrPC to register cognizable offences without charging any fee.',
        descBn: 'ঘটনাস্থলের অধীনস্থ থানায় ডিউটি অফিসার বা ওসির কাছে লিখিত অভিযোগ দিন। ফৌজদারি কার্যবিধির ১৫৪ ধারা অনুযায়ী আমলযোগ্য অপরাধে বিনা ফিতে মামলা নেওয়া পুলিশের বাধ্যতামূলক দায়িত্ব।'
      },
      {
        title: 'Collect Your Free Stamped Copy & Case Number',
        titleBn: 'বিনামূল্যে সিলযুক্ত কপি ও মামলার নম্বর সংগ্রহ করুন',
        desc: 'Read the recorded FIR carefully before signing. Always collect your free copy showing the FIR/GD number, date, and Investigating Officer’s name and phone number.',
        descBn: 'স্বাক্ষরের আগে এজাহারটি পড়ে নিন এবং অবশ্যই মামলার নম্বর, তারিখ ও তদন্ত কর্মকর্তার নামসহ বিনামূল্যে একটি কপি সংগ্রহ করুন।'
      },
      {
        title: 'If Police Refuse to Record Your FIR',
        titleBn: 'থানা এজাহার নিতে অস্বীকার করলে যা করবেন',
        desc: 'Do not give up: (1) Submit a written complaint to the District Superintendent of Police (SP) or Deputy Commissioner (DC Police), OR (2) Consult an advocate and file a direct CR Case before the Cognizance Magistrate Court under Section 200 CrPC.',
        descBn: '১) জেলার পুলিশ সুপার (SP) বা ডিসি বরাবর লিখিত অভিযোগ দিন, অথবা ২) আইনজীবীর মাধ্যমে সরাসরি ম্যাজিস্ট্রেট আদালতে ফৌজদারি কার্যবিধির ২০০ ধারায় নালিশি মামলা (CR Case) করুন।'
      }
    ],
    requiredDocuments: [
      'Original National ID (NID) and 1 photocopy',
      'Two copies of your signed written complaint',
      'Supporting proof (medical injury report, receipts, IMEI number, CCTV clips, photos)'
    ],
    practicalExample: 'When a shopkeeper’s delivery van is robbed near Tongi, he notes the time, stolen inventory value, and driver’s injury certificate, files an FIR at Tongi West Police Station, and keeps the official stamped FIR copy for both police follow-up and insurance.',
    practicalExampleBn: 'টঙ্গীর কাছে একটি ডেলিভারি ভ্যানে ছিনতাই হলে ব্যবসায়ী মালামালের তালিকা ও চালকের মেডিকেল রিপোর্টসহ টঙ্গী পশ্চিম থানায় এজাহার দায়ের করেন এবং সিলযুক্ত কপি সংরক্ষণ করেন।',
    officialReferences: [
      { title: 'Bangladesh Police Online GD Portal', url: 'https://gd.police.gov.bd/' },
      { title: 'Code of Criminal Procedure, 1898 — Section 154 & 200', url: 'http://bdlaws.minlaw.gov.bd/act-75.html' }
    ],
    relatedSpecialty: 'Criminal Law',
    aiPrompt: 'Guide me step-by-step on filing an FIR at a police station in Bangladesh and what to do if the OC refuses.'
  },
  {
    id: 'guide-cybercrime',
    title: 'Step-by-Step Guide: How to Report Cybercrime, Online Blackmail & Hacking',
    bangla_title: 'ধাপে ধাপে গাইড: সাইবার অপরাধ, ব্ল্যাকমেইল ও অ্যাকাউন্ট হ্যাকিংয়ের অভিযোগ করার নিয়ম',
    category: 'Cybercrime',
    difficulty: 'Urgent',
    estimatedTime: '20–45 mins',
    summary: 'Immediate evidence preservation checklist and exact official channels to report online harassment, fake accounts, leaked photos, and MFS scams confidentially.',
    summaryBn: 'অনলাইন হয়রানি, ভুয়া আইডি, ছবি ফাঁসের হুমকি বা মোবাইল ব্যাংকিং প্রতারণার প্রমাণ সংরক্ষণ ও গোপনে পুলিশের সাইবার ইউনিটে অভিযোগ করার পদ্ধতি।',
    whenToUse: 'Use immediately when facing Facebook/WhatsApp hacking, photo/video blackmail, fake profiles, cyberbullying, or online payment scams.',
    whenToUseBn: 'ফেসবুক বা হোয়াটসঅ্যাপ হ্যাকিং, ব্যক্তিগত ছবি দিয়ে ব্ল্যাকমেইল, ভুয়া আইডি বা অনলাইন আর্থিক প্রতারণার শিকার হলে তাৎক্ষণিক এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Do NOT Panic, Pay Money, or Delete Chats',
        titleBn: 'আতঙ্কিত হবেন না, টাকা দেবেন না এবং চ্যাট মুছবেন না',
        desc: 'Paying blackmailers only increases demands. Keep all messages, call records, and threatening profiles intact until evidence is saved.',
        descBn: 'ব্ল্যাকমেইলারকে টাকা দিলে দাবি আরও বাড়ে। প্রমাণ সংরক্ষণের আগে কোনো চ্যাট, কল লগ বা পোস্ট মুছে ফেলবেন না।'
      },
      {
        title: 'Capture Court-Ready Digital Evidence',
        titleBn: 'আদালতগ্রাহ্য ডিজিটাল প্রমাণ সংরক্ষণ করুন',
        desc: 'Copy exact profile/post URLs (not just screenshots of names), take unedited full-screen screenshots showing timestamps, and save any bKash/Nagad/phone numbers used by the offender.',
        descBn: 'শুধু নাম নয়, প্রোফাইল ও পোস্টের মূল URL লিংক কপি করুন; তারিখ-সময়সহ পূর্ণ স্ক্রিনশট নিন এবং অপরাধীর ফোন বা বিকাশ/নগদ নম্বর সংরক্ষণ করুন।'
      },
      {
        title: 'Contact Dedicated Police Cyber Helplines',
        titleBn: 'পুলিশের বিশেষায়িত সাইবার হেল্পলাইনে যোগাযোগ করুন',
        desc: 'Women victims: Contact Police Cyber Support for Women (PCSW) at 01320-000888 or cybersupport.women@police.gov.bd. All citizens: Call CID Cyber Police Centre at 01320-010148 or email cyber@police.gov.bd.',
        descBn: 'নারী ভুক্তভোগীরা PCSW হটলাইন ০১৩২০-০০০৮৮৮ নম্বরে এবং যেকোনো নাগরিক সিআইডি সাইবার পুলিশ সেন্টার ০১৩২০-০১০১৪৮ নম্বরে কল বা মেসেজ করুন।'
      },
      {
        title: 'File a Local Thana GD / FIR or Cyber Tribunal Case',
        titleBn: 'থানায় জিডি/মামলা বা সাইবার ট্রাইব্যুনালে অভিযোগ করুন',
        desc: 'Submit your printed screenshots, URLs, and written complaint at your local Thana (or directly before the Cyber Tribunal in your division with an advocate).',
        descBn: 'প্রিন্ট করা স্ক্রিনশট, ইউআরএল ও লিখিত অভিযোগসহ থানায় জিডি/এজাহার করুন অথবা আইনজীবীর মাধ্যমে বিভাগীয় সাইবার ট্রাইব্যুনালে মামলা দায়ের করুন।'
      }
    ],
    requiredDocuments: [
      'Printed & digital screenshots with dates/timestamps',
      'Exact URLs of fake profiles/posts/videos',
      'Offender phone numbers or bKash/Nagad TrxIDs',
      'Applicant’s NID copy'
    ],
    practicalExample: 'A young professional discovers someone created a fake Instagram profile using her photos. She copies the profile link, saves screenshots, emails PCSW (cybersupport.women@police.gov.bd), and files an online GD—getting the fake account taken down and traced.',
    practicalExampleBn: 'একজন তরুণীর ছবি দিয়ে ভুয়া ইনস্টাগ্রাম অ্যাকাউন্ট খোলা হলে তিনি প্রোফাইল লিংক ও স্ক্রিনশটসহ PCSW-এ অভিযোগ ও থানায় জিডি করে আইডিটি বন্ধ ও অপরাধীকে শনাক্ত করেন।',
    officialReferences: [
      { title: 'CID Cyber Police Centre (01320-010148)', url: 'https://www.cid.gov.bd/' },
      { title: 'Bangladesh Police Cyber Portal', url: 'https://www.police.gov.bd/' }
    ],
    relatedSpecialty: 'Cybercrime',
    aiPrompt: 'Walk me through reporting a cybercrime and online harassment case in Bangladesh step by step.'
  },
  {
    id: 'guide-land-disputes',
    title: 'Step-by-Step Guide: Handling Land Disputes, Fake Deeds & Illegal Possession',
    bangla_title: 'ধাপে ধাপে গাইড: জমি বিরোধ, জাল দলিল ও অবৈধ দখল মোকাবিলার আইনি উপায়',
    category: 'Land & Property',
    difficulty: 'Detailed',
    estimatedTime: '1–4 weeks (initial remedy)',
    summary: 'How to verify land ownership, stop encroachment using an urgent Civil Injunction, and recover possession swiftly under the Land Crime Prevention and Redress Act, 2023.',
    summaryBn: 'জমির কাগজ যাচাই, অস্থায়ী নিষেধাজ্ঞার মাধ্যমে দখল প্রতিরোধ এবং ভূমি অপরাধ আইন ২০২৩-এর অধীনে দ্রুত দখল পুনরুদ্ধারের ধাপে ধাপে নিয়ম।',
    whenToUse: 'Use when someone encroaches on your boundary, builds illegally on your land, creates a forged deed, or refuses to hand over purchased/inherited land.',
    whenToUseBn: 'কেউ জমির সীমানা দখল করলে, অবৈধ স্থাপনা নির্মাণ করলে, জাল দলিল তৈরি করলে বা পৈত্রিক জমি দখল করে রাখলে এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Assemble & Verify Your Complete Chain of Title',
        titleBn: 'মালিকানার সম্পূর্ণ ধারাবাহিক কাগজপত্র যাচাই করুন',
        desc: 'Collect your registered Deed, previous Via-Deeds, CS/SA/RS/BS Khatians (verify on eporcha.gov.bd), mutated Khatian, and up-to-date Land Tax (Khajna) receipt.',
        descBn: 'মূল দলিল, বায়া দলিল, সিএস/এসএ/আরএস/বিএস খতিয়ান (eporcha.gov.bd-এ যাচাই করুন), নামজারি খতিয়ান এবং হালনাগাদ খাজনার রশিদ একত্রিত করুন।'
      },
      {
        title: 'Prevent Immediate Violence or Illegal Construction',
        titleBn: 'তাৎক্ষণিক দখল বা নির্মাণকাজ বন্ধ করুন',
        desc: 'If someone is forcibly entering or building right now, call 999 and file a Section 144/145 CrPC petition before the Executive Magistrate to maintain peace, or apply for an urgent Civil Temporary Injunction (Order 39 CPC).',
        descBn: 'কেউ জোর করে ঢুকলে বা নির্মাণ শুরু করলে ৯৯৯-এ কল করুন এবং নির্বাহী ম্যাজিস্ট্রেট আদালতে ১৪৪/১৪৫ ধারা বা দেওয়ানি আদালতে জরুরি নিষেধাজ্ঞার (Injunction) আবেদন করুন।'
      },
      {
        title: 'File Criminal Action Under Land Crime Act, 2023',
        titleBn: 'ভূমি অপরাধ আইন ২০২৩-এর অধীনে অভিযোগ দায়ের করুন',
        desc: 'For forged deeds (Sec 4) or forceful land grabbing (Sec 7–8), file a criminal complaint or apply to the Executive Magistrate for summary recovery of possession.',
        descBn: 'জাল দলিল (ধারা ৪) বা জবরদখলের (ধারা ৭–৮) ক্ষেত্রে ফৌজদারি মামলা অথবা নির্বাহী ম্যাজিস্ট্রেটের কাছে দখল পুনরুদ্ধারের আবেদন করুন।'
      },
      {
        title: 'File Civil Title Suit / Deed Cancellation (If Ownership Disputed)',
        titleBn: 'মালিকানা বা দলিল বাতিলের জন্য দেওয়ানি মামলা করুন',
        desc: 'If a fraudulent deed exists in the Sub-Registry record, have a civil lawyer file a Deed Cancellation & Declaration of Title Suit (Specific Relief Act Sec 39 & 42) in the Assistant/Joint District Judge Court.',
        descBn: 'জাল দলিল বাতিল করতে হলে দেওয়ানি আদালতে সুনির্দিষ্ট প্রতিকার আইনের ৩৯ ও ৪২ ধারায় দলিল বাতিল ও স্বত্ব ঘোষণার মামলা দায়ের করুন।'
      }
    ],
    requiredDocuments: [
      'Original Registered Deed & Via-Deeds',
      'Certified CS, SA, RS & BS Khatians',
      'e-Mutation (Namjari) Khatian & DCR',
      'Up-to-date Land Development Tax (Khajna) receipt',
      'Mouza map & photos of disputed boundary'
    ],
    practicalExample: 'When a neighbor submits a fake power of attorney to occupy a family orchard in Bogura, the rightful owner verifies the original volume at the Sub-Registry office, obtains a certified copy showing the forgery, and files both a Land Crime Act 2023 complaint and a Civil Deed Cancellation suit.',
    practicalExampleBn: 'বগুড়ায় জাল আমমোক্তারনামা দিয়ে বাগান দখলের চেষ্টা হলে প্রকৃত মালিক সাব-রেজিস্ট্রি অফিস থেকে মূল বালামের নকল তুলে জালিয়াতি প্রমাণ করেন এবং ভূমি অপরাধ আইন ২০২৩ ও দেওয়ানি আদালতে মামলা করেন।',
    officialReferences: [
      { title: 'Smart Land Portal (land.gov.bd)', url: 'https://land.gov.bd/' },
      { title: 'e-Porcha Verification', url: 'https://eporcha.gov.bd/' },
      { title: 'Specific Relief Act, 1877', url: 'http://bdlaws.minlaw.gov.bd/act-36.html' }
    ],
    relatedSpecialty: 'Land & Property',
    aiPrompt: 'Explain step-by-step how to resolve a land encroachment and fake deed dispute in Bangladesh.'
  },
  {
    id: 'guide-divorce',
    title: 'Step-by-Step Guide: Legal Divorce (Talaq), Denmohur & Maintenance Procedure',
    bangla_title: 'ধাপে ধাপে গাইড: আইনসম্মত তালাক, দেনমোহর ও ভরণপোষণ আদায়ের প্রক্রিয়া',
    category: 'Family Law',
    difficulty: 'Detailed',
    estimatedTime: '90 days (statutory)',
    summary: 'Follow the exact legal process under Muslim Family Laws Ordinance 1961 so your divorce is valid, your Denmohur is protected, and child custody/maintenance is secured.',
    summaryBn: 'মুসলিম পারিবারিক আইন ১৯৬১ অনুযায়ী বৈধ তালাক, দেনমোহর রক্ষা এবং সন্তানের ভরণপোষণ ও হেফাজত নিশ্চিত করার সম্পূর্ণ ধাপে ধাপে নিয়ম।',
    whenToUse: 'Use when initiating Talaq (by husband or wife via Column 18 Talaq-e-Tafweez), responding to a divorce notice, or claiming unpaid Denmohur and maintenance.',
    whenToUseBn: 'তালাক প্রদান, তালাকের নোটিশ পেলে করণীয় কিংবা দেনমোহর ও খোরপোষ আদায়ের ক্ষেত্রে এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Check Your Nikahnama (Especially Columns 13–18)',
        titleBn: 'নিকাহনামার ১৩ থেকে ১৮ নম্বর কলাম ভালোভাবে যাচাই করুন',
        desc: 'Verify total Denmohur (Col 13), prompt vs deferred dower (Col 14), and whether the wife has delegated right of divorce (Talaq-e-Tafweez in Col 18). If Col 18 is blank, a wife can still seek judicial divorce (Khula/Dissolution) via Family Court.',
        descBn: 'মোট দেনমোহর (কলাম ১৩), তাৎক্ষণিক ও বাকি দেনমোহর (কলাম ১৪) এবং স্ত্রীকে তালাকের ক্ষমতা দেওয়া আছে কি না (কলাম ১৮) পরীক্ষা করুন। ১৮ কলাম না থাকলে স্ত্রী পারিবারিক আদালতে বিচ্ছেদের মামলা করতে পারেন।'
      },
      {
        title: 'Execute Written Divorce Deed Through a Licensed Kazi',
        titleBn: 'সরকারি কাজির মাধ্যমে লিখিত তালাকনামা সম্পাদন করুন',
        desc: 'Avoid relying on verbal statements. Draft and sign the formal Talaq notice with a registered Muslim Marriage & Divorce Registrar (Kazi) or family advocate.',
        descBn: 'মৌখিক তালাকের ওপর নির্ভর না করে নিবন্ধিত কাজি বা পারিবারিক আইনজীবীর মাধ্যমে লিখিত তালাকনামা প্রস্তুত করুন।'
      },
      {
        title: 'Serve Mandatory Section 7 Written Notices by Registered Post',
        titleBn: '৭ ধারা অনুযায়ী রেজিস্টার্ড ডাকযোগে নোটিশ পাঠান',
        desc: 'Send copies of the notice to (1) the local City Corporation Mayor / Union Parishad Chairman where the wife resides, AND (2) the spouse directly via Registered Post with AD. Keep postal receipts carefully.',
        descBn: 'স্ত্রীর বসবাসরত এলাকার সিটি কর্পোরেশন মেয়র বা ইউপি চেয়ারম্যান এবং অপর পক্ষের ঠিকানায় রেজিস্টার্ড ডাকযোগে (AD সহ) নোটিশ পাঠান ও রশিদ সংরক্ষণ করুন।'
      },
      {
        title: 'Complete the 90-Day Arbitration Council Period',
        titleBn: '৯০ দিনের সালিশি প্রক্রিয়া সম্পন্ন করুন',
        desc: 'The Chairman/Mayor forms an Arbitration Council and issues up to 3 reconciliation notices within 90 days. If reconciliation fails (and the wife is not pregnant), the divorce becomes legally final on Day 90 and the Kazi issues the Divorce Certificate.',
        descBn: 'চেয়ারম্যান/মেয়র ৯০ দিনের মধ্যে ৩ বার সমঝোতার নোটিশ দেন। সমঝোতা না হলে ৯০ দিন পর তালাক কার্যকর হয় এবং কাজি তালাক সনদ প্রদান করেন।'
      },
      {
        title: 'Claim Unpaid Denmohur, Iddat & Child Maintenance',
        titleBn: 'বকেয়া দেনমোহর ও সন্তানের ভরণপোষণ আদায় করুন',
        desc: 'If the husband does not voluntarily settle unpaid Denmohur and maintenance, file a Family Court suit (very low court fee of ~Tk 25–50) to obtain an enforceable decree.',
        descBn: 'স্বামী স্বেচ্ছায় বকেয়া দেনমোহর ও খোরপোষ না দিলে মাত্র ২৫–৫০ টাকা কোর্ট ফিতে পারিবারিক আদালতে মামলা করে ডিক্রি আদায় করুন।'
      }
    ],
    requiredDocuments: [
      'Original / Certified Nikahnama (Kabinnama)',
      'NID copies of spouses',
      'Registered postal receipts & AD cards',
      'Children’s birth certificates (for maintenance/custody)'
    ],
    practicalExample: 'A wife exercising Column 18 Talaq-e-Tafweez serves Section 7 notices to Dhaka North City Corporation and her husband, attends the arbitration sittings, receives her Divorce Certificate after 90 days, and recovers her Tk 5 lakh Denmohur through Family Court.',
    practicalExampleBn: 'একজন স্ত্রী কাবিননামার ১৮ নম্বর কলাম অনুযায়ী তালাক-ই-তৌফিজ প্রয়োগ করে ঢাকা উত্তর সিটি কর্পোরেশন ও স্বামীকে নোটিশ পাঠান, ৯০ দিন পর তালাক সনদ পান এবং পারিবারিক আদালতের মাধ্যমে ৫ লাখ টাকা দেনমোহর আদায় করেন।',
    officialReferences: [
      { title: 'Muslim Family Laws Ordinance, 1961 — Sections 7–10', url: 'http://bdlaws.minlaw.gov.bd/act-305.html' },
      { title: 'Dissolution of Muslim Marriages Act, 1939', url: 'http://bdlaws.minlaw.gov.bd/act-180.html' }
    ],
    relatedSpecialty: 'Family & Divorce',
    aiPrompt: 'Explain the exact step-by-step legal divorce, 90-day notice, and dower recovery process in Bangladesh.'
  },
  {
    id: 'guide-inheritance',
    title: 'Step-by-Step Guide: Inheritance, Warishan & Succession Certificate',
    bangla_title: 'ধাপে ধাপে গাইড: উত্তরাধিকার সম্পত্তি বণ্টন, ওয়ারিশান ও সাকসেশন সার্টিফিকেট',
    category: 'Family Law',
    difficulty: 'Detailed',
    estimatedTime: '2–8 weeks',
    summary: 'How families legally transfer a deceased parent’s land, flats, bank accounts, and savings certificates without disputes or missing any heir’s rights.',
    summaryBn: 'মৃত পিতা-মাতার জমি, ফ্ল্যাট, ব্যাংক অ্যাকাউন্ট ও সঞ্চয়পত্র বৈধভাবে সকল ওয়ারিশের নামে হস্তান্তর করার ধাপে ধাপে নিয়ম।',
    whenToUse: 'Use after a family member passes away to mutate ancestral land, divide estate shares lawfully, or withdraw money from the deceased’s bank/sanchaypatra accounts.',
    whenToUseBn: 'পরিবারের কারো মৃত্যুর পর জমি নামজারি, সম্পত্তি বণ্টন এবং ব্যাংক বা সঞ্চয়পত্রের টাকা উত্তোলনের জন্য এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Obtain the Official Death Certificate',
        titleBn: 'সরকারি মৃত্যু সনদ সংগ্রহ করুন',
        desc: 'Register the death at the local City Corporation, Pourashava, or Union Parishad to receive the official Death Certificate.',
        descBn: 'স্থানীয় সিটি কর্পোরেশন, পৌরসভা বা ইউনিয়ন পরিষদ থেকে সরকারি মৃত্যু সনদ সংগ্রহ করুন।'
      },
      {
        title: 'Collect the Warishan (Legal Heir) Certificate',
        titleBn: 'ওয়ারিশান সনদ সংগ্রহ করুন',
        desc: 'Apply at the Ward Councilor or Union Parishad Chairman office listing ALL surviving legal heirs (spouse, parents, sons, daughters). Hiding a daughter or any heir is illegal and invalidates the certificate.',
        descBn: 'ওয়ার্ড কাউন্সিলর বা ইউপি চেয়ারম্যানের কার্যালয় থেকে জীবিত সকল ওয়ারিশের (স্বামী/স্ত্রী, বাবা-মা, ছেলে-মেয়ে) নামসহ ওয়ারিশান সনদ নিন। কোনো ওয়ারিশ গোপন করা দণ্ডনীয় অপরাধ।'
      },
      {
        title: 'For Land & Flats: Complete Inheritance Mutation & Partition Deed',
        titleBn: 'জমি ও ফ্ল্যাটের জন্য ওয়ারিশ সূত্রে নামজারি ও বণ্টননামা',
        desc: 'Apply online at mutation.land.gov.bd with the Death Certificate, Warishan Certificate, and deceased’s Khatian. If heirs agree on specific plots, register a mutual Partition Deed (বণ্টননামা দলিল) at the Sub-Registry Office.',
        descBn: 'মৃত্যু সনদ ও ওয়ারিশান সনদসহ mutation.land.gov.bd-এ ওয়ারিশ সূত্রে নামজারির আবেদন করুন এবং সমঝোতার ভিত্তিতে সাব-রেজিস্ট্রি অফিসে বণ্টননামা দলিল রেজিস্ট্রি করুন।'
      },
      {
        title: 'For Bank Accounts & Sanchaypatra: Obtain Succession Certificate',
        titleBn: 'ব্যাংক ও সঞ্চয়পত্রের জন্য সাকসেশন সার্টিফিকেট নিন',
        desc: 'If there is no nominee (or banks require court clearance), engage an advocate to file a Succession Case before the Joint District Judge Court under Section 372 of the Succession Act, 1925.',
        descBn: 'নমিনি না থাকলে বা ব্যাংক আদালতের সনদ চাইলে আইনজীবীর মাধ্যমে যুগ্ম জেলা জজ আদালতে ১৯২৫ সালের উত্তরাধিকার আইনের ৩৭২ ধারায় সাকসেশন মামলা করে সার্টিফিকেট সংগ্রহ করুন।'
      }
    ],
    requiredDocuments: [
      'Official Death Certificate',
      'Warishan Certificate (all heirs listed)',
      'NID copies of all legal heirs',
      'Deceased’s land Khatians/deeds and bank balance certificates'
    ],
    practicalExample: 'After their father’s passing, two brothers and two sisters obtain a joint Warishan Certificate, file a Succession Case for his Tk 12 lakh bank deposit, and register a fair Partition Deed for the family home in Sylhet.',
    practicalExampleBn: 'বাবার মৃত্যুর পর দুই ভাই ও দুই বোন যৌথভাবে ওয়ারিশান সনদ সংগ্রহ করেন, ব্যাংকের ১২ লাখ টাকার জন্য সাকসেশন সার্টিফিকেট নেন এবং সিলেটের বাড়ির ন্যায্য বণ্টননামা দলিল করেন।',
    officialReferences: [
      { title: 'The Succession Act, 1925 — Section 372', url: 'http://bdlaws.minlaw.gov.bd/act-138.html' },
      { title: 'e-Mutation Portal', url: 'https://mutation.land.gov.bd/' }
    ],
    relatedSpecialty: 'Land & Property',
    aiPrompt: 'Walk me through obtaining a Warishan Certificate, mutating inherited land, and getting a Succession Certificate in Bangladesh.'
  },
  {
    id: 'guide-bail',
    title: 'Step-by-Step Guide: How to Apply for Regular Bail & High Court Anticipatory Bail',
    bangla_title: 'ধাপে ধাপে গাইড: নিয়মিত জামিন ও হাইকোর্টে আগাম জামিন (CrPC ৪৯৮) পাওয়ার নিয়ম',
    category: 'Criminal Law',
    difficulty: 'Urgent',
    estimatedTime: '1–5 days',
    summary: 'Clear roadmap for obtaining bail in Magistrate/Sessions Courts after arrest—or securing Anticipatory Bail from the High Court Division before arrest in false cases.',
    summaryBn: 'গ্রেপ্তারের পর ম্যাজিস্ট্রেট/দায়রা আদালতে নিয়মিত জামিন এবং মিথ্যা মামলায় গ্রেপ্তারের আগেই হাইকোর্ট থেকে আগাম জামিন নেওয়ার ধাপে ধাপে নিয়ম।',
    whenToUse: 'Use immediately when an accused is arrested in a criminal case or learns that a false FIR has been lodged against them.',
    whenToUseBn: 'কেউ ফৌজদারি মামলায় গ্রেপ্তার হলে বা মিথ্যা এজাহারে নাম জড়ালে তাৎক্ষণিক এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Collect the Certified FIR / Case Number Immediately',
        titleBn: 'দ্রুত মামলার নম্বর ও এজাহারের কপি সংগ্রহ করুন',
        desc: 'Note the exact Thana name, FIR/GR/CR case number, and sections of law applied (check whether sections are Bailable or Non-Bailable).',
        descBn: 'থানার নাম, এজাহার বা জিআর/সিআর নম্বর এবং কোন কোন ধারায় মামলা হয়েছে (জামিনযোগ্য না অজামিনযোগ্য) তা দ্রুত সংগ্রহ করুন।'
      },
      {
        title: 'If Not Yet Arrested: Apply for Anticipatory Bail (Sec 498 CrPC)',
        titleBn: 'গ্রেপ্তার না হয়ে থাকলে হাইকোর্টে আগাম জামিন (ধারা ৪৯৮) নিন',
        desc: 'Contact a High Court Division advocate to file a Section 498 Anticipatory Bail petition. You must appear physically before the High Court bench when the motion is heard.',
        descBn: 'সুপ্রিম কোর্টের আইনজীবীর মাধ্যমে হাইকোর্ট বিভাগে ৪৯৮ ধারায় আগাম জামিন আবেদন করুন। শুনানির দিন আবেদনকারীকে সশরীরে হাইকোর্টে উপস্থিত থাকতে হয়।'
      },
      {
        title: 'If Already Arrested: Move Regular Bail in Magistrate / Sessions Court',
        titleBn: 'গ্রেপ্তার হয়ে থাকলে ম্যাজিস্ট্রেট বা দায়রা আদালতে নিয়মিত জামিন আবেদন করুন',
        desc: 'Your District Court lawyer files a bail petition under Section 496/497 CrPC presenting strong grounds (alibi, lack of specific allegation, medical condition, or minor/woman/elderly status). If refused, appeal to Sessions Judge or High Court.',
        descBn: 'জেলা আদালতের আইনজীবীর মাধ্যমে ৪৯৬/৪৯৭ ধারায় জামিন আবেদন করুন। ম্যাজিস্ট্রেট জামিন না দিলে দায়রা জজ আদালত এবং পরবর্তীতে হাইকোর্টে আবেদন করা যায়।'
      },
      {
        title: 'Execute Bail Bond with Local Surety & Collect Release Order',
        titleBn: 'জামিননামা (বন্ড) দাখিল করে মুক্তির আদেশ সংগ্রহ করুন',
        desc: 'Once bail is granted, a local guarantor (bailor) submits their NID and executes the bail bond in court. The court sends the release order to the jail authority for release.',
        descBn: 'জামিন মঞ্জুর হলে স্থানীয় জামিনদারের এনআইডিসহ আদালতে বেল বন্ড জমা দিলে আদালত কারাগারে মুক্তির আদেশ (রিলিজ অর্ডার) পাঠান।'
      }
    ],
    requiredDocuments: [
      'Certified FIR & Forwarding report copy',
      'Accused’s NID & local bailor’s NID',
      'Proof of innocence / alibi / medical documents (if applicable)'
    ],
    practicalExample: 'A small business owner in Narayanganj is implicated in a fabricated dispute FIR. His Supreme Court advocate files a Section 498 petition with documentary proof he was hospitalized on that date; the High Court grants 8 weeks anticipatory bail.',
    practicalExampleBn: 'নারায়ণগঞ্জের এক ব্যবসায়ীকে মিথ্যা মামলায় জড়ানো হয়। ঘটনার দিন হাসপাতালে ভর্তির কাগজসহ হাইকোর্টে ৪৯৮ ধারায় আবেদন করলে আদালত ৮ সপ্তাহের আগাম জামিন দেন।',
    officialReferences: [
      { title: 'Code of Criminal Procedure, 1898 — Sections 496–498', url: 'http://bdlaws.minlaw.gov.bd/act-75.html' }
    ],
    relatedSpecialty: 'Anticipatory Bail',
    aiPrompt: 'Explain how to get Anticipatory Bail from High Court or Regular Bail from Magistrate Court in Bangladesh.'
  },
  {
    id: 'guide-consumer-complaint',
    title: 'Step-by-Step Guide: Filing a Consumer Rights Complaint at DNCRP',
    bangla_title: 'ধাপে ধাপে গাইড: ভোক্তা অধিকার অধিদপ্তরে (DNCRP) অভিযোগ করার সম্পূর্ণ পদ্ধতি',
    category: 'Consumer Rights',
    difficulty: 'Easy',
    estimatedTime: '10–15 mins',
    summary: 'File a free online complaint in 10 minutes against MRP overcharging, defective products, or fraudulent online stores—and claim your statutory 25% fine reward.',
    summaryBn: 'অতিরিক্ত দাম, ভেজাল বা ত্রুটিপূর্ণ পণ্য ও অনলাইন প্রতারণার বিরুদ্ধে মাত্র ১০ মিনিটে বিনামূল্যে অভিযোগ ও ২৫% পুরস্কার পাওয়ার নিয়ম।',
    whenToUse: 'Use within 30 days of buying an overpriced, expired, fake, or defective product or service anywhere in Bangladesh.',
    whenToUseBn: 'পণ্য বা সেবা কেনার ৩০ দিনের মধ্যে অতিরিক্ত দাম, মেয়াদোত্তীর্ণ বা নকল পণ্যের শিকার হলে এই গাইড ব্যবহার করুন।',
    steps: [
      {
        title: 'Save the Receipt & Capture Clear Photos',
        titleBn: 'ক্রয় রশিদ ও পণ্যের স্পষ্ট ছবি সংরক্ষণ করুন',
        desc: 'Keep the cash memo/invoice/bKash receipt and photograph the printed MRP, expiry date, or defect along with the shop’s name and address.',
        descBn: 'দোকানের ক্যাশ মেমো বা অনলাইন ইনভয়েস এবং পণ্যের গায়ের দাম (MRP), মেয়াদ ও দোকানের ঠিকানার স্পষ্ট ছবি তুলুন।'
      },
      {
        title: 'Submit Free Complaint Online Within 30 Days',
        titleBn: '৩০ দিনের মধ্যে অনলাইনে বিনামূল্যে অভিযোগ জমা দিন',
        desc: 'Submit your complaint via the DNCRP CCMS portal (dncrp.gov.bd), email nccc@dncrp.gov.bd, or call the 24/7 hotline 16121. No lawyer or court fee is required.',
        descBn: 'dncrp.gov.bd পোর্টাল, nccc@dncrp.gov.bd ইমেইল বা ১৬১২১ হটলাইনে অভিযোগ জমা দিন। এতে কোনো ফি বা আইনজীবী লাগে না।'
      },
      {
        title: 'Attend the Quick Hearing & Claim 25% Reward',
        titleBn: 'শুনানিতে উপস্থিত থাকুন এবং জরিমানার ২৫% পুরস্কার নিন',
        desc: 'DNCRP will send an SMS with a hearing date (in-person or online). Show your original receipt; when the offender is fined, you receive 25% of the fine directly.',
        descBn: 'এসএমএসে জানানো তারিখে মূল রশিদসহ শুনানিতে অংশ নিন; ব্যবসায়ীকে জরিমানা করা হলে আইনের ৭৬ ধারায় জরিমানার ২৫% আপনাকে দেওয়া হবে।'
      }
    ],
    requiredDocuments: [
      'Purchase receipt / cash memo / digital invoice',
      'Photos of product MRP, expiry date, or defect',
      'Complainant’s NID and active phone number'
    ],
    practicalExample: 'An online fashion store delivers a torn dress and refuses a refund. The buyer uploads the courier slip, invoice, and product photo to DNCRP; at the hearing, the seller refunds the full amount and pays a Tk 10,000 fine.',
    practicalExampleBn: 'একটি অনলাইন শপ ছেঁড়া পোশাক দিয়ে টাকা ফেরত দিতে অস্বীকার করে। ক্রেতা কুরিয়ার রশিদ ও ছবি দিয়ে ভোক্তা অধিকারে অভিযোগ করলে বিক্রেতা সম্পূর্ণ টাকা ফেরত ও ১০,০০০ টাকা জরিমানা দিতে বাধ্য হয়।',
    officialReferences: [
      { title: 'DNCRP Official Website (Hotline 16121)', url: 'https://dncrp.gov.bd/' },
      { title: 'Consumer Rights Protection Act, 2009', url: 'http://bdlaws.minlaw.gov.bd/act-1015.html' }
    ],
    relatedSpecialty: 'Civil Law',
    aiPrompt: 'How do I submit a DNCRP consumer complaint online in Bangladesh and what documents do I upload?'
  },
  {
    id: 'guide-domestic-violence',
    title: 'Step-by-Step Guide: Getting Emergency Protection Against Domestic Violence',
    bangla_title: 'ধাপে ধাপে গাইড: পারিবারিক সহিংসতা থেকে জরুরি আইনি সুরক্ষা ও সরকারি সহায়তা',
    category: "Women's Rights",
    difficulty: 'Urgent',
    estimatedTime: 'Same day (emergency)',
    summary: 'How a woman or child facing physical, mental, or economic abuse can get immediate police rescue, free medical evidence at OCC, and a Magistrate Protection Order.',
    summaryBn: 'শারীরিক, মানসিক বা অর্থনৈতিক নির্যাতনের শিকার নারী ও শিশুরা কীভাবে তাৎক্ষণিক পুলিশি উদ্ধার, ওসিসি চিকিৎসা ও ম্যাজিস্ট্রেটের সুরক্ষা আদেশ পাবেন।',
    whenToUse: 'Use immediately when experiencing domestic abuse, threats of eviction, dowry harassment, or economic deprivation at home.',
    whenToUseBn: 'পারিবারিক নির্যাতন, বাসা থেকে বের করে দেওয়ার হুমকি বা যৌতুক হয়রানির শিকার হলে তাৎক্ষণিক এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Ensure Immediate Physical Safety (Call 999 or 109)',
        titleBn: 'তাৎক্ষণিক নিরাপত্তা নিশ্চিত করুন (কল করুন ৯৯৯ বা ১০৯)',
        desc: 'If in immediate danger, call 999 for rapid police rescue or 109 (National Helpline for Violence Against Women & Children, 24/7 toll-free).',
        descBn: 'তাৎক্ষণিক বিপদে থাকলে ৯৯৯ নম্বরে পুলিশি সাহায্য বা ১০৯ (নারী ও শিশু নির্যাতন প্রতিরোধ হেল্পলাইন)-এ বিনামূল্যে কল করুন।'
      },
      {
        title: 'Get Free Medical Care & Injury Documentation at OCC',
        titleBn: 'সরকারি হাসপাতালের ওসিসি (OCC) থেকে চিকিৎসা ও রিপোর্ট নিন',
        desc: 'Visit the One-Stop Crisis Centre (OCC) at any Government Medical College or District Sadar Hospital for free medical treatment, trauma counseling, and official injury certificates.',
        descBn: 'যেকোনো সরকারি মেডিকেল কলেজ বা জেলা সদর হাসপাতালের ওয়ান-স্টপ ক্রাইসিস সেন্টারে (OCC) বিনামূল্যে চিকিৎসা ও আইনি মেডিকেল রিপোর্ট সংগ্রহ করুন।'
      },
      {
        title: 'Contact Free Government Legal Aid (Helpline 16430)',
        titleBn: 'বিনামূল্যে সরকারি আইনজীবী পেতে ১৬৪৩০ নম্বরে কল করুন',
        desc: 'Call National Legal Aid (16430) or visit the District Legal Aid Office at the Judge Court premises to be assigned a free government advocate.',
        descBn: 'জাতীয় আইনগত সহায়তা সংস্থার টোল-ফ্রি ১৬৪৩০ নম্বরে কল করে বা জেলা জজ কোর্টের লিগ্যাল এইড অফিসে গিয়ে সম্পূর্ণ বিনামূল্যে আইনজীবী নিন।'
      },
      {
        title: 'Apply for Protection, Residence & Maintenance Orders',
        titleBn: 'সুরক্ষা, বসবাস ও ভরণপোষণ আদেশের আবেদন করুন',
        desc: 'Your advocate files a petition before the Judicial Magistrate under Sections 14–16 of the Domestic Violence Act 2010 to stop abuse, secure residence rights, and order monthly maintenance.',
        descBn: 'আইনজীবীর মাধ্যমে জুডিশিয়াল ম্যাজিস্ট্রেট আদালতে ২০১০ সালের আইনের ১৪–১৬ ধারায় সুরক্ষা আদেশ, বাসায় থাকার অধিকার ও মাসিক খরচের আবেদন করুন।'
      }
    ],
    requiredDocuments: [
      'OCC / Government Hospital medical injury certificate',
      'Copy of Nikahnama & NID',
      'Photos of injuries or threatening messages (if any)'
    ],
    practicalExample: 'A homemaker in Barishal facing physical abuse visits Sher-e-Bangla Medical College OCC, receives free medical care and documentation, and through District Legal Aid (16430) obtains a Magistrate Protection Order within 7 days.',
    practicalExampleBn: 'বরিশালে নির্যাতনের শিকার এক গৃহবধূ শের-ই-বাংলা মেডিকেল কলেজের ওসিসিতে চিকিৎসা ও রিপোর্ট নিয়ে জেলা লিগ্যাল এইডের (১৬৪৩০) মাধ্যমে ৭ দিনের মধ্যেই সুরক্ষা আদেশ পান।',
    officialReferences: [
      { title: 'Domestic Violence (Prevention and Protection) Act, 2010', url: 'http://bdlaws.minlaw.gov.bd/act-1052.html' },
      { title: 'National Legal Aid Services Organization (16430)', url: 'https://nlaso.gov.bd/' }
    ],
    relatedSpecialty: 'Domestic Violence',
    aiPrompt: 'How do I get an urgent Protection Order and free government legal aid for domestic violence in Bangladesh?'
  },
  {
    id: 'guide-labour-dispute',
    title: 'Step-by-Step Guide: Recovering Unpaid Wages & Challenging Wrongful Dismissal',
    bangla_title: 'ধাপে ধাপে গাইড: বকেয়া বেতন আদায় ও বেআইনি চাকরিচ্যুতির বিরুদ্ধে আইনি পদক্ষেপ',
    category: 'Labour Law',
    difficulty: 'Moderate',
    estimatedTime: '30–60 days',
    summary: 'Exact legal timeline under Section 33 of Bangladesh Labour Act 2006 to challenge unfair dismissal and recover unpaid salary, overtime, or service benefits.',
    summaryBn: 'বাংলাদেশ শ্রম আইন ২০০৬-এর ৩৩ ধারা অনুযায়ী বকেয়া বেতন, ওভারটাইম ও বেআইনি চাকরিচ্যুতির ক্ষতিপূরণ আদায়ের সঠিক সময়সীমা ও পদ্ধতি।',
    whenToUse: 'Use if your employer withholds wages past 7 working days, fires you without legal notice/benefits, or denies paid maternity leave.',
    whenToUseBn: 'মাস শেষের ৭ কর্মদিবস পরও বেতন না দিলে, নোটিশ ও পাওনা ছাড়া চাকরিচ্যুত করলে বা মাতৃত্বকালীন ছুটি না দিলে এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Preserve Proof of Employment & Salary',
        titleBn: 'চাকরি ও বেতনের সকল প্রমাণ সংরক্ষণ করুন',
        desc: 'Keep copies of your Appointment Letter, office ID card, salary slips/bank statements, and any dismissal email or WhatsApp message.',
        descBn: 'নিয়োগপত্র, অফিস আইডি কার্ড, বেতন স্লিপ/ব্যাংক স্টেটমেন্ট এবং বরখাস্তের যেকোনো চিঠি বা মেসেজ সংরক্ষণ করুন।'
      },
      {
        title: 'Send Mandatory Written Grievance Within 30 Days (Sec 33)',
        titleBn: '৩০ দিনের মধ্যে মালিককে লিখিত অভিযোগ (ধারা ৩৩) পাঠান',
        desc: 'Send a clear written grievance letter to your employer by Registered Post with AD within 30 days of the dismissal or grievance. This step is legally mandatory before going to Labour Court.',
        descBn: 'চাকরিচ্যুতি বা সমস্যার ৩০ দিনের মধ্যে রেজিস্টার্ড ডাকযোগে মালিককে লিখিত অভিযোগ পাঠান। শ্রম আদালতে যাওয়ার আগে এই ধাপটি বাধ্যতামূলক।'
      },
      {
        title: 'Report to DIFE Labour Helpline (16357)',
        titleBn: 'সরকারি শ্রম হেল্পলাইন ১৬৩৫৭-এ অভিযোগ করুন',
        desc: 'For unpaid wages or factory violations, call 16357 (DIFE) for quick government labor inspector mediation—often resolving dues without court delays.',
        descBn: 'বকেয়া বেতন বা কর্মক্ষেত্রের অনিয়মের জন্য ১৬৩৫৭ নম্বরে কল করলে শ্রম পরিদর্শকের মধ্যস্থতায় দ্রুত সমাধান পাওয়া যায়।'
      },
      {
        title: 'File Complaint in the Labour Court',
        titleBn: 'সমাধান না হলে শ্রম আদালতে মামলা দায়ের করুন',
        desc: 'If the employer fails to respond within 30 days (or rejects your grievance), file a case in your divisional Labour Court within the next 30 days.',
        descBn: 'মালিক ৩০ দিনের মধ্যে জবাব না দিলে বা অভিযোগ নাকচ করলে পরবর্তী ৩০ দিনের মধ্যে বিভাগীয় শ্রম আদালতে মামলা দায়ের করুন।'
      }
    ],
    requiredDocuments: [
      'Appointment Letter & Office ID card',
      'Salary statements / Bank payroll proofs',
      'Section 33 Grievance Letter & Registered Postal receipt'
    ],
    practicalExample: 'An accounts officer dismissed without 120-day notice pay sends a Section 33 registered letter on Day 10. Facing a Labour Court filing, the company settles his 4 months notice pay plus 4 years service benefit.',
    practicalExampleBn: '১২০ দিনের নোটিশ পে ছাড়াই এক কর্মীকে বরখাস্ত করা হলে তিনি ১০ দিনের মধ্যে ৩৩ ধারায় চিঠি পাঠান এবং সমঝোতার মাধ্যমে ৪ মাসের নোটিশ পে ও সার্ভিস বেনিফিট আদায় করেন।',
    officialReferences: [
      { title: 'Bangladesh Labour Act, 2006 — Sections 26 & 33', url: 'http://bdlaws.minlaw.gov.bd/act-952.html' },
      { title: 'DIFE Official Portal (16357)', url: 'https://dife.gov.bd/' }
    ],
    relatedSpecialty: 'Labour & Workplace',
    aiPrompt: 'Walk me through filing a Section 33 grievance and Labour Court claim for unpaid wages in Bangladesh.'
  },
  {
    id: 'guide-civil-recovery',
    title: 'Step-by-Step Guide: Recovering Loaned Money or Enforcing a Contract in Civil Court',
    bangla_title: 'ধাপে ধাপে গাইড: পাওনা টাকা আদায় ও চুক্তিভঙ্গের জন্য দেওয়ানি মামলার নিয়ম',
    category: 'Civil Law',
    difficulty: 'Detailed',
    estimatedTime: '2–6 weeks (filing)',
    summary: 'How to recover money lent on written agreement/stamp paper, serve a formal Advocate Legal Notice, and file a Money Suit in Civil Court.',
    summaryBn: 'লিখিত চুক্তি বা স্ট্যাম্পে দেওয়া পাওনা টাকা আদায়ের জন্য লিগ্যাল নোটিশ পাঠানো এবং দেওয়ানি আদালতে মানি সুট (Money Suit) করার নিয়ম।',
    whenToUse: 'Use when a borrower or business partner breaches a written contract or fails to repay loaned money (when no bounced cheque exists for Section 138).',
    whenToUseBn: 'লিখিত চুক্তি বা স্ট্যাম্পে টাকা ধার নিয়ে ফেরত না দিলে বা ব্যবসায়িক চুক্তি ভঙ্গ করলে (চেক না থাকলে) এই গাইড অনুসরণ করুন।',
    steps: [
      {
        title: 'Gather Written Agreements & Payment Trails',
        titleBn: 'লিখিত চুক্তি ও টাকা লেনদেনের প্রমাণ গুছিয়ে নিন',
        desc: 'Collect stamp paper loan agreements, bank transfer receipts, bKash/Nagad records, invoices, and WhatsApp/SMS acknowledgments. Note: Money Suits must be filed within 3 years under the Limitation Act, 1908.',
        descBn: 'স্ট্যাম্প চুক্তি, ব্যাংক ট্রান্সফার রশিদ, বিকাশ/নগদ রেকর্ড ও মেসেজ প্রমাণ গুছিয়ে রাখুন। তামাদি আইন ১৯০৮ অনুযায়ী মানি সুট ৩ বছরের মধ্যে দায়ের করতে হয়।'
      },
      {
        title: 'Serve a Formal Advocate Legal Notice',
        titleBn: 'আইনজীবীর মাধ্যমে আনুষ্ঠানিক লিগ্যাল নোটিশ পাঠান',
        desc: 'Have a civil advocate serve a 15-to-30 day registered legal notice demanding repayment and warning of Money Suit proceedings.',
        descBn: 'একজন দেওয়ানি আইনজীবীর মাধ্যমে ১৫–৩০ দিন সময় দিয়ে রেজিস্টার্ড ডাকযোগে লিগ্যাল নোটিশ পাঠান।'
      },
      {
        title: 'File a Money Suit Before the Competent Civil Court',
        titleBn: 'এখতিয়ারভুক্ত দেওয়ানি আদালতে মানি সুট দায়ের করুন',
        desc: 'If unpaid, file a Money Suit (ad-valorem court fee applies) in the Assistant / Joint District Judge Court based on the claim amount. Court-assisted mediation (Sec 89A CPC) often helps settle faster.',
        descBn: 'টাকা পরিশোধ না করলে দাবিকৃত টাকার পরিমাণ অনুযায়ী সহকারী বা যুগ্ম জেলা জজ আদালতে মানি সুট দায়ের করুন। সিপিসির ৮৯ক ধারায় মধ্যস্থতার মাধ্যমে দ্রুত নিষ্পত্তি সম্ভব।'
      }
    ],
    requiredDocuments: [
      'Signed loan/business agreement on non-judicial stamp paper',
      'Bank deposit / transfer proof',
      'Copy of Advocate Legal Notice & postal receipt'
    ],
    practicalExample: 'A contractor completes renovation work under a signed Tk 4 lakh agreement but the client refuses to pay the remaining Tk 1.5 lakh. Following an Advocate Legal Notice and Section 89A mediation in the Money Suit, the client settles the balance.',
    practicalExampleBn: 'লিখিত চুক্তিতে কাজ শেষ করার পরও বাকি ১.৫ লাখ টাকা না দেওয়ায় ঠিকাদার লিগ্যাল নোটিশ ও মানি সুট করেন এবং আদালতের ৮৯ক মধ্যস্থতায় পাওনা আদায় করেন।',
    officialReferences: [
      { title: 'The Contract Act, 1872', url: 'http://bdlaws.minlaw.gov.bd/act-26.html' },
      { title: 'The Limitation Act, 1908', url: 'http://bdlaws.minlaw.gov.bd/act-88.html' }
    ],
    relatedSpecialty: 'Contract Enforcement',
    aiPrompt: 'How can I legally recover money lent to someone on stamp paper in Bangladesh?'
  }
];
