// Client-side Grounded Bangladesh Statutory AI Engine & Incident Triage
// Mirrors backend/services/aiService.js and backend/routes/incidentRoutes.js
// so AI Assistant and Victim Support work seamlessly on serverless / Vercel deployments.

export function retrieveRelevantLaws(query, laws = []) {
  if (!Array.isArray(laws) || laws.length === 0) return null;
  const q = (query || '').toLowerCase();

  const scored = laws.map(law => {
    let score = 0;
    const titleMatch = law.title && law.title.toLowerCase().includes(q) ? 6 : 0;
    const bnTitleMatch = law.bangla_title && law.bangla_title.includes(q) ? 6 : 0;
    const summaryMatch = law.simple_summary && law.simple_summary.toLowerCase().includes(q) ? 4 : 0;
    const actsMatch = Array.isArray(law.acts) && law.acts.some(a => a.toLowerCase().includes(q)) ? 5 : 0;

    const words = q.split(/\s+/).filter(w => w.length > 2);
    words.forEach(w => {
      if (law.title && law.title.toLowerCase().includes(w)) score += 1.5;
      if (law.bangla_title && law.bangla_title.includes(w)) score += 2;
      if (law.simple_summary && law.simple_summary.toLowerCase().includes(w)) score += 1;
      if (Array.isArray(law.key_provisions) && law.key_provisions.some(p => p.toLowerCase().includes(w))) score += 2;
      if (Array.isArray(law.keywords) && law.keywords.some(k => k.toLowerCase().includes(w))) score += 2;
      if (law.category && law.category.toLowerCase().includes(w)) score += 3;
    });

    score += titleMatch + bnTitleMatch + summaryMatch + actsMatch;
    return { law, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.score > 0 ? scored[0].law : laws[0];
}

export function detectCaseCategory(query) {
  const q = (query || '').toLowerCase();

  if (/জমি|দলিল|খতিয়ান|খতিয়ান|বেদখল|জমিজমা|খাজনা|নামজারি|land|deed|property|khatian|encroach|mutation|real estate/i.test(q)) {
    return { category: 'property', specialty: 'Land & Property', matchedCategory: 'Land Ownership & Illegal Encroachment' };
  }
  if (/চেক|ডিজঅনার|টাকা পাওনা|bounced|cheque|check|dishonour|ni act|138|promissory|loan/i.test(q)) {
    return { category: 'cheque', specialty: 'Cheque Dishonour', matchedCategory: 'Cheque Dishonour & Financial Recovery' };
  }
  if (/জামিন|গ্রেফতার|গ্রেপ্তার|রিমান্ড|থানা|পুলিশ|bail|arrest|remand|crpc|police|fir|police station|anticipatory bail/i.test(q)) {
    return { category: 'criminal', specialty: 'Criminal Law', matchedCategory: 'Bail Laws & Criminal Defense' };
  }
  if (/তালাক|ডিভোর্স|দেনমোহর|ভরণপোষণ|সন্তান|কাস্টডি|divorce|dower|denmohur|maintenance|custody|child|family/i.test(q)) {
    return { category: 'family', specialty: 'Family & Divorce', matchedCategory: 'Divorce, Dower & Child Custody' };
  }
  if (/সাইবার|ব্ল্যাকমেইল|হোয়াটসঅ্যাপ|ফেসবুক|ছবি|ভিডিও|হ্যাকিং|cyber|blackmail|facebook|whatsapp|harassment|online fraud|hacked/i.test(q)) {
    return { category: 'cyber', specialty: 'Cybercrime', matchedCategory: 'Cyber Harassment & Digital Safety' };
  }
  if (/যৌতুক|মারধর|গৃহ নির্যাতন|ডোমেস্টিক|dowry|domestic violence|violence|abuse|wife beating|physical abuse/i.test(q)) {
    return { category: 'domestic', specialty: 'Domestic Violence', matchedCategory: 'Domestic Violence & Dowry Prohibition' };
  }
  if (/চাকরি|বরখাস্ত|মজুরি|শ্রমিক|বেতন|কারখানা|labour|termination|dismissal|wages|worker|workplace|factory/i.test(q)) {
    return { category: 'labour', specialty: 'Labour & Workplace', matchedCategory: 'Labour Rights & Wrongful Termination' };
  }
  if (/প্রতারণা|জালিয়াতি|জালিয়াতি|ধোঁকা|টাকা আত্মসাৎ|cheat|fraud|forgery|breach of trust|embezzlement|420|406/i.test(q)) {
    return { category: 'criminal', specialty: 'Criminal Law', matchedCategory: 'Fraud, Cheating & Criminal Breach of Trust' };
  }
  if (/সংবিধান|মৌলিক অধিকার|রিট|রিট পিটিশন|constitution|fundamental rights|writ|high court/i.test(q)) {
    return { category: 'constitutional', specialty: 'Constitutional', matchedCategory: 'Constitutional Law & Fundamental Rights' };
  }

  return { category: 'general', specialty: 'General Practice', matchedCategory: 'Bangladesh General Legal Framework' };
}

function detectLocation(query) {
  const q = (query || '').toLowerCase();
  const divisions = ['dhaka', 'chattogram', 'chittagong', 'sylhet', 'rajshahi', 'khulna', 'barishal', 'barisal', 'rangpur', 'mymensingh', 'কুমিল্লা', 'ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী', 'খুলনা', 'বরিশাল', 'রংপুর', 'ময়মনসিংহ'];
  for (const div of divisions) {
    if (q.includes(div)) {
      return div === 'chittagong' ? 'Chattogram' : div.charAt(0).toUpperCase() + div.slice(1);
    }
  }
  return '';
}

export function recommendAdvocates(query, caseCategoryInfo, allLawyers = []) {
  if (!Array.isArray(allLawyers) || allLawyers.length === 0) return [];

  const detectedLoc = detectLocation(query);
  const targetSpecialty = caseCategoryInfo?.specialty?.toLowerCase() || '';

  const scoredLawyers = allLawyers.map(l => {
    let score = 0;

    if (Array.isArray(l.specialties)) {
      l.specialties.forEach(spec => {
        const sLower = spec.toLowerCase();
        if (targetSpecialty && sLower.includes(targetSpecialty)) score += 10;
        if (targetSpecialty.includes('property') && (sLower.includes('land') || sLower.includes('property') || sLower.includes('civil'))) score += 8;
        if (targetSpecialty.includes('criminal') && (sLower.includes('criminal') || sLower.includes('bail'))) score += 8;
        if (targetSpecialty.includes('family') && (sLower.includes('family') || sLower.includes('divorce') || sLower.includes('custody'))) score += 8;
        if (targetSpecialty.includes('cheque') && (sLower.includes('cheque') || sLower.includes('commercial') || sLower.includes('civil'))) score += 8;
        if (targetSpecialty.includes('cyber') && sLower.includes('cyber')) score += 10;
        if (targetSpecialty.includes('labour') && (sLower.includes('labour') || sLower.includes('corporate'))) score += 8;
        if (targetSpecialty.includes('domestic') && (sLower.includes('domestic') || sLower.includes('family') || sLower.includes('human rights'))) score += 8;
      });
    }

    if (detectedLoc) {
      const locLower = detectedLoc.toLowerCase();
      if (l.district && l.district.toLowerCase().includes(locLower)) score += 6;
      if (l.division && l.division.toLowerCase().includes(locLower)) score += 4;
      if (l.chamberAddress && l.chamberAddress.toLowerCase().includes(locLower)) score += 4;
    }

    if (l.experienceYears) score += Math.min(l.experienceYears * 0.4, 6);
    if (l.rating) score += (l.rating - 4) * 5;
    if (l.verified) score += 3;
    if (l.courtLevel && l.courtLevel.includes('Supreme Court')) score += 2;

    return { lawyer: l, score };
  });

  scoredLawyers.sort((a, b) => b.score - a.score);
  return scoredLawyers.slice(0, 3).map(s => s.lawyer);
}

function generateSuggestedQueries(category, isBangla) {
  if (isBangla) {
    switch (category) {
      case 'property':
        return [
          'জমি বেদখল হলে থানায় কি ফৌজদারি মামলা করা যাবে নাকি দেওয়ানি আদালতে যেতে হবে?',
          'ভূমি অপরাধ প্রতিরোধ ও প্রতিকার আইন ২০২৩ অনুযায়ী কত দিনের মধ্যে মামলা করতে হবে?',
          'ওয়ারিশি সম্পত্তি অন্য ভাই-বোন লিখে নিলে দলিল বাতিলের নিয়ম কী?'
        ];
      case 'cheque':
        return [
          'চেক ডিজঅনারের ৩০ দিনের আইনি নোটিশের ড্রাফট কিভাবে করতে হয়?',
          'লিগ্যাল নোটিশ পাঠানোর পর টাকা না দিলে ম্যাজিস্ট্রেট আদালতে সিআর কেসের নিয়ম কী?',
          'একাউন্টে টাকা না থাকলে চেক বাউন্স সংক্রান্ত সর্বোচ্চ শাস্তি কত বছর?'
        ];
      case 'criminal':
        return [
          'হাইকোর্ট থেকে আগাম জামিন (CrPC 498) পেতে কি কি কাগজপত্র লাগে?',
          'থানায় এজাহার (FIR) গ্রহণ না করলে আদালতে নালিশি মামলা কিভাবে করতে হয়?',
          'জামিনযোগ্য (Bailable) ও অজামিনযোগ্য (Non-Bailable) ধারার মূল পার্থক্য কী?'
        ];
      case 'family':
        return [
          'স্বামী ডিভোর্স নোটিশ পাঠালে স্ত্রীর দেনমোহর ও ইদ্দতকালীন ভরণপোষণ আদায়ের নিয়ম কী?',
          'পারিবারিক আদালতে সন্তানের কাস্টডি পেতে মায়ের আইনগত অধিকার কী?',
          'দেনমোহর কি এককালীন পরিশোধ করতে হয় নাকি কিস্তিতে দেওয়ার সুযোগ আছে?'
        ];
      case 'cyber':
        return [
          'সোশ্যাল মিডিয়ায় ফেক আইডি বা ছবি বিকৃত করলে সাইবার পুলিশে কিভাবে অভিযোগ দিতে হয়?',
          'সাইবার নিরাপত্তা আইন ২০২৩ এর অধীনে সরাসরি ম্যাজিস্ট্রেট আদালতে মামলা করার নিয়ম কী?',
          'অনলাইন প্রতারণা বা ব্ল্যাকমেইলিংয়ের ক্ষেত্রে কি কি ডিজিটাল প্রমাণ সংরক্ষণ করতে হবে?'
        ];
      case 'domestic':
        return [
          'পারিবারিক সহিংসতা প্রতিরোধ আইনে সুরক্ষা আদেশ (Protection Order) কিভাবে পাওয়া যায়?',
          'যৌতুক নিরোধ আইন ২০১৮ অনুযায়ী মিথ্যা মামলার বিরুদ্ধে কি পদক্ষেপ নেওয়া যায়?',
          'শারীরিক বা মানসিক নির্যাতনের শিকার হলে সরকারি আইনি সহায়তা (১৬৪৩০) পাওয়ার নিয়ম কী?'
        ];
      default:
        return [
          'এই ঘটনায় আমার বিরুদ্ধে কোনো নোটিশ আসলে করণীয় পদক্ষেপ কী হবে?',
          'একজন বিজ্ঞ আইনজীবীর মাধ্যমে আইনি নোটিশ পাঠাতে কত সময় লাগে?',
          'মামলা দায়ের করার জন্য প্রাথমিক কি কি প্রমাণ ও কাগজপত্র গুছিয়ে রাখা উচিত?'
        ];
    }
  }

  switch (category) {
    case 'property':
      return [
        'What is the statutory limitation period under the Land Crime Act 2023?',
        'Should I file a criminal FIR at the Police Station or a Title Suit in Civil Court?',
        'How can I obtain a temporary injunction against unauthorized construction?'
      ];
    case 'cheque':
      return [
        'What are the mandatory strict deadlines for Section 138 NI Act legal notice?',
        "Can the court freeze the accused person's bank account during cheque proceedings?",
        'What is the maximum penalty and compensation awardable under NI Act 1881?'
      ];
    case 'criminal':
      return [
        'What is the procedure for obtaining Anticipatory Bail under Section 498 CrPC?',
        'What should I do if the local Police Station refuses to record an FIR/Ejahar?',
        'What are the legal rights of an arrested citizen under Article 33 of the Constitution?'
      ];
    case 'family':
      return [
        'How can an estranged wife file a Family Court suit for prompt dower recovery?',
        'What are the legal principles governing maternal custody under Islamic & BD Law?',
        'What is the statutory 90-day conciliation procedure under Muslim Family Laws 1961?'
      ];
    case 'cyber':
      return [
        'How do I file a formal complaint with the Cyber Crime Investigation Division?',
        'What digital evidence (hashes, IP headers, URLs) must be preserved for trial?',
        'What are the penalties for unauthorized identity misuse under Cyber Security Act?'
      ];
    default:
      return [
        'What preliminary documentary evidence should I assemble before filing a case?',
        'How does an advocate serve a formal statutory legal notice?',
        'What are the immediate legal remedies available in magistrate court?'
      ];
  }
}

function formatStep(s, i) {
  if (typeof s === 'string') return `${i + 1}. ${s}`;
  if (s && typeof s === 'object') {
    const title = s.title ? `**${s.title}**: ` : '';
    const desc = s.desc || s.description || '';
    return `${i + 1}. ${title}${desc}`;
  }
  return `${i + 1}. ${String(s)}`;
}

export function processLocalAiChat({ message, language = 'en', laws = [], lawyers = [] }) {
  const trimmed = (message || '').trim();
  if (!trimmed) throw new Error('Message cannot be empty');

  const isBangla = /[\u0980-\u09FF]/.test(trimmed) || language === 'bn';
  const categoryInfo = detectCaseCategory(trimmed);
  const groundedLaw = retrieveRelevantLaws(trimmed, laws);
  const recommendedLawyers = recommendAdvocates(trimmed, categoryInfo, lawyers);
  const suggestedQueries = generateSuggestedQueries(categoryInfo.category, isBangla);

  // Greeting / short prompt handling
  const isGreeting = /^(hi|hello|hey|salam|assalamu|নমস্কার|হ্যালো|হাই|সালাম)[!.\s]*$/i.test(trimmed);
  if (isGreeting) {
    const greetingReply = isBangla
      ? [
          '💡 **স্বাগতম! আমি Law_BD এআই লিগ্যাল অ্যাসিস্ট্যান্ট।**',
          'বাংলাদেশের প্রচলিত আইন (দণ্ডবিধি ১৮৬০, ফৌজদারি কার্যবিধি, ভূমি অপরাধ আইন ২০২৩, এনআই অ্যাক্ট ১৩৮, পারিবারিক আইন ও সাইবার নিরাপত্তা আইন ২০২৩) অনুযায়ী আপনাকে সহজ বাংলায় আইনি দিকনির্দেশনা দিতে পারি।',
          '',
          '✅ **আপনি যা জিজ্ঞাসা করতে পারেন:**',
          '1. জমি বেদখল বা জাল দলিল সংক্রান্ত প্রতিকার',
          '2. চেক ডিজঅনার ও পাওনা টাকা আদায়',
          '3. তালাক, দেনমোহর বা সন্তানের কাস্টডি',
          '4. আগাম জামিন, মামলা বা সাইবার ব্ল্যাকমেইলিং প্রতিকার',
          '',
          '❓ আপনার সমস্যা বা প্রশ্নটি সংক্ষেপে লিখে পাঠান—আমি প্রাসঙ্গিক আইন, করণীয় ধাপ এবং অভিজ্ঞ আইনজীবীর পরামর্শ দেব।'
        ].join('\n')
      : [
          '💡 **Assalamu Alaikum! Welcome to Law_BD AI Legal Assistant.**',
          'I can explain your rights under Bangladesh statutes (Penal Code 1860, CrPC 1898, Land Crime Act 2023, NI Act Section 138, Family Laws, Labour Act, and Cyber Security Act 2023) in simple, actionable steps.',
          '',
          '✅ **How I can help you right now:**',
          '1. Property disputes, land grabbing, or forged deed remedies',
          '2. Bounced cheques (Section 138) & money recovery deadlines',
          '3. Marriage, divorce, dower (denmohur), custody, or domestic protection',
          '4. Bail procedures, police FIRs, or cyber harassment complaints',
          '',
          '❓ Please describe what happened or ask about any Bangladesh law below — I will cite the applicable statute and match verified advocates for your case.'
        ].join('\n');

    return {
      success: true,
      reply: greetingReply,
      provider: 'Law_BD Grounded Statutory Engine',
      groundedLaw: groundedLaw ? {
        id: groundedLaw.id,
        title: groundedLaw.title,
        banglaTitle: groundedLaw.bangla_title,
        actNoYear: groundedLaw.act_no_year,
        status: groundedLaw.status,
        citations: Array.isArray(groundedLaw.acts) && groundedLaw.acts.length > 0 ? groundedLaw.acts : [groundedLaw.title]
      } : null,
      category: categoryInfo.category,
      recommendedLawyers,
      suggestedQueries,
      disclaimer: isBangla
        ? 'এটি বাংলাদেশ সরকারের আইন ডেটাবেজ ও বাংলাদেশ কোডের সংবিধিবদ্ধ তথ্যের ভিত্তিতে প্রস্তুতকৃত।'
        : 'Grounded in official Bangladesh statutory texts.'
    };
  }

  const law = groundedLaw || {
    id: 'law-constitutional-bd',
    title: 'Constitution & Statutory Laws of Bangladesh',
    bangla_title: 'বাংলাদেশের প্রচলিত সংবিধিবদ্ধ আইন',
    act_no_year: 'Bangladesh Code',
    status: 'active',
    acts: ['Bangladesh Code'],
    key_provisions: [],
    procedure_steps: [],
    required_documents: []
  };

  const isInsufficient = trimmed.length < 25;
  const lawTitle = isBangla ? (law.bangla_title || law.title) : law.title;
  const actRef = Array.isArray(law.acts) && law.acts.length > 0 ? law.acts.join(', ') : law.title;

  let reply = '';
  if (isBangla) {
    const provisions = Array.isArray(law.key_provisions) && law.key_provisions.length
      ? law.key_provisions.map(p => '• ' + p).join('\n')
      : '• এই বিষয়ে বাংলাদেশের প্রচলিত আইনে সুনির্দিষ্ট সুরক্ষা ও প্রতিকারের বিধান রয়েছে।';
    const steps = Array.isArray(law.procedure_steps) && law.procedure_steps.length
      ? law.procedure_steps.map((s, i) => formatStep(s, i)).join('\n')
      : '1. নিকটস্থ থানায় সাধারণ ডায়েরি (GD) বা এজাহার (FIR) করুন।\n2. থানা না নিলে সরাসরি ম্যাজিস্ট্রেট আদালতে নালিশি মামলা করুন।\n3. আইনজীবীর মাধ্যমে আনুষ্ঠানিক আইনি নোটিশ পাঠান।';
    const docs = Array.isArray(law.required_documents) && law.required_documents.length
      ? law.required_documents.map(d => '• ' + d).join('\n')
      : '• জাতীয় পরিচয়পত্র (NID)\n• ঘটনার তারিখ ও স্থানের বিবরণ\n• যেকোনো লিখিত চুক্তি, রশিদ বা ডিজিটাল প্রমাণ';
    const penaltiesText = law.penalties_bn || law.penalties || '';
    const followUp = isInsufficient
      ? '❓ **আরেকটু জানালে ভালো হয়:** ঘটনাটি কবে ঘটেছে এবং আপনার কাছে কি কোনো লিখিত দলিল বা ডিজিটাল প্রমাণ আছে?'
      : '❓ **একটা প্রশ্ন:** বিপক্ষ পক্ষের পূর্ণ ঠিকানা এবং কোনো সাক্ষী বা কাগজপত্র আছে কি?';

    reply = [
      '### 💡 ধাপ ১: আপনার পরিস্থিতি ও প্রযোজ্য আইন',
      `আপনার বর্ণিত বিষয়টি **${lawTitle}** (${actRef})-এর আওতায় পড়ে।`,
      '',
      provisions,
      '',
      penaltiesText ? `**${penaltiesText}**` : '',
      '',
      '---',
      '',
      '### ✅ ধাপ ২: এখনই ধারাবাহিকভাবে যা করবেন',
      steps,
      '',
      '---',
      '',
      '### 📋 ধাপ ৩: যে কাগজপত্র গুছিয়ে রাখবেন',
      docs,
      '',
      '---',
      followUp,
      '',
      '> ⚠️ এটি Law_BD ডেটাবেজের আইনি তথ্য — ব্যক্তিগত মামলার আগে অবশ্যই একজন নিবন্ধিত আইনজীবীর পরামর্শ নিন।'
    ].filter(l => l !== null && l !== undefined).join('\n');
  } else {
    const provisions = Array.isArray(law.key_provisions) && law.key_provisions.length
      ? law.key_provisions.map(p => '• ' + p).join('\n')
      : '• Relevant statutory protections apply under Bangladesh law.';
    const steps = Array.isArray(law.procedure_steps) && law.procedure_steps.length
      ? law.procedure_steps.map((s, i) => formatStep(s, i)).join('\n')
      : '1. Visit your local police station to record a General Diary (GD) or FIR.\n2. If police decline, file a complaint petition directly in the Magistrate Court.\n3. Have an enrolled advocate serve a formal legal notice.';
    const docs = Array.isArray(law.required_documents) && law.required_documents.length
      ? law.required_documents.map(d => '• ' + d).join('\n')
      : '• National ID Card (NID)\n• Chronological dates, times, and incident details\n• Written deeds, receipts, messages, or photographs';
    const penaltiesText = law.penalties || '';
    const followUp = isInsufficient
      ? '❓ **Quick question:** When did this happen, and do you have any written documents or digital screenshots?'
      : '❓ **One thing to check:** Do you have the opposing party’s address and any supporting witnesses?';

    reply = [
      '### 💡 Step 1: Understanding Your Legal Situation',
      `Your situation falls under the **${lawTitle}** (${actRef}).`,
      '',
      provisions,
      '',
      penaltiesText ? `**${penaltiesText}**` : '',
      '',
      '---',
      '',
      '### ✅ Step 2: What You Can Do Right Now (In Order)',
      steps,
      '',
      '---',
      '',
      '### 📋 Step 3: Documents to Keep Ready',
      docs,
      '',
      '---',
      followUp,
      '',
      '> ⚠️ This is legal information from the Law_BD database — always consult a registered Bangladesh Bar Council advocate before taking legal action.'
    ].filter(l => l !== null && l !== undefined).join('\n');
  }

  return {
    success: true,
    reply,
    provider: 'Law_BD Grounded Statutory Engine',
    groundedLaw: {
      id: law.id,
      title: law.title,
      banglaTitle: law.bangla_title,
      actNoYear: law.act_no_year,
      status: law.status,
      citations: Array.isArray(law.acts) && law.acts.length > 0 ? law.acts : [law.title]
    },
    category: categoryInfo.category,
    recommendedLawyers,
    suggestedQueries,
    disclaimer: isBangla
      ? 'এটি বাংলাদেশ সরকারের আইন ডেটাবেজ ও বাংলাদেশ কোডের সংবিধিবদ্ধ তথ্যের ভিত্তিতে প্রস্তুতকৃত।'
      : 'Grounded strictly in official Bangladesh statutory texts.'
  };
}

const INCIDENT_RULES = [
  {
    category: 'constitutional',
    keywords: ['fundamental rights', 'freedom of speech', 'equality', 'citizenship', 'writ', 'habeas corpus', 'mandamus', 'মৌলিক অধিকার', 'বাকস্বাধীনতা', 'রিট', 'সংবিধান'],
    lawId: 'law-constitutional-bd',
    specialistMatch: 'Constitutional Law',
    urgency: 'Constitutional Matter',
    severityAlert: 'Enforceable under Article 102 of the Constitution of Bangladesh before the High Court Division.'
  },
  {
    category: 'property-land',
    keywords: ['land', 'property', 'plot', 'encroach', 'occupy', 'grabbing', 'boundary', 'khatian', 'mutation', 'namjari', 'deed', 'dalil', 'forged', 'জমি', 'দখল', 'খতিয়ান', 'নামজারি', 'দলিল'],
    lawId: 'law-land-disputes',
    specialistMatch: 'Land & Property',
    urgency: 'High (Criminal & Civil)',
    severityAlert: 'Criminal Offence under Land Crime Prevention & Redress Act 2023. Non-bailable offence for fraudulent deeds and violent dispossession.'
  },
  {
    category: 'cybercrime-it',
    keywords: ['cyber', 'hack', 'facebook', 'whatsapp', 'photo', 'blackmail', 'extort', 'fake profile', 'online fraud', 'leak', 'viral', 'সাইবার', 'হ্যাকিং', 'ফেসবুক', 'ব্ল্যাকমেইল', 'প্রতারণা'],
    lawId: 'law-cyber-crime',
    specialistMatch: 'Cybercrime',
    urgency: 'Immediate / Urgent',
    severityAlert: 'Actionable under Cyber Security Act 2023 and Pornography Control Act 2012. CID Cyber Police hotline 01320010148 available 24/7.'
  },
  {
    category: 'women-child',
    keywords: ['dowry', 'child marriage', 'child abuse', 'sexual violence', 'harassment', 'eve teasing', 'rape', 'যৌতুক', 'বাল্যবিবাহ', 'শিশু নির্যাতন', 'ধর্ষণ'],
    lawId: 'law-domestic-violence',
    specialistMatch: 'Women & Child',
    urgency: 'Critical Emergency',
    severityAlert: 'Severe non-bailable offense prosecuted under Nari O Shishu Nirjatan Daman Ain 2000 & Dowry Prohibition Act 2018.'
  },
  {
    category: 'family',
    keywords: ['domestic violence', 'maintenance', 'guardianship', 'family disputes', 'torture by husband', 'পারিবারিক সহিংসতা', 'ভরণপোষণ', 'স্বামীর নির্যাতন'],
    lawId: 'law-domestic-violence',
    specialistMatch: 'Domestic Violence',
    urgency: 'Critical Emergency',
    severityAlert: 'Protected under Domestic Violence (Prevention and Protection) Act 2010. 109 Helpline response available 24/7.'
  },
  {
    category: 'marriage-divorce',
    keywords: ['marriage registration', 'divorce', 'talaq', 'dower', 'denmohur', 'child custody', 'তালাক', 'দেনমোহর', 'সন্তানের হেফাজত'],
    lawId: 'law-divorce-family',
    specialistMatch: 'Family & Divorce',
    urgency: 'Strict Procedure',
    severityAlert: 'Governed by Muslim Family Laws Ordinance 1961 and Family Courts Act 2023.'
  },
  {
    category: 'banking-finance',
    keywords: ['loan disputes', 'cheque dishonour', 'bounced cheque', 'financial fraud', 'ni act', '138', 'চেক ডিজঅনার', 'চেক বাউন্স', '১৩৮ ধারা'],
    lawId: 'law-cheque-dishonour',
    specialistMatch: 'Cheque Dishonour',
    urgency: 'Strict 30-Day Limitation',
    severityAlert: 'Strict 30-day statutory limitation window applies under Section 138 Negotiable Instruments Act.'
  },
  {
    category: 'labour',
    keywords: ['unpaid salary', 'wrongful termination', 'workplace harassment', 'wages', 'বকেয়া বেতন', 'বেআইনি বরখাস্ত', 'শ্রম আদালত'],
    lawId: 'law-labour-rights',
    specialistMatch: 'Labour & Workplace',
    urgency: 'Actionable Claim (30-day grievance deadline)',
    severityAlert: 'Section 33 Bangladesh Labour Act mandates filing written grievance within 30 days.'
  },
  {
    category: 'criminal',
    keywords: ['murder', 'theft', 'robbery', 'assault', 'kidnapping', 'fraud', 'forgery', 'extortion', 'bail', 'arrest', 'fir', 'থানা', 'গ্রেপ্তার', 'জামিন', 'এজাহার'],
    lawId: 'law-bail-procedure',
    specialistMatch: 'Criminal Law',
    urgency: 'Urgent Defense / FIR',
    severityAlert: 'Lodge immediate FIR under Section 154 CrPC or seek Section 498 anticipatory bail before High Court Division.'
  },
  {
    category: 'consumer',
    keywords: ['fake product', 'defective product', 'overcharging', 'adulterated food', 'mrp', 'ভেজাল পণ্য', 'নকল পণ্য'],
    lawId: 'law-consumer-rights',
    specialistMatch: 'Consumer Rights',
    urgency: '30-Day Window',
    severityAlert: 'Under Consumer Rights Protection Act 2009, complainant receives 25% of the penalty amount.'
  }
];

export function triageIncidentLocal({ incidentText = '', issueType = '' }, { laws = [], lawyers = [], emergency = [] }) {
  const text = `${incidentText} ${issueType}`.toLowerCase();
  let bestMatch = INCIDENT_RULES[1];
  let highestScore = 0;

  for (const rule of INCIDENT_RULES) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (text.includes(kw.toLowerCase())) score += 2;
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = rule;
    }
  }

  const primaryLaw = laws.find(l => l.id === bestMatch.lawId) || retrieveRelevantLaws(text, laws) || laws[0];
  const matchedLawyers = lawyers
    .filter(l => Array.isArray(l.specialties) && l.specialties.some(s =>
      s.toLowerCase().includes(bestMatch.specialistMatch.toLowerCase()) ||
      bestMatch.specialistMatch.toLowerCase().includes(s.toLowerCase())
    ))
    .slice(0, 3);

  return {
    success: true,
    analysis: {
      category: primaryLaw?.category_label || bestMatch.category,
      urgency: bestMatch.urgency,
      severityAlert: bestMatch.severityAlert,
      primaryStatute: primaryLaw?.acts?.[0] || primaryLaw?.title || 'Bangladesh Code',
      lawId: primaryLaw?.id,
      lawTitle: primaryLaw?.title,
      banglaTitle: primaryLaw?.bangla_title,
      simpleSummary: primaryLaw?.simple_summary,
      simpleSummaryBn: primaryLaw?.simple_summary_bn,
      keyProvisions: primaryLaw?.key_provisions || [],
      penalties: primaryLaw?.penalties,
      penaltiesBn: primaryLaw?.penalties_bn,
      procedureSteps: primaryLaw?.procedure_steps || [],
      requiredDocuments: primaryLaw?.required_documents || [],
      immediateActions: primaryLaw?.immediate_actions || []
    },
    recommendedLawyers: matchedLawyers.length ? matchedLawyers : lawyers.slice(0, 3),
    emergencyHelplines: (emergency || []).slice(0, 4)
  };
}
