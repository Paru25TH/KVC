"use client";

import { useState } from "react";
import Image from "next/image";

interface DocumentFile {
  nameTh: string;
  nameEn: string;
  path: string;
}

interface CountryData {
  id: string;
  nameTh: string;
  nameEn: string;
  flag: string;
  descriptionTh: string;
  descriptionEn: string;
  reports: DocumentFile[];
  certificates: DocumentFile[];
  imageCount: number;
  imageExt: "jpg" | "JPG";
  externalLink?: string;
}

const countries: CountryData[] = [
  {
    id: "china",
    nameTh: "สาธารณรัฐประชาชนจีน",
    nameEn: "People's Republic of China",
    flag: "🇨🇳",
    descriptionTh: "โครงการแลกเปลี่ยนทางการศึกษาและวิชาการกับสถาบันการศึกษาชั้นนำในประเทศจีน มุ่งเน้นการพัฒนาทักษะภาษาและวัฒนธรรม รวมถึงความร่วมมือด้านวิทยาศาสตร์และเทคโนโลยี",
    descriptionEn: "Educational and academic exchange programs with leading institutions in China, focusing on language, cultural development, and science and technology cooperation.",
    reports: [
      {
        nameTh: "รายงานการเดินทางศึกษาดูงาน ณ เมืองกุ้ยหยาง",
        nameEn: "Guiyang Educational Travel and Study Report",
        path: "/assets/cooperation/china/reports/travel_report_guiyang.pdf"
      }
    ],
    certificates: [],
    imageCount: 40,
    imageExt: "jpg"
  },
  {
    id: "germany",
    nameTh: "สหพันธ์สาธารณรัฐเยอรมนี",
    nameEn: "Federal Republic of Germany",
    flag: "🇩🇪",
    descriptionTh: "ความร่วมมือด้านทักษะวิชาชีพและสะเต็มศึกษา (STEM) กับสถาบันพันธมิตรในเยอรมนี มุ่งเน้นนวัตกรรมการเรียนรู้แบบลงมือปฏิบัติและมาตรฐานการศึกษาระดับสากล",
    descriptionEn: "Vocational skills and STEM education collaboration with partner institutions in Germany, focusing on hands-on learning innovations and international standards.",
    reports: [
      {
        nameTh: "รายงานโครงการพัฒนาทักษะวิชาการประจำปี 2568",
        nameEn: "Academic Skills Development Project Report 2025",
        path: "/assets/cooperation/germany/reports/project_report_2568.pdf"
      },
      {
        nameTh: "เอกสารอนุมัติการเดินทางโครงการแลกเปลี่ยน (ฉบับที่ 1774)",
        nameEn: "Approved Exchange Travel Authorization (No. 1774)",
        path: "/assets/cooperation/germany/reports/approved_travel_1774.pdf"
      }
    ],
    certificates: [],
    imageCount: 0,
    imageExt: "jpg"
  },
  {
    id: "japan",
    nameTh: "ประเทศญี่ปุ่น",
    nameEn: "Japan",
    flag: "🇯🇵",
    descriptionTh: "โครงการแลกเปลี่ยนและโฮมสเตย์เพื่อกระชับความสัมพันธ์ทางวัฒนธรรม พัฒนาความร่วมมือด้านการจัดการเรียนการสอนภาษาญี่ปุ่นและเทคโนโลยีการเรียนรู้",
    descriptionEn: "Cultural exchange and homestay initiatives to strengthen relationships, developing collaborative Japanese language pedagogy and learning technologies.",
    reports: [
      {
        nameTh: "หนังสืออนุมัติจัดโครงการแลกเปลี่ยนจากกระทรวงศึกษาธิการ",
        nameEn: "Ministry of Education Cooperation Program Approval Document",
        path: "/assets/cooperation/japan/reports/moe_approval.pdf"
      }
    ],
    certificates: [],
    imageCount: 26,
    imageExt: "jpg"
  },
  {
    id: "singapore",
    nameTh: "สาธารณรัฐสิงคโปร์",
    nameEn: "Republic of Singapore",
    flag: "🇸🇬",
    descriptionTh: "โครงการฝึกอบรมด้านปัญญาประดิษฐ์และเทคโนโลยีขั้นสูง ร่วมกับสถาบัน ITEES สิงคโปร์ พัฒนาผู้เรียนให้มีสมรรถนะตามมาตรฐานระดับโลก",
    descriptionEn: "Artificial Intelligence and advanced technology training programs in partnership with ITEES Singapore, equipping students with global standards and competencies.",
    reports: [],
    certificates: [],
    imageCount: 0,
    imageExt: "jpg",
    externalLink: "https://sites.google.com/kvc.ac.th/ai-training-at-itees-singapore/home?authuser=0"
  },
  {
    id: "usa",
    nameTh: "สหรัฐอเมริกา",
    nameEn: "United States of America",
    flag: "🇺🇸",
    descriptionTh: "โครงการความร่วมมือทางวิชาการและการแลกเปลี่ยนเรียนรู้ระดับนานาชาติ เพื่อส่งเสริมวิสัยทัศน์ความเป็นพลเมืองโลกและทักษะแห่งศตวรรษที่ 21 ให้กับเยาวชน KVC",
    descriptionEn: "International academic partnership and exchange learning programs, promoting global citizenship and 21st-century skills for KVC students.",
    reports: [
      {
        nameTh: "กำหนดการเดินทางโครงการแลกเปลี่ยนสหรัฐอเมริกา (12 กันยายน 2568)",
        nameEn: "USA Exchange Program Itinerary & Schedule (September 12, 2025)",
        path: "/assets/cooperation/usa/reports/schedule_12_sep_2568.pdf"
      }
    ],
    certificates: [],
    imageCount: 149,
    imageExt: "JPG"
  }
];

interface VideoData {
  id: string;
  titleTh: string;
  titleEn: string;
  descriptionTh: string;
  descriptionEn: string;
  path: string;
}

const videos: VideoData[] = [
  {
    id: "kvc-thailand",
    titleTh: "วิดีโอแนะนำโครงการความร่วมมือ KVC ประเทศไทย",
    titleEn: "All in Thailand KVC Cooperation Video",
    descriptionTh: "ภาพรวมโครงการแลกเปลี่ยนและกิจกรรมความร่วมมือระดับนานาชาติของโรงเรียนกาญจนาภิเษกวิทยาลัย ชลบุรี",
    descriptionEn: "Overview of international exchange programs and collaborative activities at Kanchanapisekh Wittayalai Chonburi School.",
    path: "/assets/videos/AllinThailandKVC.mp4"
  },
  {
    id: "china-germany",
    titleTh: "โครงการแลกเปลี่ยนเรียนรู้ จีน - เยอรมนี",
    titleEn: "China - Germany Educational Exchange Program",
    descriptionTh: "บันทึกประวัติศาสตร์การร่วมมือและแลกเปลี่ยนความรู้ทางวิชาการและวัฒนธรรมระหว่างสามประเทศ",
    descriptionEn: "Historical record of trilateral educational cooperation and cultural knowledge sharing.",
    path: "/assets/videos/exchange_china_germany.mp4"
  }
];

const translations = {
  th: {
    navCooperation: "ความร่วมมือ",
    navVideos: "วิดีโอ & สื่อ",
    navAdmin: "ผู้ดูแลระบบ / Admin Panel",
    heroTitle: "พอร์ทัลความร่วมมือระหว่างประเทศ",
    heroSubtitle: "โรงเรียนกาญจนาภิเษกวิทยาลัย ชลบุรี",
    heroDesc: "แหล่งรวบรวมข้อมูลโครงการแลกเปลี่ยนทางวิชาการและวัฒนธรรมของโรงเรียนกาญจนาภิเษกวิทยาลัย ชลบุรี ร่วมกับพันธมิตรจาก 5 ประเทศ เพื่อขับเคลื่อนศักยภาพของเยาวชนไทยสู่อนาคตที่เป็นสากล",
    heroExplore: "สำรวจข้อมูลประเทศ",
    heroWatch: "รับชมวิดีโอโครงการ",
    videoTitle: "บันทึกวิดีโอโครงการความร่วมมือ",
    videoSubtitle: "วิดีโอและสื่อแนะนำโครงการแลกเปลี่ยน",
    playlistTitle: "เลือกรับชมวิดีโอ",
    exploreTitle: "ข้อมูลความร่วมมือรายประเทศ",
    exploreSubtitle: "คลิกเลือกประเทศเพื่อดูรายละเอียด",
    visitSite: "เข้าสู่เว็บไซต์โครงการ",
    reportsTitle: "เอกสารรายงานและประกาศ",
    reportsSubtitle: "เอกสารสรุปโครงการและประกาศทางการ",
    galleryTitle: "ภาพกิจกรรมโครงการแลกเปลี่ยน",
    gallerySubtitle: "ประมวลภาพกิจกรรมและประสบการณ์ของนักเรียน",
    galleryLimit: "แสดงเฉพาะ 12 ภาพล่าสุดจากทั้งหมด {count} ภาพของโครงการ",
    footerSchool: "โรงเรียนกาญจนาภิเษกวิทยาลัย ชลบุรี",
    footerCopy: "สงวนลิขสิทธิ์",
    adminTitle: "ระบบจัดการไฟล์ข้อมูลความร่วมมือ",
    adminSubtitle: "สิทธิ์การเข้าถึงสำหรับเจ้าหน้าที่บริหารและคณะครู",
    adminPasskey: "รหัสผ่านเจ้าหน้าที่",
    adminCategory: "ประเภทการอัปโหลด",
    adminBtn: "เข้าสู่ระบบเพื่ออัปโหลด",
    adminSuccess: "ยืนยันตัวตนสำเร็จ",
    adminWelcome: "ยินดีต้อนรับผู้บริหารและคณะครูเข้าสู่ระบบอัปโหลดเอกสาร",
    adminMore: "อัปโหลดเพิ่ม",
    adminVerifying: "กำลังตรวจสอบ...",
    pdfDoc: "เอกสาร PDF",
    uploadCategories: [
      "เกียรติบัตรโครงการ (Cooperation Certificate)",
      "รายงานนักเรียนแลกเปลี่ยน (Student Travel Report)",
      "ภาพกิจกรรมโครงการ (Exchange Activity Images)",
      "เอกสารความร่วมมือทั่วไป (General Partnership Document)"
    ]
  },
  en: {
    navCooperation: "Cooperation",
    navVideos: "Media & Videos",
    navAdmin: "Admin Panel",
    heroTitle: "KVC International Cooperation Portal",
    heroSubtitle: "Kanchanapisekh Wittayalai Chonburi School",
    heroDesc: "A hub for academic and cultural exchange programs at Kanchanapisekh Wittayalai Chonburi School, collaborating with partners from 5 countries to drive the potential of Thai youth towards a global future.",
    heroExplore: "Explore Countries",
    heroWatch: "Watch Videos",
    videoTitle: "International Cooperation Videos & Media",
    videoSubtitle: "Video recordings and media from exchange programs",
    playlistTitle: "Select Video / Playlist",
    exploreTitle: "Academic Partner Countries",
    exploreSubtitle: "Select a country to view program details",
    visitSite: "Visit Project Website",
    reportsTitle: "Project Reports & Publications",
    reportsSubtitle: "Official summary logs and travel reports",
    galleryTitle: "Exchange Activity Photo Gallery",
    gallerySubtitle: "Photographic record of student activities and experiences",
    galleryLimit: "Showing latest 12 images out of {count} photos",
    footerSchool: "Kanchanapisekh Wittayalai Chonburi School",
    footerCopy: "All rights reserved.",
    adminTitle: "Administrative Upload Portal",
    adminSubtitle: "Access restricted to school administration and teachers",
    adminPasskey: "Admin Passkey",
    adminCategory: "Upload Category",
    adminBtn: "Login to Upload",
    adminSuccess: "Authentication Successful",
    adminWelcome: "Welcome school administrators and teachers to the upload system",
    adminMore: "Upload More",
    adminVerifying: "Verifying...",
    pdfDoc: "PDF Document",
    uploadCategories: [
      "Cooperation Certificate",
      "Student Travel Report",
      "Exchange Activity Images",
      "General Partnership Document"
    ]
  }
};

export default function Home() {
  const [lang, setLang] = useState<"th" | "en">("th");
  const [selectedCountry, setSelectedCountry] = useState<string>("china");
  const [currentVideo, setCurrentVideo] = useState<VideoData>(videos[0]);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [adminStatus, setAdminStatus] = useState<string>("");

  const t = translations[lang];
  const currentCountryData = countries.find(c => c.id === selectedCountry) || countries[0];

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminStatus("authenticating");
    setTimeout(() => {
      setAdminStatus("success");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-neutral-bg text-neutral-ink font-sans antialiased flex flex-col selection:bg-accent/10 selection:text-primary">
      
      {/* Header navigation bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-border">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tight text-primary flex items-center gap-2">
              KVC Portal
            </h1>
            <span className="text-[11px] font-medium tracking-wider text-[#64748b] uppercase">
              {lang === "th" ? "ความร่วมมือต่างประเทศ" : "International Cooperation"}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
              <a href="#cooperation" className="text-primary hover:text-accent transition-colors">
                {t.navCooperation}
              </a>
              <a href="#videos" className="text-primary hover:text-accent transition-colors">
                {t.navVideos}
              </a>
              <button 
                onClick={() => setIsAdminOpen(true)}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-primary border border-primary rounded-md transition-all hover:bg-accent hover:border-accent focus:outline-none"
              >
                {t.navAdmin}
              </button>
            </nav>

            {/* Language Switcher button toggles */}
            <div className="flex items-center border border-neutral-border rounded-md overflow-hidden bg-neutral-bg">
              <button
                onClick={() => setLang("th")}
                className={`px-3 py-1.5 text-xs font-bold transition-all focus:outline-none ${
                  lang === "th"
                    ? "bg-primary text-white"
                    : "text-neutral-ink hover:text-primary hover:bg-white"
                }`}
              >
                TH
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 text-xs font-bold transition-all focus:outline-none ${
                  lang === "en"
                    ? "bg-primary text-white"
                    : "text-neutral-ink hover:text-primary hover:bg-white"
                }`}
              >
                EN
              </button>
            </div>

            <button 
              onClick={() => setIsAdminOpen(true)}
              className="md:hidden p-2 rounded-md border border-neutral-border text-primary hover:bg-neutral-50"
              aria-label="Admin panel"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="grow max-w-6xl w-full mx-auto px-6 py-12 space-y-20">
        
        {/* Hero Section */}
        <section className="text-center py-8 space-y-6 max-w-3xl mx-auto">
          <div className="space-y-3">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary leading-tight">
              {t.heroTitle}
            </h2>
            <p className="text-lg sm:text-xl font-medium tracking-normal text-[#64748b] leading-normal font-sans">
              {t.heroSubtitle}
            </p>
          </div>
          <p className="text-base text-[#475569] leading-relaxed">
            {t.heroDesc}
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <a 
              href="#cooperation" 
              className="px-6 py-3 text-sm font-semibold rounded-md text-white bg-primary hover:bg-accent shadow-sm transition-all focus:outline-none"
            >
              {t.heroExplore}
            </a>
            <a 
              href="#videos" 
              className="px-6 py-3 text-sm font-semibold rounded-md border border-neutral-border bg-white text-[#475569] hover:bg-neutral-50 transition-all focus:outline-none"
            >
              {t.heroWatch}
            </a>
          </div>
        </section>

        {/* Section divider */}
        <hr className="border-neutral-border my-8" />

        {/* Video Player Section */}
        <section id="videos" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold tracking-tight text-primary">
              {t.videoTitle}
            </h3>
            <p className="text-xs font-semibold tracking-wider text-[#64748b] uppercase">
              {t.videoSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Custom Video Player with clean 2px border */}
            <div className="lg:col-span-2 space-y-4">
              <div className="border-2 border-neutral-border rounded-lg overflow-hidden bg-black aspect-video flex items-center justify-center relative">
                <video 
                  key={currentVideo.path}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay={false}
                  preload="metadata"
                >
                  <source src={currentVideo.path} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
              <div className="p-5 bg-white border border-neutral-border rounded-lg space-y-3">
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-primary leading-snug">
                    {lang === "th" ? currentVideo.titleTh : currentVideo.titleEn}
                  </h4>
                  <p className="text-xs font-semibold text-[#64748b]">
                    {lang === "th" ? currentVideo.titleEn : currentVideo.titleTh}
                  </p>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {lang === "th" ? currentVideo.descriptionTh : currentVideo.descriptionEn}
                </p>
                <p className="text-xs text-[#64748b] italic">
                  {lang === "th" ? currentVideo.descriptionEn : currentVideo.descriptionTh}
                </p>
              </div>
            </div>

            {/* Video Selector list */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#64748b] px-1">
                {t.playlistTitle}
              </h4>
              <div className="space-y-3">
                {videos.map((vid) => {
                  const isActive = vid.id === currentVideo.id;
                  return (
                    <button
                      key={vid.id}
                      onClick={() => setCurrentVideo(vid)}
                      className={`w-full text-left p-4 rounded-lg border transition-all duration-200 block focus:outline-none ${
                        isActive 
                          ? "border-primary bg-white ring-1 ring-primary/30" 
                          : "border-neutral-border bg-white hover:border-primary hover:bg-neutral-50/50"
                      }`}
                    >
                      <div className="flex gap-3">
                        <div className="shrink-0 w-8 h-8 rounded bg-[#f1f5f9] border border-neutral-border flex items-center justify-center text-primary">
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                          </svg>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm font-bold text-neutral-ink leading-tight line-clamp-1">
                            {lang === "th" ? vid.titleTh : vid.titleEn}
                          </p>
                          <p className="text-[11px] font-semibold text-[#64748b] leading-tight line-clamp-1">
                            {lang === "th" ? vid.titleEn : vid.titleTh}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section divider */}
        <hr className="border-neutral-border my-8" />

        {/* Cooperation Countries Explorer */}
        <section id="cooperation" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold tracking-tight text-primary">
              {t.exploreTitle}
            </h3>
            <p className="text-xs font-semibold tracking-wider text-[#64748b] uppercase">
              {t.exploreSubtitle}
            </p>
          </div>

          {/* Country Tabs Selector */}
          <div className="flex flex-wrap gap-2 pb-2">
            {countries.map((c) => {
              const isSelected = selectedCountry === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setSelectedCountry(c.id)}
                  className={`px-5 py-3 text-sm font-bold flex items-center gap-2 rounded-md border transition-all duration-200 focus:outline-none ${
                    isSelected 
                      ? "bg-primary text-white border-primary" 
                      : "bg-white text-[#475569] border-neutral-border hover:border-primary"
                  }`}
                >
                  <span className="text-base leading-none">{c.flag}</span>
                  <span>{lang === "th" ? c.nameTh : c.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Active Country Detail Board */}
          <div className="bg-white border border-neutral-border rounded-lg p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-neutral-border pb-6 gap-4">
              <div className="space-y-1">
                <h4 className="text-2xl font-bold text-primary flex items-center gap-2">
                  <span className="text-3xl leading-none">{currentCountryData.flag}</span>
                  {lang === "th" ? currentCountryData.nameTh : currentCountryData.nameEn}
                </h4>
                <p className="text-xs font-semibold text-[#64748b]">
                  {lang === "th" ? currentCountryData.nameEn : currentCountryData.nameTh}
                </p>
              </div>

              {currentCountryData.externalLink && (
                <a
                  href={currentCountryData.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white bg-primary hover:bg-accent rounded-md transition-all self-start sm:self-center focus:outline-none"
                >
                  <span>{t.visitSite}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              )}
            </div>

            {/* Description Text */}
            <div className="space-y-3 max-w-3xl">
              <p className="text-base text-[#334155] leading-relaxed">
                {lang === "th" ? currentCountryData.descriptionTh : currentCountryData.descriptionEn}
              </p>
              <p className="text-sm text-[#64748b] leading-relaxed italic">
                {lang === "th" ? currentCountryData.descriptionEn : currentCountryData.descriptionTh}
              </p>
            </div>

            {/* Reports and Document Files Section */}
            {currentCountryData.reports.length > 0 && (
              <div className="space-y-4 border-t border-neutral-border pt-6">
                <div className="space-y-0.5">
                  <h5 className="text-sm font-bold text-primary uppercase tracking-wider">
                    {t.reportsTitle}
                  </h5>
                  <p className="text-[11px] font-semibold text-[#64748b]">
                    {t.reportsSubtitle}
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentCountryData.reports.map((doc, idx) => (
                    <a
                      key={idx}
                      href={doc.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-4 rounded-lg border border-neutral-border bg-neutral-50/50 hover:bg-primary/5 hover:border-primary transition-all group focus:outline-none"
                    >
                      <div className="shrink-0 w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center border border-red-100">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-neutral-ink group-hover:text-primary transition-colors leading-tight">
                          {lang === "th" ? doc.nameTh : doc.nameEn}
                        </p>
                        <p className="text-xs font-semibold text-[#64748b] leading-tight">
                          {lang === "th" ? doc.nameEn : doc.nameTh}
                        </p>
                        <span className="inline-block text-[10px] font-semibold bg-neutral-border text-[#475569] px-2 py-0.5 rounded uppercase tracking-wider mt-1">
                          {t.pdfDoc}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Photo Gallery Grid */}
            {currentCountryData.imageCount > 0 && (
              <div className="space-y-4 border-t border-neutral-border pt-6">
                <div className="space-y-0.5">
                  <h5 className="text-sm font-bold text-primary uppercase tracking-wider">
                    {t.galleryTitle}
                  </h5>
                  <p className="text-[11px] font-semibold text-[#64748b]">
                    {t.gallerySubtitle}
                  </p>
                </div>
                
                {/* 2px border around elements to match Curator's Journal */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {Array.from({ length: Math.min(12, currentCountryData.imageCount) }).map((_, idx) => {
                    const imgNum = idx + 1;
                    const imgUrl = `/assets/cooperation/${currentCountryData.id}/images/${imgNum}.${currentCountryData.imageExt}`;
                    return (
                      <button
                        key={idx}
                        onClick={() => setLightboxImage(imgUrl)}
                        className="group aspect-video w-full relative border-2 border-neutral-border hover:border-primary rounded-md overflow-hidden bg-neutral-100 transition-all focus:outline-none"
                      >
                        <Image 
                          src={imgUrl} 
                          alt={`${currentCountryData.nameEn} Activity ${imgNum}`}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="p-2 bg-white/90 rounded-full shadow text-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.637 10.637z" />
                            </svg>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {currentCountryData.imageCount > 12 && (
                  <p className="text-xs text-[#64748b] text-center pt-2">
                    {t.galleryLimit.replace("{count}", String(currentCountryData.imageCount))}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-border py-12 mt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm font-bold text-primary">
              {t.footerSchool}
            </p>
            <p className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wider">
              {lang === "th" ? "Kanchanapisekh Wittayalai Chonburi School" : "โรงเรียนกาญจนาภิเษกวิทยาลัย ชลบุรี"}
            </p>
          </div>
          <p className="text-[11px] font-medium text-[#94a3b8] text-center md:text-right">
            © {new Date().getFullYear()} KVC Cooperation Portal. {t.footerCopy}
          </p>
        </div>
      </footer>

      {/* Fullscreen Photo Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-neutral-300 p-2 focus:outline-none"
            onClick={() => setLightboxImage(null)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
          <div 
            className="max-w-4xl max-h-[80vh] w-full h-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <Image 
              src={lightboxImage} 
              alt="High resolution view"
              fill
              sizes="100vw"
              className="object-contain border-2 border-white/20 rounded-md"
              priority
            />
          </div>
        </div>
      )}

      {/* Administrative Portal Upload Modal */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 bg-neutral-ink/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-neutral-border shadow-xl rounded-lg max-w-md w-full p-6 sm:p-8 space-y-6 relative">
            <button 
              onClick={() => {
                setIsAdminOpen(false);
                setAdminStatus("");
              }}
              className="absolute top-4 right-4 text-[#64748b] hover:text-neutral-ink p-2 focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="space-y-1">
              <h4 className="text-xl font-bold text-primary">
                {t.adminTitle}
              </h4>
              <p className="text-xs font-semibold text-[#64748b] uppercase tracking-wider">
                {t.adminSubtitle}
              </p>
            </div>

            {adminStatus === "success" ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-5 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-emerald-800">{t.adminSuccess}</p>
                  <p className="text-xs text-emerald-600">{t.adminWelcome}</p>
                </div>
                <button
                  onClick={() => setAdminStatus("")}
                  className="w-full py-2.5 text-xs font-bold uppercase text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded transition-all focus:outline-none"
                >
                  {t.adminMore}
                </button>
              </div>
            ) : (
              <form onSubmit={handleAdminSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#64748b]">
                    {t.adminPasskey}
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="Password..."
                    className="w-full px-4 py-3 text-sm border border-neutral-border bg-neutral-50 rounded-md focus:border-primary focus:bg-white focus:outline-none transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#64748b]">
                    {t.adminCategory}
                  </label>
                  <select className="w-full px-4 py-3 text-sm border border-neutral-border bg-neutral-50 rounded-md focus:border-primary focus:bg-white focus:outline-none transition-all">
                    {t.uploadCategories.map((cat, idx) => (
                      <option key={idx}>{cat}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={adminStatus === "authenticating"}
                  className="w-full py-3 text-xs font-bold uppercase tracking-wider text-white bg-primary hover:bg-accent disabled:bg-neutral-300 disabled:cursor-not-allowed rounded-md transition-all focus:outline-none"
                >
                  {adminStatus === "authenticating" ? t.adminVerifying : t.adminBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
