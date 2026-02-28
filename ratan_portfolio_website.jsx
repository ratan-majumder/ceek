import React, { useMemo, useState, useEffect } from "react";
import {
  Facebook,
  Mail,
  Phone,
  Instagram,
  Youtube,
  Send,
  Image,
  GraduationCap,
  Sparkles,
  LayoutTemplate,
  Video,
  Palette,
  MessageSquareText,
  Copy,
  ChevronRight,
  ChevronDown,
  X,
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 80 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function RatanPortfolio() {
  // ====== EDIT THESE ======
  const CONTACT = {
    // ✅ তোমার আসল কনট্যাক্ট
    phoneLocal: "01609166109",
    phoneE164: "+8801609166109",
    whatsapp: "8801609166109", // country code সহ
    email: "redpen361@gmail.com",

    // ✅ সোশ্যাল লিংক (ইচ্ছা হলে বদলাবে)
    facebook: "https://www.facebook.com/profile.php?id=61552305287329",
    instagram: "",
    telegram: "https://t.me/phycokiller420",
    youtube: "",
  };

  const name = "RATAN MAJUMDER".split("");
  const [entered, setEntered] = useState(false);
  const [showEnter, setShowEnter] = useState(false);
  const [time, setTime] = useState(new Date());
  const [scrolled, setScrolled] = useState(false);

  // Contact composer
  const [contactName, setContactName] = useState("");
  const [waMsg, setWaMsg] = useState("");
  const [mailMsg, setMailMsg] = useState("");
  const [smsMsg, setSmsMsg] = useState("");
  const [copied, setCopied] = useState(false);
  // Contact UI collapse/expand
  const [composer, setComposer] = useState(null); // null | 'wa' | 'mail' | 'sms'

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const rotateBg = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const yFloat = useTransform(scrollYProgress, [0, 1], [0, -220]);

  useEffect(() => {
    const t = setTimeout(() => setShowEnter(true), 1200);
    const interval = setInterval(() => setTime(new Date()), 1000);
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);

    return () => {
      clearTimeout(t);
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const enterSite = () => {
    const audio = document.getElementById("bgMusic");
    if (audio) audio.play().catch(() => {});
    setEntered(true);
  };

  const getGreeting = () => {
    const h = time.getHours();
    if (h < 12) return "🌅 সুপ্রভাত";
    if (h < 18) return "☀️ শুভ দুপুর";
    return "🌙 শুভ সন্ধ্যা";
  };

  const skills = [
    "🌐 ওয়েব ডেভেলপার",
    "🎮 ফ্রি ফায়ার প্যানেল গেমার",
    "🎤 ভয়েস আর্টিস্ট",
    "🎬 ভিডিও এডিটর",
    "🎨 UI/UX ডিজাইনার",
    "🛒 রিসেলিং এক্সপার্ট",
    "🚀 ডিজিটাল ইনকাম স্ট্র্যাটেজিস্ট",
    "💻 ফ্রন্টএন্ড স্পেশালিস্ট",
  ];

  const showcaseCards = [
    {
      icon: <Image size={26} />,
      title: "থাম্বনেইল ডিজাইন",
      desc: "প্রোফেশনাল থাম্বনেইল বানিয়ে ব্র্যান্ড ভ্যালু বাড়ানো 🎯",
    },
    {
      icon: <GraduationCap size={26} />,
      title: "কোর্স & শেখা",
      desc: "নতুন স্কিল শেখা, নিয়মিত প্র্যাকটিস এবং আপডেট থাকা 📚",
    },
    {
      icon: <Sparkles size={26} />,
      title: "স্ক্রল/মোশন এনিমেশন",
      desc: "স্মুথ স্ক্রল, রিভিল, গ্লো এবং মাইক্রো ইন্টার‌্যাকশন ✨",
    },
    {
      icon: <LayoutTemplate size={26} />,
      title: "মোবাইল ফার্স্ট UI",
      desc: "সব ডিভাইসে পারফেক্ট রেসপনসিভ ডিজাইন 📱",
    },
    {
      icon: <Video size={26} />,
      title: "ভিডিও/কনটেন্ট",
      desc: "ভিডিও এডিটিং + কনটেন্ট প্ল্যানিং দিয়ে গ্রোথ বাড়ানো 🚀",
    },
    {
      icon: <Palette size={26} />,
      title: "ডিজাইন ব্র্যান্ডিং",
      desc: "কালার, ফন্ট, লুক—সবকিছু ইউনিক করে ব্র্যান্ড আইডেন্টিটি 💎",
    },
  ];

  const futurePlanPoints = [
    { title: "🌾 ফার্মিং", desc: "নিজের জমি/প্রজেক্ট দিয়ে স্মার্ট কৃষি করা, ধীরে ধীরে বড় করা।" },
    { title: "💼 জব", desc: "ভালো একটা জব/ফ্রিল্যান্সিং করে স্কিল ও অভিজ্ঞতা বাড়ানো।" },
    {
      title: "🏢 নিজের বিজনেস",
      desc: "Pinzodrs.com কে বড় ব্র্যান্ড বানানো—রিসেলিং + অনলাইন আর্নিং প্ল্যাটফর্ম।",
    },
    {
      title: "✨ সেল/ব্র্যান্ড গ্রোথ",
      desc: "প্রতিদিন ছোট ছোট টাস্ক—কনটেন্ট, পোস্ট, কাস্টমার হ্যান্ডেল, কনভার্সন বাড়ানো।",
    },
  ];

  const socials = useMemo(
    () => [
      {
        name: "WhatsApp",
        icon: <Phone size={22} />,
        href: `https://wa.me/${CONTACT.whatsapp}`,
        bg: "from-emerald-500/25 to-green-500/10",
        ring: "hover:shadow-[0_0_45px_rgba(34,197,94,0.55)]",
      },
      {
        name: "Email",
        icon: <Mail size={22} />,
        href: `mailto:${CONTACT.email}`,
        bg: "from-pink-500/25 to-purple-500/10",
        ring: "hover:shadow-[0_0_45px_rgba(236,72,153,0.55)]",
      },
      {
        name: "Facebook",
        icon: <Facebook size={22} />,
        href: CONTACT.facebook,
        bg: "from-blue-600/25 to-cyan-500/15",
        ring: "hover:shadow-[0_0_45px_rgba(59,130,246,0.55)]",
      },
      {
        name: "Telegram",
        icon: <Send size={22} />,
        href: CONTACT.telegram,
        bg: "from-sky-500/25 to-cyan-500/10",
        ring: "hover:shadow-[0_0_45px_rgba(14,165,233,0.55)]",
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const buildMessage = (customBody) => {
    const n = contactName.trim();
    const base = `${getGreeting()} Ratan 👑`;
    const head = n ? `
আমি ${n}.` : "";
    const body = customBody?.trim()
      ? `

${customBody.trim()}`
      : `

Pinzodrs.com সম্পর্কে জানতে চাই ✅`;
    return `${base}${head}${body}`;
  };

  const openWhatsApp = () => {
    const msg = encodeURIComponent(buildMessage(waMsg));
    const url = `https://wa.me/${CONTACT.whatsapp}?text=${msg}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const openEmail = () => {
    const subject = encodeURIComponent("Pinzodrs যোগাযোগ");
    const body = encodeURIComponent(buildMessage(mailMsg));
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const openSMS = () => {
    // ⚠️ এটা মোবাইলে সবচেয়ে ভালো কাজ করে
    const body = encodeURIComponent(buildMessage(smsMsg));
    // নির্দিষ্ট নাম্বারে পাঠাতে (যদি ডিভাইস সাপোর্ট করে)
    window.location.href = `sms:${CONTACT.phoneE164}?&body=${body}`;
  };

  const copyContact = async () => {
    try {
      await navigator.clipboard.writeText(`Phone: ${CONTACT.phoneLocal}
WhatsApp: +${CONTACT.whatsapp}
Email: ${CONTACT.email}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden scroll-smooth">
      {/* Animated background blobs */}
      <motion.div
        style={{ rotate: rotateBg, y: yFloat }}
        className="fixed top-[-220px] left-[-220px] w-[760px] h-[760px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl z-0"
      />
      <motion.div
        style={{ rotate: rotateBg }}
        className="fixed bottom-[-260px] right-[-260px] w-[820px] h-[820px] bg-gradient-to-r from-green-500/12 via-cyan-500/12 to-purple-500/12 rounded-full blur-3xl z-0"
      />

      {/* Scroll progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 origin-left z-50"
      />

      {/* Top nav */}
      <nav
        className={`fixed top-2 left-0 right-0 z-40 px-4 md:px-6 transition-all ${
          scrolled ? "opacity-100" : "opacity-95"
        }`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between rounded-2xl bg-black/55 backdrop-blur-md border border-gray-800 shadow-[0_0_25px_rgba(34,211,238,0.12)] px-4 py-3">
          <a
            href="#home"
            className="font-extrabold tracking-wide bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 bg-clip-text text-transparent"
          >
            RATAN
          </a>

          <div className="flex items-center gap-3 md:gap-6 text-xs md:text-sm text-gray-200 overflow-x-auto no-scrollbar">
            <a className="hover:text-cyan-300 transition whitespace-nowrap" href="#home">
              Name
            </a>
            <a className="hover:text-cyan-300 transition whitespace-nowrap" href="#skills">
              Skill
            </a>
            <a className="hover:text-cyan-300 transition whitespace-nowrap" href="#time">
              Time
            </a>
            <a className="hover:text-cyan-300 transition whitespace-nowrap" href="#showcase">
              Creative
            </a>
            <a className="hover:text-cyan-300 transition whitespace-nowrap" href="#future">
              Future
            </a>
            <a className="hover:text-cyan-300 transition whitespace-nowrap" href="#contact">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <style>{`.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}`}</style>

      {/* Entry */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50 text-center px-6"
          >
            <motion.h1
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-pulse"
            >
              🔥 Welcome To My Life 🔥
            </motion.h1>
            {showEnter && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={enterSite}
                className="mt-10 px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 font-bold shadow-[0_0_40px_cyan] hover:scale-110 transition"
              >
                ENTER
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <audio id="bgMusic" loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      {/* HERO */}
      <motion.section
        id="home"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="text-center pt-32 pb-20 px-6 relative z-10"
      >
        <div className="flex flex-col items-center">
          <div className="flex flex-wrap justify-center text-4xl md:text-6xl font-extrabold mb-6">
            {name.map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: index * 0.05 }}
                className="mx-1 bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 bg-clip-text text-transparent"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.35 }}
            className="relative"
          >
            <motion.img
              src="/profile.jpg"
              alt="Ratan"
              className="w-44 h-44 object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_50px_cyan]"
            />
            <span className="absolute -inset-4 rounded-full bg-cyan-400/10 blur-2xl" />
          </motion.div>

          <p className="text-gray-300 max-w-2xl mx-auto mt-6">
            👑 Founder & Owner of <span className="text-cyan-400 font-bold">Pinzodrs.com</span> 💼 <br />
            যেখানে রিসেলিং ও অনলাইন ইনকাম করা যায় 🚀
          </p>

          {/* Profile Social Icons */}
          <div className="mt-6 flex items-center justify-center gap-5">
            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center hover:scale-110 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition"
            >
              <Facebook size={22} className="text-blue-400" />
            </a>

            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center hover:scale-110 hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] transition"
            >
              <Phone size={22} className="text-emerald-400" />
            </a>

            <a
              href={`mailto:${CONTACT.email}`}
              className="w-12 h-12 rounded-full bg-pink-600/20 border border-pink-500/30 flex items-center justify-center hover:scale-110 hover:shadow-[0_0_30px_rgba(236,72,153,0.6)] transition"
            >
              <Mail size={22} className="text-pink-400" />
            </a>
          </div>

          
        </div>
      </motion.section>

      {/* SKILLS */}
      <section id="skills" className="px-6 py-24 max-w-6xl mx-auto relative z-10">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false }}
          className="text-3xl font-bold text-center mb-12 text-pink-400"
        >
          ⚡ আমার দক্ষতা
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.08 }}
              className="p-8 bg-gray-900 rounded-2xl text-center cursor-pointer transition duration-500 hover:shadow-[0_0_40px_cyan] hover:bg-gradient-to-r hover:from-purple-600 hover:to-cyan-600"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* TIME (API OFF, only live time) */}
      <motion.section
        id="time"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        className="py-20 px-6 relative z-10 flex justify-center"
      >
        <div className="bg-gradient-to-r from-gray-900 to-black border border-gray-800 p-8 rounded-3xl shadow-[0_0_60px_cyan] w-full max-w-5xl flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="text-left w-full">
            <h2 className="text-2xl md:text-3xl font-bold text-green-400 mb-3">🕒 Live Time Zone</h2>
            <p className="text-gray-300 mb-2">{getGreeting()} — Gazipur / BD ✨</p>
            <p className="text-5xl font-extrabold text-white tracking-wide">{time.toLocaleTimeString()}</p>
            <p className="text-gray-400 mt-2">{time.toLocaleDateString()}</p>
            <p className="text-gray-300 mt-4 max-w-xl">
              AI API এখন OFF ✅ — পরে চাইলে ইউনিক Helper Mode যোগ করা যাবে।
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={openWhatsApp}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500/90 to-green-500/80 font-bold hover:scale-[1.03] transition"
              >
                🟢 WhatsApp Message
              </button>
              <button
                onClick={openSMS}
                className="px-5 py-3 rounded-2xl bg-white/5 border border-gray-700 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition"
              >
                💬 SMS (Mobile)
              </button>
              <button
                onClick={openEmail}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500/90 to-purple-500/80 font-bold hover:scale-[1.03] transition"
              >
                ✉️ Email Now
              </button>
            </div>
          </div>

          <div className="w-40 h-40 rounded-full border-4 border-cyan-400 flex items-center justify-center shadow-[0_0_40px_cyan] animate-pulse shrink-0">
            <span className="text-5xl">⏱️</span>
          </div>
        </div>
      </motion.section>

      {/* SHOWCASE */}
      <motion.section
        id="showcase"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        className="py-24 px-6 relative z-10"
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="text-3xl font-bold text-center mb-4 text-pink-400"
          >
            ✨ Creative Zone
          </motion.h2>
          <p className="text-center text-gray-400 mb-12 max-w-3xl mx-auto">
            মোবাইলেও স্ক্রল করলে সুন্দরভাবে কার্ডগুলো এনিমেশন হবে ✅
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {showcaseCards.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ scale: 1.04 }}
                className="p-6 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 shadow-[0_0_30px_rgba(34,211,238,0.18)] hover:shadow-[0_0_45px_rgba(34,211,238,0.35)] transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-cyan-500/30 to-purple-600/30 border border-cyan-500/30 flex items-center justify-center mb-4 text-cyan-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* FUTURE */}
      <motion.section
        id="future"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        className="py-24 px-6 relative z-10"
      >
        <div className="max-w-5xl mx-auto">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            className="text-3xl font-bold text-center mb-4 text-purple-400"
          >
            🚀 ভবিষ্যৎ পরিকল্পনা
          </motion.h2>
          <p className="text-center text-gray-400 mb-10 max-w-3xl mx-auto">
            পয়েন্ট আকারে—ফার্মিং, জব, নিজের বিজনেস, ব্র্যান্ড গ্রোথ ✅
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {futurePlanPoints.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ delay: i * 0.08 }}
                className="p-6 rounded-3xl bg-gray-900/60 border border-gray-800 backdrop-blur-md hover:shadow-[0_0_35px_rgba(168,85,247,0.35)] transition"
              >
                <h3 className="text-xl font-extrabold text-white mb-2">{p.title}</h3>
                <p className="text-gray-400 leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        className="py-24 px-6 relative z-10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-cyan-400 mb-4">📞 যোগাযোগ করুন</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-pink-500 mx-auto mb-8 rounded-full" />
            <p className="text-gray-400 max-w-2xl mx-auto">
              নিচে মেসেজ লিখে এক ক্লিকে WhatsApp / Email / SMS এ পাঠাতে পারবে ✅
            </p>
          </div>

          {/* Compact Actions */}
          <div className="mt-10 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setComposer((p) => (p === "wa" ? null : "wa"))}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/50 border border-gray-800 hover:border-emerald-400/40 hover:shadow-[0_0_25px_rgba(34,197,94,0.22)] transition"
              >
                <span className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center">
                  <Phone size={18} className="text-emerald-300" />
                </span>
                <span className="font-semibold text-gray-200">WhatsApp</span>
                <span className="text-gray-400">{composer === "wa" ? <ChevronDown size={18} /> : <ChevronRight size={18} />}</span>
              </button>

              <button
                onClick={() => setComposer((p) => (p === "mail" ? null : "mail"))}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/50 border border-gray-800 hover:border-pink-400/40 hover:shadow-[0_0_25px_rgba(236,72,153,0.22)] transition"
              >
                <span className="w-10 h-10 rounded-xl bg-pink-500/15 border border-pink-500/20 flex items-center justify-center">
                  <Mail size={18} className="text-pink-300" />
                </span>
                <span className="font-semibold text-gray-200">Email</span>
                <span className="text-gray-400">{composer === "mail" ? <ChevronDown size={18} /> : <ChevronRight size={18} />}</span>
              </button>

              <button
                onClick={() => setComposer((p) => (p === "sms" ? null : "sms"))}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-black/50 border border-gray-800 hover:border-cyan-400/40 hover:shadow-[0_0_25px_rgba(34,211,238,0.22)] transition"
              >
                <span className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center">
                  <MessageSquareText size={18} className="text-cyan-200" />
                </span>
                <span className="font-semibold text-gray-200">SMS</span>
                <span className="text-gray-400">{composer === "sms" ? <ChevronDown size={18} /> : <ChevronRight size={18} />}</span>
              </button>
            </div>

            {/* Expandable Composer Panel */}
            <AnimatePresence>
              {composer && (
                <motion.div
                  key={composer}
                  initial={{ opacity: 0, y: 16, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.99 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 rounded-3xl bg-black/40 border border-gray-800 backdrop-blur-md shadow-[0_0_40px_rgba(34,211,238,0.12)]"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="font-extrabold text-white flex items-center gap-2">
                      {composer === "wa" && (
                        <>
                          <span className="text-emerald-300">🟢</span> WhatsApp Composer
                        </>
                      )}
                      {composer === "mail" && (
                        <>
                          <span className="text-pink-300">✉️</span> Email Composer
                        </>
                      )}
                      {composer === "sms" && (
                        <>
                          <span className="text-cyan-200">💬</span> SMS Composer
                        </>
                      )}
                    </div>

                    <button
                      onClick={() => setComposer(null)}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/5 border border-gray-700 hover:border-gray-500 transition"
                      title="Close"
                    >
                      <X size={16} /> Close
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="lg:col-span-2">
                      <label className="text-sm text-gray-400">তোমার নাম (optional)</label>
                      <input
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="mt-2 w-full px-4 py-3 rounded-2xl bg-black border border-gray-700 focus:outline-none focus:border-cyan-400/50"
                        placeholder="যেমন: Hasan"
                      />
                    </div>

                    {/* WhatsApp */}
                    {composer === "wa" && (
                      <>
                        <div className="lg:col-span-2">
                          <label className="text-sm text-gray-400">WhatsApp মেসেজ</label>
                          <textarea
                            value={waMsg}
                            onChange={(e) => setWaMsg(e.target.value)}
                            className="mt-2 w-full min-h-[120px] px-4 py-3 rounded-2xl bg-black border border-gray-700 focus:outline-none focus:border-emerald-400/60"
                            placeholder="যেমন: আমি Pinzodrs.com এ রিসেলিং শুরু করতে চাই..."
                          />
                        </div>

                        <div className="lg:col-span-2 flex flex-wrap gap-3">
                          <button
                            onClick={openWhatsApp}
                            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500/90 to-green-500/80 font-bold shadow-[0_0_28px_rgba(34,197,94,0.35)] hover:scale-[1.03] transition"
                          >
                            🟢 Send WhatsApp
                          </button>
                          <button
                            onClick={copyContact}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gray-900 border border-gray-700 hover:border-emerald-400/40 transition"
                          >
                            <Copy size={16} /> Copy Contact
                          </button>
                          <span className="text-xs text-gray-500 flex items-center">
                            +88 {CONTACT.phoneLocal}
                          </span>
                        </div>
                      </>
                    )}

                    {/* Email */}
                    {composer === "mail" && (
                      <>
                        <div className="lg:col-span-2">
                          <label className="text-sm text-gray-400">Email মেসেজ</label>
                          <textarea
                            value={mailMsg}
                            onChange={(e) => setMailMsg(e.target.value)}
                            className="mt-2 w-full min-h-[120px] px-4 py-3 rounded-2xl bg-black border border-gray-700 focus:outline-none focus:border-pink-400/60"
                            placeholder="যেমন: আমি Pinzodrs.com সম্পর্কে বিস্তারিত জানতে চাই..."
                          />
                        </div>

                        <div className="lg:col-span-2 flex flex-wrap gap-3">
                          <button
                            onClick={openEmail}
                            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500/90 to-purple-500/80 font-bold shadow-[0_0_28px_rgba(236,72,153,0.3)] hover:scale-[1.03] transition"
                          >
                            ✉️ Send Email
                          </button>
                          <a
                            href={`mailto:${CONTACT.email}`}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-white/5 border border-gray-700 hover:border-pink-400/40 transition"
                          >
                            <Mail size={16} /> Open Mail
                          </a>
                          <span className="text-xs text-gray-500 flex items-center">{CONTACT.email}</span>
                        </div>
                      </>
                    )}

                    {/* SMS */}
                    {composer === "sms" && (
                      <>
                        <div className="lg:col-span-2">
                          <label className="text-sm text-gray-400">SMS লিখো</label>
                          <textarea
                            value={smsMsg}
                            onChange={(e) => setSmsMsg(e.target.value)}
                            className="mt-2 w-full min-h-[100px] px-4 py-3 rounded-2xl bg-black border border-gray-700 focus:outline-none focus:border-cyan-400/60"
                            placeholder="যেমন: ভাই, আমি Pinzodrs.com এ জয়েন হতে চাই..."
                          />
                        </div>

                        <div className="lg:col-span-2 flex flex-wrap gap-3">
                          <button
                            onClick={openSMS}
                            className="px-6 py-3 rounded-2xl bg-white/5 border border-gray-700 hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] font-bold transition"
                          >
                            💬 Send SMS
                          </button>
                          <span className="text-xs text-gray-500 flex items-center">To: {CONTACT.phoneLocal} (Mobile best)</span>
                        </div>
                      </>
                    )}
                  </div>

                  <AnimatePresence>
                    {copied && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="text-sm text-green-400 mt-4"
                      >
                        ✅ Copied!
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Social buttons */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-black/35 border border-gray-800 backdrop-blur-md lg:col-span-2">
              <div className="text-left">
                <p className="text-sm text-gray-400">Quick links</p>
                <h3 className="text-2xl font-extrabold text-white mt-1">Socials & Profiles</h3>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {socials.map((s, idx) => (
                  <motion.a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.25 }}
                    transition={{ delay: idx * 0.06 }}
                    whileHover={{ scale: 1.02 }}
                    className={`group flex items-center justify-between gap-3 px-5 py-4 rounded-2xl border border-gray-800 bg-gradient-to-r ${s.bg} shadow-[0_0_25px_rgba(34,211,238,0.10)] hover:border-cyan-400/40 transition ${s.ring}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-11 h-11 rounded-2xl bg-black/40 border border-gray-800 flex items-center justify-center text-cyan-200 group-hover:text-white transition">
                        {s.icon}
                      </span>
                      <span className="font-semibold text-gray-200 group-hover:text-white transition">{s.name}</span>
                    </span>
                    <span className="text-xs text-gray-400 group-hover:text-gray-200 transition">Open</span>
                  </motion.a>
                ))}
              </div>

              <div className="mt-6 text-xs text-gray-500">
                ✅ API OFF রাখা হয়েছে (তোমার কথা মতো)। পরে চাইলে AI Helper যোগ করে দেব।
              </div>
            </div>
          </div>
        </div>
      </motion.section>

<footer className="text-center text-gray-400 py-10 border-t border-gray-800 relative z-10">
        💎 © ২০২৬ RATAN MAJUMDER | Pinzodrs.com | All Rights Reserved
      </footer>
    </div>
  );
}
