"use client";

import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useEffect, useCallback } from "react";

type Language = "en" | "bn";

interface ContentDict {
  nav: {
    about: string;
    courses: string;
    gallery: string;
    curriculum: string;
    faq: string;
    contact: string;
  };
  hero: {
    badge: string;
    titlePrimary: string;
    titleHighlight: string;
    titleSecondary: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
  };
  detailsSection: {
    tag: string;
    title: string;
    subtitle: string;
    levelLabel: string;
    levels: {
      id: "N5" | "N4" | "N3";
      levelName: string;
      levelKanji: string;
      tier: string;
      fee: string;
      targetAudience: string;
      kanjiCount: string;
      vocabCount: string;
      studyHours: string;
      duration: string;
      grammarScope: string;
      listeningReading: string;
      examPattern: string;
      careerVisaScope: string;
      keyTopics: string[];
    }[];
  };
  visuals: {
    tag: string;
    title: string;
    subtitle: string;
    photos: {
      src: string;
      title: string;
      subtitle: string;
      location: string;
    }[];
  };
  features: {
    tag: string;
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  faq: {
    tag: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  contact: {
    tag: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressVal: string;
    hoursLabel: string;
    hoursVal: string;
    emailLabel: string;
    emailVal: string;
    phoneLabel: string;
    phoneVal: string;
    formTitle: string;
    formDesc: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    levelSelectPlaceholder: string;
    messagePlaceholder: string;
    submitBtn: string;
  };
  footer: {
    brandBio: string;
    quickLinks: string;
    curriculumLinks: string;
    rights: string;
    developerCredit: string;
  };
}

const CONTENT: Record<Language, ContentDict> = {
  en: {
    nav: {
      about: "About",
      courses: "JLPT Levels",
      gallery: "Japan Insights",
      curriculum: "Syllabus Breakdown",
      faq: "FAQ",
      contact: "Contact",
    },
    hero: {
      badge: "Premier Japanese Language & Cultural Academy",
      titlePrimary: "Master Japanese with Precision.",
      titleHighlight: "Journey from N5 to N3",
      titleSecondary: "for Higher Education and Careers in Japan.",
      subtitle:
        "Asian Nihongo Gakku provides rigorous, standardized Japanese language education. Designed specifically for university aspirants, technical interns, and professionals seeking JLPT certification.",
      ctaPrimary: "Explore JLPT Levels",
      ctaSecondary: "Academic Syllabus",
      stats: [
        { value: "JLPT N5–N3", label: "Structured Curriculum" },
        { value: "100% Certified", label: "Native & JLPT Faculty" },
        { value: "95%+", label: "JLPT Examination Pass Rate" },
        { value: "500+", label: "Scholars & Visa Recipients" },
      ],
    },
    detailsSection: {
      tag: "Comprehensive Academic Framework",
      title: "JLPT Proficiency Levels (N5 to N3)",
      subtitle:
        "Detailed breakdown of competence criteria, Kanji characters, vocabulary volume, and legal visa eligibility for each Japanese Language Proficiency Test tier.",
      levelLabel: "Level",
      levels: [
        {
          id: "N5",
          levelName: "JLPT N5 — Foundational Japanese",
          levelKanji: "入門・基礎 (Basic Foundation)",
          tier: "Beginner Stage",
          fee: "৳10,000",
          targetAudience: "Absolute beginners with zero prior Japanese knowledge. Mandatory benchmark for Japanese Language School student visas.",
          kanjiCount: "103 Kanji Characters",
          vocabCount: "~800 Essential Words",
          studyHours: "150 – 200 Academic Hours",
          duration: "3 – 4 Months (Regular Pace)",
          grammarScope:
            "Basic SOV sentence construction, polite copula (です/だ), basic particles (は, が, を, に, で, へ, と), core verb conjugations (ます-form, て-form, ない-form, past tense た-form).",
          listeningReading:
            "Ability to read Hiragana, Katakana, and standard N5 Kanji used in daily life. Comprehend slow, clear, short dialogues in classroom and grocery settings.",
          examPattern: "Language Knowledge (Vocabulary): 20 min | Language Knowledge (Grammar & Reading): 40 min | Listening: 30 min.",
          careerVisaScope: "Meets Certificate of Eligibility (COE) 150-hour study requirement for Japanese Language School admission.",
          keyTopics: [
            "Complete Mastery of Hiragana & Katakana Scripts",
            "Core Daily Life Expressions & Self-Introduction",
            "Numbers, Time, Calendar Dates & Counters",
            "Essential Verbs: Movements, Actions & State",
            "Official JLPT N5 Sample Examination Drills",
          ],
        },
        {
          id: "N4",
          levelName: "JLPT N4 — Elementary Proficiency",
          levelKanji: "初級 (Elementary Communication)",
          tier: "Intermediate Preparatory",
          fee: "৳8,000",
          targetAudience:
            "Graduates of N5 aiming for conversational independence, Specified Skilled Worker (SSW 1) basic pathway, and technical internship programs in Japan.",
          kanjiCount: "300 Kanji Characters",
          vocabCount: "~1,500 Daily Vocabulary Words",
          studyHours: "300 – 400 Cumulative Hours",
          duration: "4 – 5 Months (Regular Pace)",
          grammarScope:
            "Complex sentence conjunctions, conditional forms (ば, たら, なら), potential forms (できる), passive (られる), causative (させる), and polite request patterns.",
          listeningReading:
            "Read and comprehend passages on everyday topics written in basic vocabulary and Kanji. Follow spoken everyday conversations spoken at slightly moderated speed.",
          examPattern: "Language Knowledge (Vocabulary): 25 min | Language Knowledge (Grammar & Reading): 55 min | Listening: 35 min.",
          careerVisaScope:
            "Qualifying language requirement for SSW (Specified Skilled Worker Category 1) and vocational institution admission across Japan.",
          keyTopics: [
            "200 Additional Everyday Kanji & Radicals",
            "Conversational Fluency in Everyday Public Scenarios",
            "Workplace Manners, Etiquette & Basic Instructions",
            "Reading Short Paragraphs & Practical Bulletins",
            "Timed JLPT N4 Listening Comprehension Modules",
          ],
        },
        {
          id: "N3",
          levelName: "JLPT N3 — Intermediate Mastery",
          levelKanji: "中級 (Intermediate Independence)",
          tier: "Professional Gateway",
          fee: "৳5,000",
          targetAudience:
            "Students planning for undergraduate degrees in Japan, IT & engineering employment, healthcare/nursing caregiving, or corporate corporate careers.",
          kanjiCount: "650 Kanji Characters",
          vocabCount: "~3,750 Contextual Words",
          studyHours: "600 – 700 Cumulative Hours",
          duration: "5 – 6 Months (Dedicated Pace)",
          grammarScope:
            "Nuanced discourse markers, expressing conjecture, obligation, giving and receiving (授受表現), introduction to formal Keigo (Sonkeigo and Kenjougo).",
          listeningReading:
            "Read newspaper headlines, editorial columns, and operational workplace instructions. Understand spoken dialogue at near-native speed with context.",
          examPattern: "Language Knowledge (Vocabulary): 30 min | Language Knowledge (Grammar & Reading): 70 min | Listening: 40 min.",
          careerVisaScope:
            "Standard corporate threshold for white-collar jobs, bilingual IT engineers, university admissions, and long-term career residency in Japan.",
          keyTopics: [
            "350+ Advanced Kanji Compounds (Jukugo)",
            "Business Communication, Formal Emails & Polite Keigo",
            "Advanced Reading Strategies for Complex Passages",
            "Live Audio Comprehension at Natural Japanese Pace",
            "Comprehensive JLPT N3 Simulated Mock Tests",
          ],
        },
      ],
    },
    visuals: {
      tag: "Visual Highlights",
      title: "Life, Culture & Academic Excellence in Japan",
      subtitle:
        "From the historical peaks of Mount Fuji to Tokyo's cutting-edge metropolitan districts, language is your bridge to thriving in Japan.",
      photos: [
        {
          src: "/japan-fuji-pagoda.jpg",
          title: "Chureito Pagoda & Mount Fuji",
          subtitle: "A timeless symbol of Japanese perseverance and cultural harmony.",
          location: "Yamanashi Prefecture",
        },
        {
          src: "/japan-tokyo.jpg",
          title: "Tokyo Metropolitan Skyline",
          subtitle: "Asia's leading epicenter for technological careers, finance, and global commerce.",
          location: "Tokyo, Japan",
        },
        {
          src: "/japan-cherry-fuji.jpg",
          title: "Sakura Season over Mount Fuji",
          subtitle: "Celebrating spring renewal and the academic commencement calendar in Japan.",
          location: "Lake Kawaguchiko",
        },
        {
          src: "/japan-shibuya.jpg",
          title: "Shibuya Crossing & Urban Dynamics",
          subtitle: "The pulse of international youth culture, language exchange, and enterprise.",
          location: "Shibuya, Tokyo",
        },
        {
          src: "/japan-street.jpg",
          title: "Traditional Heritage Alleys",
          subtitle: "Preserving centuries of linguistic tradition, hospitality, and omotenashi values.",
          location: "Kyoto / Gion District",
        },
      ],
    },
    features: {
      tag: "Academic Methodology",
      title: "Why Asian Nihongo Gakku?",
      subtitle: "Our institutional principles ensure deep structural comprehension rather than rote memorization.",
      items: [
        {
          title: "Standardized JLPT Curriculum",
          desc: "Our syllabus is rigorously mapped against official Japan Foundation standards for N5, N4, and N3 examinations.",
        },
        {
          title: "Native & Certified Faculty",
          desc: "Instruction led by educators with lived experience in Japan, emphasizing natural accentuation and contextual usage.",
        },
        {
          title: "Authentic Mock Exam Simulators",
          desc: "Timed modular testing replicating exact JLPT question architecture, listening acoustics, and answer-sheet scoring.",
        },
        {
          title: "Academic Documentation Guidance",
          desc: "Comprehensive advisory on Certificate of Eligibility (COE) submission, study plan drafting, and university selection.",
        },
        {
          title: "Keigo & Workplace Protocol",
          desc: "Specialized focus on honorific speech and corporate etiquette essential for technical and engineering interviews.",
        },
        {
          title: "Continuous Digital Resource Access",
          desc: "Extensive repository of Kanji radicals, audio listening drills, and vocabulary databases for self-paced revision.",
        },
      ],
    },
    faq: {
      tag: "Frequently Asked Questions",
      title: "Curriculum & Academic Inquiries",
      subtitle: "Clear answers to guide your Japanese language learning roadmap.",
      items: [
        {
          q: "What prerequisites are required to start the JLPT N5 curriculum?",
          a: "No prior knowledge of the Japanese language is needed. Our N5 syllabus begins from the very foundation—correct stroke orders for Hiragana and Katakana, followed systematically by phonetic pronunciation and basic grammatical particles.",
        },
        {
          q: "How many months of study are recommended to advance from N5 to N3?",
          a: "For dedicated students studying 8 to 10 hours weekly, reaching JLPT N3 typically requires 12 to 15 months of consistent, structured instruction. Each level builds cumulatively upon the previous tier's Kanji and grammatical structures.",
        },
        {
          q: "Is JLPT N4 sufficient for Specified Skilled Worker (SSW) visas in Japan?",
          a: "Yes. For most Specified Skilled Worker (SSW 1) occupational categories—including Caregiving, Food Service, Agriculture, and Construction—a certified JLPT N4 or JFT-Basic certificate fulfills the official Japanese government language prerequisite.",
        },
        {
          q: "What study materials and textbooks are utilized throughout the courses?",
          a: "Our core curriculum utilizes the internationally accredited Minna no Nihongo series (Books 1 & 2) alongside proprietary JLPT Kanji workbooks, listening CDs, and past exam question papers authorized for test preparation.",
        },
        {
          q: "Does Asian Nihongo Gakku assist with student visa applications to Japan?",
          a: "Yes. We advise enrolled students on educational visa pathways, partnering with recognized Japanese Language Institutes in Tokyo, Osaka, and Fukuoka to assist with document preparation and translation.",
        },
      ],
    },
    contact: {
      tag: "Academic Office",
      title: "Contact Asian Nihongo Gakku",
      subtitle: "Reach out to our academic counselors for syllabus details, batch schedules, and consultation.",
      addressLabel: "Campus Location",
      addressVal: "Asian Nihongo Gakku Academy, Dhaka, Bangladesh",
      hoursLabel: "Academic Hours",
      hoursVal: "Sunday – Friday: 10:00 AM – 8:00 PM (Closed Saturdays)",
      emailLabel: "Official Correspondence",
      emailVal: "academic@asiannihongogakku.com",
      phoneLabel: "Admissions Desk",
      phoneVal: "+880 1700-000000 / +880 1800-000000",
      formTitle: "Submit Academic Inquiry",
      formDesc: "Have questions about the N5–N3 curriculum? Complete the form and our advisor will reply promptly.",
      namePlaceholder: "Your Full Name",
      phonePlaceholder: "Phone / WhatsApp Number",
      emailPlaceholder: "Email Address",
      levelSelectPlaceholder: "Select Level of Interest",
      messagePlaceholder: "Inquire about syllabus, schedule, or Japanese academic pathways...",
      submitBtn: "Send Inquiry",
    },
    footer: {
      brandBio:
        "Asian Nihongo Gakku is a dedicated Japanese language academy in Bangladesh committed to excellence in JLPT N5–N3 preparation, cultural literacy, and higher education guidance for Japan.",
      quickLinks: "Navigation",
      curriculumLinks: "Academic Levels",
      rights: "All rights reserved. Asian Nihongo Gakku.",
      developerCredit: "Developed by Fahmida Akter Nupur",
    },
  },
  bn: {
    nav: {
      about: "পরিচিতি",
      courses: "জেএলপিটি লেভেল",
      gallery: "জাপান গ্যালারি",
      curriculum: "সিলেবাস বিবরণ",
      faq: "সাধারণ জিজ্ঞাসা",
      contact: "যোগাযোগ",
    },
    hero: {
      badge: "জাপানি ভাষা ও সংস্কৃতি শিক্ষা কেন্দ্র",
      titlePrimary: "সঠিক পদ্ধতিতে জাপানি ভাষা শিখুন।",
      titleHighlight: "N5 থেকে N3 পর্যন্ত পূর্ণাঙ্গ প্রস্তুতি",
      titleSecondary: "জাপানে উচ্চশিক্ষা ও ক্যারিয়ারের নির্ভরযোগ্য পথ।",
      subtitle:
        "এশিয়ান নিহঙ্গ গাক্কু আন্তর্জাতিক মানসম্মত জাপানি ভাষা শিক্ষা প্রদান করে। যারা জাপানি বিশ্ববিদ্যালয়ে ভর্তি, কারিগরি ইন্টার্নশিপ বা কর্মসংস্থানের জন্য JLPT পরীক্ষায় উত্তীর্ণ হতে চান, তাদের জন্য আমাদের কোর্স বিশেষভাবে প্রণীত।",
      ctaPrimary: "কোর্স সিলেবাস দেখুন",
      ctaSecondary: "একাডেমিক তথ্য",
      stats: [
        { value: "JLPT N5–N3", label: "ধারাবাহিক পাঠ্যক্রম" },
        { value: "১০০% সার্টিফাইড", label: "অভিজ্ঞ ও জাপানে প্রশিক্ষণপ্রাপ্ত শিক্ষক" },
        { value: "৯৫%+", label: "জেএলপিটি পাসের হার" },
        { value: "৫০০+", label: "সফল শিক্ষার্থী ও ভিসা প্রাপক" },
      ],
    },
    detailsSection: {
      tag: "বিস্তারিত পাঠ্যক্রম রূপরেখা",
      title: "জেএলপিটি লেভেল বিবরণ (N5 থেকে N3)",
      subtitle:
        "জাপানিজ ল্যাঙ্গুয়েজ প্রফিসিয়েন্সি টেস্টের প্রতিটি লেভেলের কানজি সংখ্যা, শব্দভাণ্ডার, ব্যাকরণ এবং ভিসা উপযোগীতার স্পষ্ট ও পূর্ণাঙ্গ রূপরেখা।",
      levelLabel: "লেভেল",
      levels: [
        {
          id: "N5",
          levelName: "JLPT N5 — প্রাথমিক ফাউন্ডেশন",
          levelKanji: "入門・基礎 (প্রাথমিক ভিত্তি)",
          tier: "শুরুর স্তর",
          fee: "১০,০০০ ৳",
          targetAudience: "সম্পূর্ণ নতুন শিক্ষার্থী যাদের জাপানি ভাষায় পূর্বজ্ঞান নেই। জাপানের ল্যাঙ্গুয়েজ স্কুলে স্টুডেন্ট ভিসার জন্য ন্যূনতম আবশ্যিক যোগ্যতা।",
          kanjiCount: "১০৩টি মৌলিক কানজি",
          vocabCount: "প্রায় ৮০০টি প্রয়োজনীয় শব্দ",
          studyHours: "১৫০ – ২০০ পাঠ ঘণ্টা",
          duration: "৩ – ৪ মাস (নিয়মিত ক্লাস)",
          grammarScope:
            "মৌলিক বাক্য গঠন (SOV), পোলাইট রূপ (です/だ), আবশ্যকীয় পার্টিকেল (は, が, を, に, で, へ, と), ক্রিয়াপদের রূপান্তর (ます-ফর্ম, て-ফর্ম, ない-ফর্ম, た-ফর্ম)।",
          listeningReading:
            "হিরাগানা, কাতাকানা এবং মৌলিক N5 কানজিতে লেখা বাক্য পড়তে পারা। ক্লাসরুম ও দৈনন্দিন কেনাকাটায় ব্যবহৃত ধীরগতির সংক্ষিপ্ত কথোপকথন বুঝতে পারা।",
          examPattern: "শব্দজ্ঞান (Vocabulary): ২০ মিনিট | ব্যাকরণ ও রিডিং: ৪০ মিনিট | লিসেনিং: ৩০ মিনিট।",
          careerVisaScope: "জাপানের ল্যাঙ্গুয়েজ স্কুলে ভর্তির জন্য Certificate of Eligibility (COE)-র ১৫০ ঘণ্টার ভাষা শিক্ষার শর্ত পূরণ করে।",
          keyTopics: [
            "হিরাগানা ও কাতাকানা অক্ষরের সম্পূর্ণ নির্ভুল লিখন ও পাঠ",
            "দৈনন্দিন শুভেচ্ছা বিনিময় ও নিজের আত্মপরিচয় প্রদান",
            "সংখ্যা, সময়, ক্যালেন্ডারের তারিখ ও গণনা পদ্ধতি",
            "মৌলিক ক্রিয়াপদ: দৈনন্দিন কাজকর্ম ও গতিবিধি",
            "অফিসিয়াল JLPT N5 প্রশ্নপত্রের নিয়মিত অনুশীলন",
          ],
        },
        {
          id: "N4",
          levelName: "JLPT N4 — দ্বিতীয় ধাপ (এলিমেন্টারি)",
          levelKanji: "初級 (প্রাথমিক কথোপকথন)",
          tier: "মধ্যবর্তী প্রস্তুতি",
          fee: "৮,০০০ ৳",
          targetAudience:
            "N5 সম্পন্নকারী শিক্ষার্থী যারা সাবলীল কথোপকথন, জাপানে টেকনিক্যাল ইন্টার্নশিপ অথবা স্পেসিফাইড স্কিল্ড ওয়ার্কার (SSW 1) ভিসার জন্য প্রস্তুত হচ্ছেন।",
          kanjiCount: "৩০০টি কানজি বর্ণ",
          vocabCount: "প্রায় ১,৫০০টি ব্যবহারিক শব্দ",
          studyHours: "৩০০ – ৪০০ মোট পাঠ ঘণ্টা",
          duration: "৪ – ৫ মাস (নিয়মিত ক্লাস)",
          grammarScope:
            "যৌগিক বাক্য সংযোজক, শর্তসূচক বাক্য (ば, たら, なら), সামর্থ্যসূচক রূপ (できる), কর্মবাচ্য (られる), প্রযোজক ক্রিয়া (させる) এবং শিষ্টাচারমূলক অনুরোধ।",
          listeningReading:
            "দৈনন্দিন জীবনের পরিচিত বিষয়ে লেখা ছোট অনুচ্ছেদ ও নোটিশ সহজে পড়তে পারা। স্বাভাবিক গতির চেয়ে কিছুটা ধীরগতির দৈনন্দিন কথোপকথন অনুধাবন করা।",
          examPattern: "শব্দজ্ঞান: ২৫ মিনিট | ব্যাকরণ ও রিডিং: ৫৫ মিনিট | লিসেনিং: ৩৫ মিনিট।",
          careerVisaScope:
            "জাপানে SSW (Specified Skilled Worker 1) ভিসা এবং বৃত্তিমূলক ভোকেশনাল কলেজে ভর্তির সরকারি মানদণ্ড।",
          keyTopics: [
            "অতিরিক্ত ২০০টি ব্যবহারিক কানজি ও রেডিক্যালস",
            "দৈনন্দিন সামাজিক ও দাপ্তরিক পরিবেশে সাবলীল কথা বলা",
            "জাপানি কর্মক্ষেত্রের শিষ্টাচার ও সাধারণ নির্দেশনা",
            "ছোট ছোট নোটিশ, ইমেইল ও অনুচ্ছেদ পাঠের দক্ষতা",
            "টাইমারভিত্তিক JLPT N4 লিসেনিং মডিউল অনুশীলন",
          ],
        },
        {
          id: "N3",
          levelName: "JLPT N3 — মধ্যবর্তী দক্ষতা (ইন্টারমিডিয়েট)",
          levelKanji: "中級 (স্বাধীন যোগাযোগ)",
          tier: "পেশাগত ও উচ্চশিক্ষার স্তর",
          fee: "৫,০০০ ৳",
          targetAudience:
            "জাপানি বিশ্ববিদ্যালয়ে আন্ডারগ্র্যাজুয়েট ডিগ্রি, আইটি বা ইঞ্জিনিয়ারিং কর্মসংস্থান, কেয়ারগিভিং এবং সরাসরি পেশাগত চাকরির লক্ষ্য রাখা শিক্ষার্থীরা।",
          kanjiCount: "৬৫০টি উন্নত কানজি",
          vocabCount: "প্রায় ৩,৭৫০টি প্রাতিষ্ঠানিক শব্দ",
          studyHours: "৬০০ – ৭০০ মোট পাঠ ঘণ্টা",
          duration: "৫ – ৬ মাস (নির্ধারিত গতি)",
          grammarScope:
            "সূক্ষ্ম অর্থবহ ব্যাকরণিক প্যাটার্ন, অনুমান ও বাধ্যবাধকতা প্রকাশ, আদান-প্রদানমূলক অভিব্যক্তি (授受表現), সম্মানসূচক ভাষা কেইগো (Sonkeigo ও Kenjougo)-র সূচনা।",
          listeningReading:
            "সংবাদপত্রের শিরোনাম, সংক্ষিপ্ত নিবন্ধ ও অফিসের নির্দেশনা পাঠ। স্বাভাবিক জাপানি গতিতে চলা কথোপকথনের সারমর্ম ও প্রেক্ষাপট বোঝা।",
          examPattern: "শব্দজ্ঞান: ৩০ মিনিট | ব্যাকরণ ও রিডিং: ৭০ মিনিট | লিসেনিং: ৪০ মিনিট।",
          careerVisaScope:
            "হোয়াইট-কলার চাকরি, আইটি ইঞ্জিনিয়ার, কেয়ারগিভার এবং জাপানি বিশ্ববিদ্যালয়গুলোতে উচ্চশিক্ষার প্রধান মানদণ্ড।",
          keyTopics: [
            "৩৫০টির বেশি উন্নত কানজি শব্দযুগল (জুকুগো)",
            "ব্যবসায়িক যোগাযোগ, ফরমাল ইমেইল ও মার্জিত কেইগো",
            "জটিল অনুচ্ছেদ থেকে দ্রুত সঠিক উত্তর চিহ্নিত করার কৌশল",
            "স্বাভাবিক জাপানি গতির অডিও কথোপকথন বিশ্লেষণ",
            "সম্পূর্ণ সিমুলেটেড JLPT N3 মক টেস্ট সিরিজ",
          ],
        },
      ],
    },
    visuals: {
      tag: "জাপান চিত্রশালা",
      title: "জাপানের জীবন, সংস্কৃতি ও শিক্ষাঙ্গন",
      subtitle:
        "ঐতিহাসিক মাউন্ট ফুজির প্রশান্তি থেকে টোকিওর আধুনিকতম প্রযুক্তি কেন্দ্র—ভাষা শিক্ষাই আপনার জাপানের সম্ভাবনাময় ভবিষ্যতের সেতুবন্ধন।",
      photos: [
        {
          src: "/japan-fuji-pagoda.jpg",
          title: "চুরেইতো প্যাগোডা ও মাউন্ট ফুজি",
          subtitle: "জাপানি ঐতিহ্য, নান্দনিকতা ও নিষ্ঠার চিরন্তন প্রতীক।",
          location: "ইয়ামানায়াশি প্রশাসনিক অঞ্চল",
        },
        {
          src: "/japan-tokyo.jpg",
          title: "টোকিও মেট্রোপলিটন স্কাইলাইন",
          subtitle: "প্রযুক্তি, ফাইন্যান্স ও আন্তর্জাতিক বাণিজ্যে বিশ্বের অন্যতম প্রধান কেন্দ্র।",
          location: "টোকিও, জাপান",
        },
        {
          src: "/japan-cherry-fuji.jpg",
          title: "সাকুরা পুষ্প ও মাউন্ট ফুজি",
          subtitle: "বসন্তের আগমন ও জাপানি শিক্ষাবর্ষ শুরুর চিরচেনা মনোরম দৃশ্য।",
          location: "কাওয়াগুচিকো হ্রদ",
        },
        {
          src: "/japan-shibuya.jpg",
          title: "শিবুয়া ক্রসিং ও আধুনিক জীবন",
          subtitle: "বিশ্বের ব্যস্ততম মোড় এবং তরুণদের ভাষা ও সংস্কৃতির মিলনস্থল।",
          location: "শিবুয়া, টোকিও",
        },
        {
          src: "/japan-street.jpg",
          title: "ঐতিহাসিক জাপানি গলি ও লণ্ঠন",
          subtitle: "শত শত বছরের জাপানি আতিথেয়তা ও ঐতিহ্যের অপরূপ সংরক্ষণ।",
          location: "কিয়োটো / গিয়ন এলাকা",
        },
      ],
    },
    features: {
      tag: "একাডেমিক বৈশিষ্ট্য",
      title: "কেন এশিয়ান নিহঙ্গ গাক্কু?",
      subtitle: "শুধু মুখস্থ নয়, ভাষার গভীর ব্যাকরণিক কাঠামো এবং বাস্তব প্রয়োগের ওপর আমাদের বিশেষ জোর।",
      items: [
        {
          title: "জেএলপিটি মানসম্মত পাঠ্যক্রম",
          desc: "জাপান ফাউন্ডেশন এবং জেইইএস-এর অফিশিয়াল নির্দেশিকা অনুসারে N5, N4 ও N3 সিলেবাস পরিচালিত হয়।",
        },
        {
          title: "দক্ষ ও সার্টিফাইড শিক্ষক",
          desc: "জাপানে বসবাস ও উচ্চশিক্ষার অভিজ্ঞতাসম্পন্ন শিক্ষকদের দ্বারা নির্ভুল উচ্চারণ ও উচ্চারণরীতি প্রশিক্ষণ।",
        },
        {
          title: "বাস্তবধর্মী মক টেস্ট ব্যবস্থা",
          desc: "আসল পরীক্ষার মতো সময় মেপে প্রশ্ন সমাধান, লিসেনিং অডিও ড্রিল এবং উত্তরপত্র যাচাই।",
        },
        {
          title: "ভিসা ও স্টাডি প্ল্যান পরামর্শ",
          desc: "Certificate of Eligibility (COE) আবেদন, স্টাডি প্ল্যান তৈরি এবং সঠিক শিক্ষা প্রতিষ্ঠান নির্বাচনে পরামর্শ।",
        },
        {
          title: "কেইগো ও কর্মক্ষেত্রের শিষ্টাচার",
          desc: "জাপানি করপোরেট ও চাকরির ইন্টারভিউতে উত্তীর্ণ হওয়ার জন্য প্রয়োজনীয় মার্জিত ভাষার ব্যবহার শেখানো হয়।",
        },
        {
          title: "ডিজিটাল শিখন সহায়ক উপকরণ",
          desc: "কানজি চার্ট, অডিও লিসেনিং ফাইল ও ভোকেবুলারি শিট যা শিক্ষার্থীদের নিয়মিত অনুশীলনে সহায়তা করে।",
        },
      ],
    },
    faq: {
      tag: "সাধারণ জিজ্ঞাসা",
      title: "সিলেবাস ও ভর্তি সংক্রান্ত প্রশ্নোত্তর",
      subtitle: "আপনার জাপানি ভাষা শিক্ষার পরিকল্পনাকে স্পষ্ট করতে প্রয়োজনীয় তথ্যাবলি।",
      items: [
        {
          q: "জেএলপিটি N5 শুরু করতে কি কোনো পূর্ব অভিজ্ঞতা দরকার?",
          a: "না, কোনো পূর্ব অভিজ্ঞতার প্রয়োজন নেই। আমাদের কোর্স শুরু হয় একেবারে বর্ণমালা হিরাগানা ও কাতাকানা লিখন এবং মৌলিক উচ্চারণ থেকে।",
        },
        {
          q: "N5 থেকে N3 পর্যন্ত পৌঁছাতে সাধারণত কত সময় লাগে?",
          a: "নিয়মিত প্রতি সপ্তাহে ৮-১০ ঘণ্টা পাঠচর্চা করলে সাধারণত ১২ থেকে ১৫ মাসের মধ্যে একজন শিক্ষার্থী N3 স্তরে পৌঁছাতে সক্ষম হন।",
        },
        {
          q: "জাপানে SSW (স্পেসিফাইড স্কিল্ড ওয়ার্কার) ভিসার জন্য কোন লেভেল দরকার?",
          a: "বেশিরভাগ ক্যাটাগরির জন্য (যেমন কেয়ারগিভিং, ফুড সার্ভিস, কৃষি) JLPT N4 বা JFT-Basic সনদ থাকা বাধ্যতামূলক।",
        },
        {
          q: "ক্লাসে কোন কোন পাঠ্যবই ব্যবহার করা হয়?",
          a: "বিশ্বস্বীকৃত মিন্না নো নিহঙ্গো (১ম ও ২য় খণ্ড), কানজি মাস্টার সিরিজ এবং বিগত বছরগুলোর অফিসিয়াল প্রশ্নপত্র অনুসরণ করা হয়।",
        },
        {
          q: "এশিয়ান নিহঙ্গ গাক্কু কি ভিসা প্রসেসিংয়ের তথ্য দিয়ে সহায়তা করে?",
          a: "হ্যাঁ, আমাদের শিক্ষার্থীরা জাপানের বিভিন্ন স্বনামধন্য ল্যাঙ্গুয়েজ স্কুল ও বিশ্ববিদ্যালয়ে আবেদনের প্রয়োজনীয় ডকুমেন্টেশন বিষয়ে দিকনির্দেশনা পান।",
        },
      ],
    },
    contact: {
      tag: "যোগাযোগ",
      title: "একাডেমিক অফিসের সাথে যোগাযোগ",
      subtitle: "সিলেবাসের বিস্তারিত, ব্যাচের সময়সূচি বা যেকোনো একাডেমিক জিজ্ঞাসার জন্য আমাদের সাথে কথা বলুন।",
      addressLabel: "ক্যাম্পাসের ঠিকানা",
      addressVal: "এশিয়ান নিহঙ্গ গাক্কু একাডেমি, ঢাকা, বাংলাদেশ",
      hoursLabel: "অফিস সময়",
      hoursVal: "রবিবার – শুক্রবার: সকাল ১০:০০ – রাত ৮:০০ (শনিবার বন্ধ)",
      emailLabel: "অফিসিয়াল ইমেইল",
      emailVal: "academic@asiannihongogakku.com",
      phoneLabel: "হেল্পলাইন ডেস্ক",
      phoneVal: "+880 1700-000000 / +880 1800-000000",
      formTitle: "তথ্য ও পরামর্শ বার্তা পাঠান",
      formDesc: "কোর্স বা সিলেবাস সম্পর্কে জানতে নিচে আপনার তথ্য দিন, আমাদের একাডেমিক কাউন্সিলর আপনার সাথে যোগাযোগ করবেন।",
      namePlaceholder: "আপনার পুরো নাম",
      phonePlaceholder: "ফোন / হোয়াটসঅ্যাপ নম্বর",
      emailPlaceholder: "ইমেইল ঠিকানা",
      levelSelectPlaceholder: "আগ্রহী লেভেল বেছে নিন",
      messagePlaceholder: "সিলেবাস বা জাপানে ভাষা শিক্ষা সংক্রান্ত আপনার প্রশ্ন লিখুন...",
      submitBtn: "বার্তা পাঠান",
    },
    footer: {
      brandBio:
        "এশিয়ান নিহঙ্গ গাক্কু বাংলাদেশের একটি দায়িত্বশীল জাপানি ভাষা প্রশিক্ষণ একাডেমি, যা JLPT N5–N3 প্রস্তুতি এবং জাপানে উচ্চশিক্ষার নির্ভরযোগ্য পরামর্শ প্রদানে অঙ্গীকারবদ্ধ।",
      quickLinks: "নেভিগেশন",
      curriculumLinks: "একাডেমিক লেভেল",
      rights: "সর্বস্বত্ব সংরক্ষিত। এশিয়ান নিহঙ্গ গাক্কু।",
      developerCredit: "Developed by Fahmida Akter Nupur",
    },
  },
};

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [selectedLevel, setSelectedLevel] = useState<"N5" | "N4" | "N3">("N5");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const t = CONTENT[lang];

  const currentLevelData = t.detailsSection.levels.find((l) => l.id === selectedLevel) || t.detailsSection.levels[0];

  const navigateTo = useCallback((path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();

    if (path === "/" || path === "#" || !path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (window.location.pathname !== "/" || window.location.hash) {
        window.history.pushState(null, "", "/");
      }
      return;
    }

    const targetId = path.replace(/^\//, "").replace(/^#/, "");
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    const cleanPath = `/${targetId}`;
    if (window.location.pathname !== cleanPath || window.location.hash) {
      window.history.pushState(null, "", cleanPath);
    }
  }, []);

  // Ensure page refresh always stays at the top of Home (/) and disable browser scroll restoration
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Always scroll instantly to the top on page load/refresh
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Always reset path to clean "/" on load/refresh so it stays on home page
    if (window.location.pathname !== "/" || window.location.hash) {
      window.history.replaceState(null, "", "/");
    }
  }, []);

  // Handle browser back and forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/^\//, "");
      if (path) {
        const el = document.getElementById(path);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Track scroll position to reveal the navigation bar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll spy to detect active section for navigation underline
  useEffect(() => {
    const sectionIds = ["about", "courses", "curriculum", "gallery", "faq", "contact"];
    const handleScrollSpy = () => {
      if (window.scrollY < 120) {
        setActiveSection("");
        return;
      }
      if (window.innerHeight + Math.round(window.scrollY) >= document.documentElement.scrollHeight - 60) {
        setActiveSection("contact");
        return;
      }
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 150) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScrollSpy();
    window.addEventListener("scroll", handleScrollSpy, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  return (
    <div dir="ltr" className="min-h-screen w-full max-w-full overflow-x-clip bg-white dark:bg-black text-slate-800 dark:text-slate-100 font-sans transition-colors duration-200">
      
      {/* ── Floating Pill Navigation Bar ───────────────────── */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-5 transition-all duration-300">
        <div className="max-w-[1400px] mx-auto">
          <div
            className={`flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 ${
              isScrolled || mobileMenuOpen
                ? "bg-white/95 dark:bg-zinc-950/95 backdrop-blur-lg border border-slate-200/80 dark:border-zinc-800/80 shadow-lg shadow-black/5 dark:shadow-black/40"
                : "bg-black/35 backdrop-blur-md border border-white/20 shadow-none"
            }`}
          >

            {/* Logo + Brand */}
            <Link
              href="/"
              onClick={(e) => navigateTo("/", e)}
              className="flex items-center gap-2.5 shrink-0"
            >
              <div className="relative w-9 h-9 rounded-full overflow-hidden border border-slate-200 dark:border-zinc-700 shadow-sm bg-white shrink-0">
                <Image
                  src="/asian.jpeg"
                  alt="Asian Nihongo Gakku Logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <span
                  className={`text-sm font-bold tracking-tight block leading-tight transition-colors ${
                    isScrolled || mobileMenuOpen
                      ? "text-slate-900 dark:text-white"
                      : "text-white drop-shadow-sm"
                  }`}
                >
                  Asian nihongo gakku
                </span>
                <span
                  className={`text-[10px] font-medium tracking-wide block transition-colors ${
                    isScrolled || mobileMenuOpen
                      ? "text-red-600 dark:text-red-400"
                      : "text-red-400 font-semibold"
                  }`}
                >
                  アジア日本語学校
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-6 text-sm">
              {[
                { id: "about", label: t.nav.about },
                { id: "courses", label: t.nav.courses },
                { id: "curriculum", label: t.nav.curriculum },
                { id: "gallery", label: t.nav.gallery },
                { id: "faq", label: t.nav.faq },
                { id: "contact", label: t.nav.contact },
              ].map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <Link
                    key={id}
                    href={`/${id}`}
                    onClick={(e) => {
                      setActiveSection(id);
                      navigateTo(`/${id}`, e);
                    }}
                    className={`relative py-1 transition-colors group ${
                      isActive
                        ? "text-red-600 dark:text-red-400 font-bold"
                        : isScrolled
                        ? "font-medium text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400"
                        : "font-semibold text-white/95 hover:text-white"
                    }`}
                  >
                    <span>{label}</span>
                    {/* Animated underline on hover, always visible when active */}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-red-600 dark:bg-red-500 rounded-full transition-all duration-200 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right Side Controls: Facebook → Lang Toggle → Theme → Hamburger */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

              {/* Facebook Icon Only */}
              <a
                href="https://www.facebook.com/profile.php?id=61595811685112"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook: Asian nihongo gakkubd"
                className="hidden md:inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Language Toggle */}
              <div
                className={`flex items-center rounded-full p-0.5 border transition-colors ${
                  isScrolled || mobileMenuOpen
                    ? "bg-slate-100 dark:bg-zinc-900 border-slate-200 dark:border-zinc-700"
                    : "bg-black/35 backdrop-blur-sm border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                    lang === "en"
                      ? "bg-red-600 text-white shadow-sm"
                      : isScrolled || mobileMenuOpen
                      ? "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                  aria-label="Switch to English"
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                    lang === "bn"
                      ? "bg-red-600 text-white shadow-sm"
                      : isScrolled || mobileMenuOpen
                      ? "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      : "text-white/80 hover:text-white"
                  }`}
                  aria-label="Switch to Bengali"
                >
                  বাং
                </button>
              </div>

              {/* Theme Toggle */}
              <ThemeToggle
                className={
                  isScrolled || mobileMenuOpen
                    ? "text-slate-700 dark:text-slate-200 hover:text-red-600 dark:hover:text-red-400"
                    : "text-white/90 hover:text-white"
                }
              />

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2 rounded-full border transition-colors ${
                  isScrolled || mobileMenuOpen
                    ? "border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-900"
                    : "border-white/25 bg-black/35 text-white hover:bg-black/50"
                }`}
                aria-label="Toggle Navigation Menu"
              >
                <svg style={{width:"18px",height:"18px"}} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu (Centered, portfolio style, WhatsApp removed) */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-2 mx-auto max-w-sm rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl shadow-2xl shadow-black/10 dark:shadow-black/50 p-3 sm:p-4 flex flex-col items-center gap-1">
              <nav className="w-full flex flex-col items-center gap-1">
                {[
                  { id: "about", label: t.nav.about },
                  { id: "courses", label: t.nav.courses },
                  { id: "curriculum", label: t.nav.curriculum },
                  { id: "gallery", label: t.nav.gallery },
                  { id: "faq", label: t.nav.faq },
                  { id: "contact", label: t.nav.contact },
                ].map(({ id, label }) => {
                  const isActive = activeSection === id;
                  return (
                    <Link
                      key={id}
                      href={`/${id}`}
                      onClick={(e) => {
                        setMobileMenuOpen(false);
                        setActiveSection(id);
                        navigateTo(`/${id}`, e);
                      }}
                      className={`w-full py-2.5 px-4 rounded-xl text-center text-sm font-semibold transition-all duration-200 flex items-center justify-center ${
                        isActive
                          ? "bg-red-600 text-white font-bold shadow-sm"
                          : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-900 hover:text-red-600 dark:hover:text-red-400"
                      }`}
                    >
                      <span>{label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Centered Facebook Button */}
              <div className="w-full pt-2.5 mt-1 border-t border-slate-200/80 dark:border-zinc-800/80 flex items-center justify-center">
                <a
                  href="https://www.facebook.com/profile.php?id=61595811685112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-colors"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>Facebook</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ── Hero Section with Background Picture (jugi.jpg) ── */}
      <section className="relative min-h-[580px] lg:min-h-[680px] flex items-center justify-center overflow-hidden bg-slate-950 text-white">
        
        {/* Background Image */}
        <Image
          src="/jugi.jpg"
          alt="Mount Fuji Background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Clean Solid Dark Tint Overlay */}
        <div className="absolute inset-0 bg-slate-950/70" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-20 text-center">

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight mb-4">
            {t.hero.titlePrimary} <br className="hidden sm:inline" />
            <span className="text-red-500 underline decoration-red-600 decoration-2 underline-offset-8">
              {t.hero.titleHighlight}
            </span>{" "}
            {t.hero.titleSecondary}
          </h1>

          {/* Main page tagline */}
          <p className="text-base sm:text-lg font-semibold text-white/80 tracking-wide mb-6">
            Japanese Language &amp; Visa Consultancy Center in BD
          </p>

          <p className="text-base sm:text-lg lg:text-xl font-bold text-white max-w-3xl mx-auto leading-relaxed mb-10 drop-shadow-sm">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/courses"
              onClick={(e) => navigateTo("/courses", e)}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-md bg-red-600 hover:bg-red-700 px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors"
            >
              {t.hero.ctaPrimary} →
            </Link>
            <Link
              href="/curriculum"
              onClick={(e) => navigateTo("/curriculum", e)}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-md border border-slate-600 bg-slate-900/90 hover:bg-slate-800 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors"
            >
              {t.hero.ctaSecondary}
            </Link>
          </div>

          {/* Key Facts Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 pt-8 border-t border-slate-800/90 text-left">
            {t.hero.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-3 bg-slate-900/80 rounded-lg border-2 border-slate-800 hover:border-red-500 transition-all duration-300 shadow-sm"
              >
                <div className="text-xl sm:text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Academic Methodology Features (About Us) ────────── */}
      <section id="about" className="py-20 bg-white dark:bg-black transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 block mb-2">
              {t.features.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
              {t.features.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              {t.features.subtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.features.items.map((f, i) => (
              <div
                key={i}
                className="p-6 rounded-xl bg-slate-50 dark:bg-zinc-950 border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 shadow-sm hover:shadow-lg transition-all duration-300 space-y-2.5 group"
              >
                <div className="w-8 h-8 rounded bg-red-600 text-white font-bold flex items-center justify-center text-xs group-hover:scale-105 transition-transform">
                  0{i + 1}
                </div>
                <h3 className="text-base font-bold text-slate-950 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── 3 Detailed Cards for JLPT N5, N4, N3 ──────────────── */}
      <section id="courses" className="py-20 bg-slate-50 dark:bg-zinc-950 border-t border-slate-200 dark:border-zinc-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 block mb-2">
              {t.detailsSection.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
              {t.detailsSection.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              {t.detailsSection.subtitle}
            </p>
          </div>

          {/* 3 Detail Cards Grid */}
          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {t.detailsSection.levels.map((lvl) => (
              <div
                key={lvl.id}
                className="flex flex-col bg-white dark:bg-black rounded-xl border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Header banner */}
                <div className="p-6 bg-slate-100 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-block px-2.5 py-1 text-xs font-bold rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900">
                      {lvl.id}
                    </span>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {lvl.tier}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white mt-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {lvl.levelName}
                  </h3>
                  <p className="text-xs font-medium text-red-600 dark:text-red-400 mt-0.5">
                    {lvl.levelKanji}
                  </p>

                  {/* Course Fee Highlight */}
                  <div className="mt-4 pt-3.5 border-t border-slate-200 dark:border-zinc-800 flex items-baseline justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {lang === "en" ? "Course Fee" : "কোর্স ফি"}
                    </span>
                    <span className="text-2xl font-black text-red-600 dark:text-red-500 tracking-tight">
                      {lvl.fee}
                    </span>
                  </div>
                </div>

                {/* Core Parameters Table / Grid */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  
                  {/* Target Audience */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      {lang === "en" ? "Target Group" : "লক্ষ্য ও উদ্দেশ্য"}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {lvl.targetAudience}
                    </p>
                  </div>

                  {/* Quantitative Specs */}
                  <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-zinc-950 rounded border border-slate-200 dark:border-zinc-800 text-xs">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block font-medium">Kanji Characters</span>
                      <strong className="text-slate-900 dark:text-white text-sm">{lvl.kanjiCount}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block font-medium">Vocabulary</span>
                      <strong className="text-slate-900 dark:text-white text-sm">{lvl.vocabCount}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block font-medium">Study Duration</span>
                      <strong className="text-slate-900 dark:text-white">{lvl.duration}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block font-medium">Total Hours</span>
                      <strong className="text-slate-900 dark:text-white">{lvl.studyHours}</strong>
                    </div>
                  </div>

                  {/* Grammar Scope */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      {lang === "en" ? "Grammar & Structure" : "ব্যাকরণ ও গঠন"}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {lvl.grammarScope}
                    </p>
                  </div>

                  {/* Listening & Reading */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      {lang === "en" ? "Reading & Listening Skills" : "পড়া ও শোনার সক্ষমতা"}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {lvl.listeningReading}
                    </p>
                  </div>

                  {/* Legal Visa & Career Relevance */}
                  <div className="p-3 bg-red-50 dark:bg-red-950/30 rounded border border-red-200 dark:border-red-900/50">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-red-800 dark:text-red-400 block mb-1">
                      {lang === "en" ? "Visa & Academic Application" : "ভিসা ও শিক্ষাগত উপযোগিতা"}
                    </span>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {lvl.careerVisaScope}
                    </p>
                  </div>

                  {/* Syllabus Bullet Points */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                      {lang === "en" ? "Core Modules Covered" : "প্রধান সিলেবাস মডিউল"}
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                      {lvl.keyTopics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-red-600 dark:text-red-400 font-bold">▪</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Informational Action */}
                  <div className="pt-4 border-t border-slate-200 dark:border-zinc-800">
                    <Link
                      href="/contact"
                      onClick={(e) => navigateTo("/contact", e)}
                      className="w-full inline-flex items-center justify-center rounded-lg bg-slate-900 dark:bg-zinc-900 group-hover:bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 transition-colors shadow-xs"
                    >
                      {lang === "en" ? "Inquire Regarding " + lvl.id : lvl.id + " সম্পর্কে বিস্তারিত জানুন"} →
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Interactive Curriculum Deep-Dive Tabs ────────────── */}
      <section id="curriculum" className="py-20 bg-white dark:bg-black border-t border-slate-200 dark:border-zinc-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 block mb-2">
              {lang === "en" ? "Curriculum Specification" : "সিলেবাস যাচাই"}
            </span>
            <h2 className="text-3xl font-black text-slate-950 dark:text-white">
              {lang === "en" ? "Compare N5, N4 and N3 Requirements" : "N5, N4 ও N3 সিলেবাসের তুলনা"}
            </h2>
          </div>

          {/* Level Switcher Tab Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {(["N5", "N4", "N3"] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-colors ${
                  selectedLevel === lvl
                    ? "bg-red-600 text-white border-red-600 shadow-sm"
                    : "bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-zinc-800 hover:border-red-400"
                }`}
              >
                JLPT {lvl} Specification
              </button>
            ))}
          </div>

          {/* Tab Content Box */}
          <div className="bg-slate-50 dark:bg-zinc-950 rounded-xl border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 transition-colors duration-300 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 pb-6 border-b border-slate-200 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">
                    {currentLevelData.tier}
                  </span>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-black bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50">
                    {lang === "en" ? "Course Fee: " : "কোর্স ফি: "}
                    {currentLevelData.fee}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-slate-950 dark:text-white mt-1">
                  {currentLevelData.levelName}
                </h3>
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-400">
                {lang === "en" ? "Examination Structure: " : "পরীক্ষার কাঠামো: "}
                <strong className="text-slate-900 dark:text-slate-100">{currentLevelData.examPattern}</strong>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 pt-6">
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  {lang === "en" ? "Linguistic Competence" : "ভাষাগত পারদর্শিতা"}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {currentLevelData.grammarScope}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {currentLevelData.listeningReading}
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                  {lang === "en" ? "Core Modules and Milestones" : "প্রধান সিলেবাস বিষয়সমূহ"}
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {currentLevelData.keyTopics.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── Visual Japan Gallery (Clean Photographic Cards) ─── */}
      <section id="gallery" className="py-20 bg-slate-50 dark:bg-black text-slate-900 dark:text-white border-t border-slate-200 dark:border-zinc-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 block mb-2">
              {t.visuals.tag}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">
              {t.visuals.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
              {t.visuals.subtitle}
            </p>
          </div>

          {/* Photo Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.visuals.photos.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white dark:bg-zinc-950 rounded-xl overflow-hidden border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-end"
              >
                <div className="relative w-full h-64 overflow-hidden bg-slate-100 dark:bg-zinc-900">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                  <span className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur-xs text-slate-800 dark:text-slate-200 text-[11px] font-semibold px-2.5 py-1 rounded-full border border-slate-200 dark:border-zinc-700 shadow-xs">
                    📍 {item.location}
                  </span>
                </div>
                <div className="p-5 bg-white dark:bg-zinc-950 border-t border-slate-100 dark:border-zinc-800">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── FAQ Section ──────────────────────────────────────── */}
      <section id="faq" className="py-20 bg-white dark:bg-zinc-950 border-t border-slate-200 dark:border-zinc-800 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 block mb-2">
              {t.faq.tag}
            </span>
            <h2 className="text-3xl font-black text-slate-950 dark:text-white">
              {t.faq.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              {t.faq.subtitle}
            </p>
          </div>

          <div className="space-y-3">
            {t.faq.items.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600/70 dark:hover:border-red-500/70 bg-white dark:bg-black transition-all duration-300 overflow-hidden shadow-xs hover:shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-zinc-950 transition-colors"
                  aria-expanded={openFaq === idx}
                >
                  <span>{item.q}</span>
                  <svg
                    className={`w-5 h-5 text-red-600 shrink-0 transition-transform duration-300 ${
                      openFaq === idx ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-900 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── Footer / Official Academy Contact ───────────────── */}
      <footer id="contact" className="bg-slate-100 dark:bg-black text-slate-700 dark:text-slate-300 border-t border-slate-200 dark:border-zinc-800 pt-16 pb-4 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Footer Brand & Direct Contact Cards Grid */}
          <div className="grid lg:grid-cols-12 gap-10 pb-14 border-b border-slate-200 dark:border-zinc-800">
            
            {/* Left Brand Summary (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-slate-200 dark:border-zinc-700 bg-white shrink-0 shadow-xs">
                  <Image src="/asian.jpeg" alt="Asian nihongo gakku Logo" fill sizes="48px" className="object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                    Asian nihongo gakku
                  </h3>
                  <div className="mt-0.5">
                    <span className="text-xs text-red-600 dark:text-red-400 font-mono font-bold tracking-wider">アジア日本語学校</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
                {lang === "en"
                  ? "Asian nihongo gakku provides standardized Japanese language instruction from JLPT N5 to N3. Committed to student success in Japanese higher education, specified skilled work (SSW), and cultural exchange."
                  : "এশিয়ান নিহঙ্গ গাক্কু জাপানিজ ল্যাঙ্গুয়েজ প্রফিসিয়েন্সি টেস্ট (JLPT N5 থেকে N3) প্রস্তুতির একটি নির্ভরযোগ্য একাডেমি। জাপানে উচ্চশিক্ষা, দক্ষ কর্মী ভিসা ও পেশাগত ক্যারিয়ার গড়তে আমরা প্রতিশ্রুতিবদ্ধ।"}
              </p>

              <div className="pt-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs text-slate-700 dark:text-slate-300 font-medium shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {lang === "en" ? "Official Communication Channels" : "অফিসিয়াল যোগাযোগ মাধ্যমসমূহ"}
                </div>
              </div>
            </div>

            {/* Right Contact Channels Grid (7 cols) */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              
              {/* WhatsApp Card */}
              <a
                href="https://wa.me/818061471903"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-white dark:bg-zinc-950 hover:bg-slate-50 dark:hover:bg-zinc-900 border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 shadow-xs hover:shadow-lg transition-all duration-300 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/80 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    WhatsApp (Japan)
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors font-mono">
                    08061471903
                  </div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5 font-medium">
                    {lang === "en" ? "Chat on WhatsApp →" : "সরাসরি বার্তা পাঠান →"}
                  </div>
                </div>
              </a>

              {/* Bangladesh Contacts Card */}
              <div className="p-4 rounded-xl bg-white dark:bg-zinc-950 hover:bg-slate-50 dark:hover:bg-zinc-900 border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 shadow-xs hover:shadow-lg transition-all duration-300 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/80 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === "en" ? "Contact in Bangladesh" : "বাংলাদেশ হেল্পলাইন"}
                  </div>
                  <div className="space-y-0.5 mt-1 font-mono text-sm">
                    <div>
                      <a href="tel:01317909930" className="text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 font-bold transition-colors">
                        01317909930
                      </a>
                    </div>
                    <div>
                      <a href="tel:01611748565" className="text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 font-bold transition-colors">
                        01611748565
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Official Email Card */}
              <a
                href="mailto:asiannihongogakku@gmai.com"
                className="group p-4 rounded-xl bg-white dark:bg-zinc-950 hover:bg-slate-50 dark:hover:bg-zinc-900 border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 shadow-xs hover:shadow-lg transition-all duration-300 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-950/80 border border-red-200 dark:border-red-800/80 flex items-center justify-center text-red-600 dark:text-red-400 shrink-0 group-hover:scale-105 transition-transform">
                  <svg className="w-5 h-5 fill-none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0017.25 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === "en" ? "Official Email" : "অফিসিয়াল ইমেইল"}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors break-all">
                    asiannihongogakku@gmai.com
                  </div>
                  <div className="text-xs text-red-600 dark:text-red-400 mt-0.5 font-medium">
                    {lang === "en" ? "Send an email →" : "ইমেইল পাঠান →"}
                  </div>
                </div>
              </a>

              {/* Facebook Page & Website Card */}
              <a
                href="https://www.facebook.com/profile.php?id=61595811685112"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-white dark:bg-zinc-950 hover:bg-slate-50 dark:hover:bg-zinc-900 border-2 border-slate-200 dark:border-zinc-800 hover:border-red-600 dark:hover:border-red-500 shadow-xs hover:shadow-lg transition-all duration-300 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800/80 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 group-hover:scale-105 transition-transform">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {lang === "en" ? "Facebook Page" : "ফেসবুক পেইজ"}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    Asian nihongo gakkubd
                  </div>
                </div>
              </a>

            </div>

          </div>

          {/* Secondary Footer Columns */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-b border-slate-200 dark:border-zinc-800 text-xs">
            
            {/* Column 1: Institute Identity */}
            <div className="space-y-2">
              <h4 className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {lang === "en" ? "Institute Identity" : "প্রতিষ্ঠানের পরিচিতি"}
              </h4>
              <p className="text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-slate-200">Name:</strong> Asian nihongo gakku
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-slate-200">Website:</strong> asiannihongogakku.com
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-slate-200">Facebook:</strong> Asian nihongo gakkubd
              </p>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h4 className="font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2.5">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
                <li><Link href="/about" onClick={(e) => navigateTo("/about", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">{t.nav.about}</Link></li>
                <li><Link href="/courses" onClick={(e) => navigateTo("/courses", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">{t.nav.courses}</Link></li>
                <li><Link href="/curriculum" onClick={(e) => navigateTo("/curriculum", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">{t.nav.curriculum}</Link></li>
                <li><Link href="/gallery" onClick={(e) => navigateTo("/gallery", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">{t.nav.gallery}</Link></li>
                <li><Link href="/faq" onClick={(e) => navigateTo("/faq", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">{t.nav.faq}</Link></li>
              </ul>
            </div>

            {/* Column 3: Academic Levels */}
            <div>
              <h4 className="font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2.5">
                {t.footer.curriculumLinks}
              </h4>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-400">
                <li><Link href="/courses" onClick={(e) => navigateTo("/courses", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">JLPT N5 (Basic Foundation)</Link></li>
                <li><Link href="/courses" onClick={(e) => navigateTo("/courses", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">JLPT N4 (Elementary Communication)</Link></li>
                <li><Link href="/courses" onClick={(e) => navigateTo("/courses", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">JLPT N3 (Intermediate Independence)</Link></li>
                <li><Link href="/contact" onClick={(e) => navigateTo("/contact", e)} className="hover:text-red-600 dark:hover:text-white transition-colors">SSW & University Advisory</Link></li>
              </ul>
            </div>

            {/* Column 4: Direct Helpdesk */}
            <div className="space-y-2">
              <h4 className="font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {lang === "en" ? "Direct Desk" : "সরাসরি যোগাযোগ"}
              </h4>
              <p className="text-slate-600 dark:text-slate-400">
                WhatsApp: <a href="https://wa.me/818061471903" className="text-emerald-600 dark:text-emerald-400 font-mono font-bold hover:underline">08061471903</a>
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                BD Phone: <a href="tel:01317909930" className="text-slate-800 dark:text-slate-200 font-mono hover:text-red-600 dark:hover:text-white">01317909930</a>, <a href="tel:01611748565" className="text-slate-800 dark:text-slate-200 font-mono hover:text-red-600 dark:hover:text-white">01611748565</a>
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                Email: <a href="mailto:asiannihongogakku@gmai.com" className="text-slate-800 dark:text-slate-200 hover:text-red-600 dark:hover:text-white break-all">asiannihongogakku@gmai.com</a>
              </p>
            </div>

          </div>

          {/* Bottom Copyright & Credit Bar */}
          <div className="pt-3.5 pb-1 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <p>© 2026 {t.footer.rights}</p>
            <p className="font-mono">{t.footer.developerCredit}</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
