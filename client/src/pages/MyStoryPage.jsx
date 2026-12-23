import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Sparkles, MessageCircle } from "lucide-react";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const CHAPTERS = [
  {
    num: "01",
    emoji: "🏫",
    title: "Early Education",
    sub: "Growing up in Kanpur",
    summary:
      "Growing up in Kanpur when many questioned educating girls, my parents insisted on an English-medium school and my teachers pushed me onto every stage to speak.",
    quote:
      "Education wasn't a given—it was my parents' quiet rebellion that opened every door after.",
  },
  {
    num: "02",
    emoji: "💻",
    title: "Corporate Career",
    sub: "Data systems across India & the US",
    summary:
      "I became the first woman in my family to attend engineering college and work at an MNC, building enterprise data systems for IBM, Target, and AIG.",
    quote: "It's a journey, not a goal. Compounding beats sparks.",
  },
  {
    num: "03",
    emoji: "💍",
    title: "Marriage",
    sub: "A quiet act of conviction",
    summary:
      "Marrying my husband Akar Misra across caste lines was a quiet act of conviction—building a partnership rooted in mutual strength and independence.",
  },
  {
    num: "04",
    emoji: "❤️",
    title: "Motherhood & Transformation",
    sub: "28 kg plant-based shift",
    summary:
      "My daughter's preterm birth prompted me to pause my corporate career. Cooking clean, whole-food snacks for her sparked my own 28-kilo plant-based transformation and led me to become a certified nutritionist.",
  },
  {
    num: "05",
    emoji: "🌱",
    title: "Building KuKClean",
    sub: "Incubated at NSRCEL, IIM Bangalore",
    summary:
      "What began as a Facebook group sharing healthy recipes grew into KuKClean—a clean-label, plant-based snacking brand incubated at NSRCEL, IIM Bangalore and featured nationally.",
  },
  {
    num: "06",
    emoji: "🌸",
    title: "Founding NotPaused",
    sub: "Breaking the silence on menopause",
    summary:
      "Experiencing unrecognized perimenopause at 42 revealed how little honest guidance existed. I founded NotPaused so women 35+ can navigate midlife with clarity and community.",
  },
];

export function MyStoryPage() {
  useReveal();

  return (
    <div className="min-h-screen bg-[#FCF8F7] font-body text-[#2E2326]">
      {/* Hero Banner */}
      <div
        className="relative overflow-hidden pt-32 pb-16 px-6 md:px-12 lg:px-20"
        style={{ background: "var(--gradient-brand)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-white text-xs font-bold tracking-[0.25em] uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#F4D9DE]" />
            <span>Life Story</span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Conviction, Compounding &amp; Impact
          </h1>
          <p className="text-white/90 text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto">
            From enterprise data systems to KuKClean and NotPaused—six chapters that shaped my work.
          </p>
        </div>
      </div>

      {/* Chapter Quick Nav */}
      <div className="relative z-20 flex justify-center w-full -mt-6 px-4">
        <div className="bg-white px-3 py-2 rounded-full shadow-md border border-[#D9AEBA] flex flex-wrap justify-center items-center gap-2 max-w-full">
          {CHAPTERS.map((chap) => (
            <button
              key={chap.num}
              type="button"
              onClick={() =>
                document.getElementById(`chapter-${chap.num}`)?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FCF8F7] border border-[#D9AEBA] text-[#5F5358] hover:bg-[#B55E79] hover:text-white hover:border-[#B55E79] transition-colors text-[11px] font-bold uppercase tracking-wider cursor-pointer"
            >
              <span>{chap.emoji}</span>
              <span>Ch {parseInt(chap.num, 10)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Concise Timeline Cards */}
      <div className="max-w-4xl mx-auto px-6 py-14 space-y-6">
        {CHAPTERS.map((chap) => (
          <article
            key={chap.num}
            id={`chapter-${chap.num}`}
            className="reveal scroll-mt-28 bg-white border border-[#D9AEBA] rounded-3xl p-6 sm:p-8 shadow-[0_6px_24px_rgba(181,94,121,0.08)]"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#B55E79] text-white flex items-center justify-center text-xl shadow-sm flex-shrink-0">
                {chap.emoji}
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#B55E79] block">
                  Chapter {chap.num} · {chap.sub}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#2E2326]">
                  {chap.title}
                </h2>
              </div>
            </div>

            <p className="text-base text-[#5F5358] leading-relaxed pl-4 border-l-2 border-[#B55E79]">
              {chap.summary}
            </p>

            {chap.quote && (
              <p className="mt-4 text-sm font-serif italic text-[#2E2326] bg-[#FCF8F7] border border-[#D9AEBA] rounded-2xl px-4 py-3">
                “{chap.quote}”
              </p>
            )}
          </article>
        ))}

        {/* Three Defining Moments */}
        <div className="pt-10">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2E2326] text-center mb-8">
            The Moments That Shaped Me
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: "Daughter's Birth",
                desc: "When health stopped being optional and became deeply personal.",
              },
              {
                title: "NSRCEL, IIM Bangalore",
                desc: "Where a community idea became a structured, scalable venture.",
              },
              {
                title: "Unrecognized Menopause",
                desc: "Noticing the silence around midlife health—and building NotPaused.",
              },
            ].map((m) => (
              <div
                key={m.title}
                className="bg-white border border-[#D9AEBA] p-6 rounded-3xl shadow-[0_4px_20px_rgba(181,94,121,0.07)] text-center"
              >
                <h4 className="font-serif font-bold text-lg text-[#B55E79] mb-2">{m.title}</h4>
                <p className="text-sm text-[#5F5358] leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Closing CTA */}
        <div className="pt-8 text-center">
          <div className="bg-white border border-[#D9AEBA] rounded-3xl p-8 shadow-[0_6px_24px_rgba(181,94,121,0.08)]">
            <h3 className="font-serif text-2xl font-bold text-[#2E2326] mb-3">
              If any of this feels like your story too, let’s talk.
            </h3>
            <p className="text-sm text-[#5F5358] mb-6">
              One honest conversation can spark a lasting shift.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#B55E79] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#8E455C] transition-colors shadow-md"
            >
              Start a conversation <MessageCircle className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
