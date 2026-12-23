import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Quote, Play, Calendar, ArrowRight } from "lucide-react";
import kukuImage from "../assets/kuku-image.jpeg";
import notPausedImage from "../assets/Not Paused.jpeg";
import kirtiProfile from "../assets/kirti_profile.jpg";
import womenpreneurSpeaking from "../assets/Womenpreneur 2.jpeg";
import { BrandMark } from "../components/ui/BrandMark";
import { INITIAL_BLOGS } from "../data/initialBlogs";

const BLOG_STORAGE_KEY = "kirti_portfolio_blogs_v1";

function getLatestBlogs() {
  try {
    const saved = localStorage.getItem(BLOG_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.filter((p) => p.status === "published").slice(0, 3);
      }
    }
  } catch {
    // Fallback to initial blogs
  }
  return INITIAL_BLOGS.filter((p) => p.status === "published").slice(0, 3);
}

const TEAMS_WORKED_WITH = [
  { name: "The Better India", logo: "https://img-cdn.publive.online/fit-in/360x160/filters:format(webp)/english-betterindia/media/agency_attachments/2025/06/24/2025-06-24t114615552z-img_3553-meghna-bhati-2025-06-24-17-16-15.png" },
  { name: "Applied Materials", logo: "https://www.google.com/s2/favicons?domain=appliedmaterials.com&sz=64" },
  { name: "LAM Research", logo: "https://www.google.com/s2/favicons?domain=lamresearch.com&sz=64" },
  { name: "Reliance Ajio", logo: "https://www.google.com/s2/favicons?domain=ajio.com&sz=64" },
  { name: "Christ University", logo: "" },
  { name: "Tumkur University", logo: "https://www.google.com/s2/favicons?domain=tumkuruniversity.ac.in&sz=64" },
];

const RECOGNIZED_BY = [
  { name: "NSRCEL IIM Bangalore", logo: "https://www.google.com/s2/favicons?domain=nsrcel.org&sz=64" },
  { name: "IIMR NutriHub", logo: "" },
  { name: "Goldman Sachs 10,000 Women", logo: "https://www.google.com/s2/favicons?domain=goldmansachs.com&sz=64" },
];

function MarqueePill({ item }) {
  const [imgError, setImgError] = useState(false);
  return (
    <span className="h-12 px-5 rounded-full border border-[#E8CDD3] bg-white inline-flex items-center gap-2.5 text-sm font-medium text-[#5F5358] whitespace-nowrap shadow-sm transition-all duration-300 hover:border-[#B55E79] hover:text-[#B55E79] group">
      {item.logo && !imgError ? (
        <img
          src={item.logo}
          alt={`${item.name} logo`}
          onError={() => setImgError(true)}
          className="w-5 h-5 object-contain rounded-sm grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
        />
      ) : (
        <BrandMark className="w-5 h-5 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
      )}
      <span>{item.name}</span>
    </span>
  );
}


export function HomePage() {
  const [latestPosts, setLatestPosts] = useState(() => getLatestBlogs());

  useEffect(() => {
    setLatestPosts(getLatestBlogs());
  }, []);

  return (
    <div className="bg-[#FCF8F7] min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden flex flex-col items-center text-center pt-28 pb-16 sm:pt-32 sm:pb-20"
        style={{ background: "var(--gradient-hero)" }}>

        {/* Foreground Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col items-center">

          <h1 className="font-serif text-[22vw] sm:text-[20vw] lg:text-[18vw] font-bold leading-[0.85] tracking-tight text-white uppercase select-none mb-4 sm:mb-7 opacity-95 drop-shadow-md text-center">
            KIRTI<br />YADAV
          </h1>

          <p className="text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#B55E79] mb-10 drop-shadow-sm text-center">
            Founder &middot; Nutritionist &middot; Menopause Coach &middot; Startup Mentor
          </p>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2E2326] mb-6 sm:mb-8 drop-shadow-sm px-4">
            A life in motion, made more nourishing.
          </h2>
          <p className="text-2xl sm:text-4xl font-serif italic text-[#B55E79] mb-6 sm:mb-8">Hey! I'm Kirti</p>
          <p className="text-base sm:text-lg text-[#5F5358] max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            A founder, nutritionist, and builder of kinder systems for bodies, workplaces, and the lives we're still becoming.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto px-4">
            <a href="#work-together" className="w-full sm:w-auto px-8 py-3.5 bg-[#B55E79] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#8E455C] transition-colors shadow-lg">
              Explore my work
            </a>
            <Link to="/life-story" className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#B55E79] border border-[#B55E79] rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#B55E79] hover:text-white transition-colors shadow-lg">
              Read my story
            </Link>
          </div>
        </div>
      </section>

      {/* What I Believe Band */}
      <section className="relative bg-[#B55E79] text-white py-20 px-6 sm:px-12 text-center flex flex-col items-center overflow-hidden">
        {/* Decorative background ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          {/* <span className="text-xs font-bold uppercase tracking-[0.25em] text-white/80 mb-6">
            Core Philosophy
          </span> */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-6 tracking-tight leading-tight">
            What I Believe
          </h2>
          <div className="w-16 h-0.5 bg-white/40 mb-6"></div>
          <p className="font-serif text-lg sm:text-xl text-white/95 max-w-2xl leading-relaxed italic mb-6 font-normal">
            We keep exploring, keep learning, and keep becoming someone slightly different from who we were yesterday.
          </p>

        </div>
      </section>

      {/* A letter, before anything else */}
      <section className="py-24 px-6 sm:px-12 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B55E79] inline-block mb-4">
            A letter, before anything else
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E2326]">
            A fellow explorer, making room for what's next.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Story Portrait */}
          <div className="md:col-span-5 flex justify-center">
            <div className="w-full max-w-xs sm:max-w-sm h-80 rounded-3xl border border-[#E8CDD3] bg-white shadow-xl overflow-hidden relative group">
              <img
                src={kirtiProfile}
                alt="Kirti Yadav portrait"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E2326]/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm">
                <BrandMark className="w-5 h-5" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#2E2326]">Kirti Yadav</span>
              </div>
            </div>
          </div>

          {/* Single Concise Life Story Paragraph */}
          <div className="md:col-span-7 text-center md:text-left">
            <p className="text-lg text-[#5F5358] leading-relaxed mb-8">
              I began my career in computer science building enterprise data systems for IBM, Target, and AIG, before motherhood and a 28-kilo plant-based health transformation led me into nutrition and entrepreneurship—sparking KuKClean for clean-label Indian snacks and NotPaused to help women navigate menopause without silence.
            </p>
            <Link to="/life-story" className="inline-flex items-center gap-2 px-8 py-3 border border-[#B55E79] rounded-full text-[#B55E79] font-bold text-xs uppercase tracking-widest hover:bg-[#B55E79] hover:text-white transition-all">
              Read more <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* More Things I've Built (Ventures teaser) */}
      <section className="py-24 px-6 sm:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B55E79] inline-block !mb-6">
              More things I have built
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E2326] mb-4">
              Two ventures, one belief: life gets better when we make room for what matters.
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-3xl border border-[#D9AEBA] bg-white shadow-[0_6px_24px_rgba(181,94,121,0.08)] hover:shadow-xl transition-shadow flex flex-col items-center text-center">
              <div className="h-28 flex items-center justify-center mb-6">
                <img src={kukuImage} alt="KuKClean" className="max-h-20 w-auto object-contain mix-blend-multiply" />
              </div>
              <h4 className="text-2xl font-bold text-[#2E2326] mb-2"></h4>
              <p className="font-serif italic text-lg text-[#B55E79] mb-4">Food, made kinder.</p>
              <p className="text-[#5F5358] mb-8 flex-1">
                It started with wanting to feed my own daughter better, and became clean label, plant based sweets and snacks that cafes, workplaces, and families now trust for their own kitchens.
              </p>
              <a href="https://kukclean.com" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-white border border-[#E8CDD3] rounded-full text-xs font-bold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] transition-all">
                Visit KuKClean
              </a>
            </div>
            <div className="p-10 rounded-3xl border border-[#D9AEBA] bg-white shadow-[0_6px_24px_rgba(181,94,121,0.08)] hover:shadow-xl transition-shadow flex flex-col items-center text-center">
              <div className="h-28 flex items-center justify-center mb-6">
                <img src={notPausedImage} alt="NotPaused" className="max-h-28 w-auto object-contain scale-125" style={{ mixBlendMode: 'multiply', filter: 'brightness(1.05) contrast(1.05)' }} />
              </div>
              <h4 className="text-2xl font-bold text-[#2E2326] mb-2"></h4>
              <p className="font-serif italic text-lg text-[#B55E79] mb-4">A conversation worth having.</p>
              <p className="text-[#5F5358] mb-8 flex-1">
                I didn't recognize my own perimenopause, even after years spent helping other women understand their bodies, and that gap became NotPaused: a community led platform where women 35+ can finally talk about menopause openly, without the silence or the stigma.
              </p>
              <a href="https://notpaused.com" target="_blank" rel="noopener noreferrer" className="px-8 py-3 bg-white border border-[#E8CDD3] rounded-full text-xs font-bold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] transition-all">
                Visit NotPaused
              </a>
            </div>
          </div>
        </div>
      </section>



      {/* Ways We Can Work Together */}
      <section id="work-together" className="py-24 px-6 sm:px-12 bg-[#F4D9DE]/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B55E79] inline-block mb-6">
              Ways we can work together
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E2326] mb-4">
              One calling, several ways of showing up for you.
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { num: "01", title: "Menopause Program", desc: "Real support through menopause, without having to figure it out alone." },
              { num: "02", title: "Corporate Wellness", desc: "Bringing real wellness, not just perks, into how a team works." },
              { num: "03", title: "Startup Mentoring", desc: "Empathy first, then the business side, for women building something of their own." },
              { num: "04", title: "Lifestyle Transformation", desc: "A real, guided reset for your plate, at your pace, one on one." }
            ].map((item, idx) => (
              <div key={`${item.num}-${idx}`} className="p-8 bg-white rounded-2xl border border-[#D9AEBA] shadow-[0_4px_20px_rgba(181,94,121,0.07)] hover:shadow-md transition-shadow">
                <span className="text-[#B55E79] font-bold text-sm mb-4 block">{item.num}</span>
                <h4 className="text-xl font-bold text-[#2E2326] mb-2">{item.title}</h4>
                <p className="text-[#5F5358] mb-6">{item.desc}</p>
                <Link to="/work-with-me" className="text-[#B55E79] text-xs font-bold uppercase tracking-widest hover:underline underline-offset-4">
                  Learn more
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW CONTENT SECTION: Featured Media / In depth Conversation (PDF Sec 3.3) */}
      <section className="py-20 px-6 sm:px-12 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-[#FCF8F7] to-[#F4D9DE]/40 border border-[#E8CDD3] shadow-md flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/2 flex flex-col items-start">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B55E79] mb-4">
                Featured Conversation
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2E2326] mb-4 leading-tight">
                A conversation on building with purpose with Shraddha Sharma, Founder of YourStory
              </h3>
              <p className="text-[#5F5358] text-sm leading-relaxed mb-6">
                A wide ranging, extended discussion capturing Kirti's own philosophy in her own words, reflecting on her journey from computer science to clean eating, founding KuKClean, and supporting women's midlife health.
              </p>
              <a
                href="https://www.youtube.com/watch?v=VxG3KLZJ5j0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#B55E79] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#8e455c] transition-colors shadow-sm"
              >
                <Play className="w-4 h-4 fill-current" /> Watch Full Conversation
              </a>
            </div>

            <a
              href="https://www.youtube.com/watch?v=VxG3KLZJ5j0"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-1/2 block"
            >
              <div className="w-full bg-[#2E2326] rounded-2xl overflow-hidden shadow-xl aspect-video relative flex items-center justify-center group cursor-pointer border border-[#E8CDD3]">
                <img
                  src="https://img.youtube.com/vi/VxG3KLZJ5j0/maxresdefault.jpg"
                  alt="Featured Conversation Thumbnail with Shraddha Sharma"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2326]/90 via-[#2E2326]/45 to-[#2E2326]/20 z-10"></div>

                <div className="relative z-20 flex flex-col items-center text-center p-6">
                  <div className="w-16 h-16 rounded-full bg-[#B55E79] text-white flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </div>

                  <span className="text-white font-serif font-bold text-lg mb-1">
                    Shraddha Sharma, Founder of YourStory
                  </span>

                  <span className="text-white/80 text-xs font-medium">
                    A Conversation on Building with Purpose
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Credibility Band */}
      <section className="py-24 px-6 w-full bg-[#FCF8F7] border-y border-[#E8CDD3] relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[2px] bg-gradient-to-r from-transparent via-[#B55E79]/20 to-transparent"></div>

        <div className=" mx-auto relative z-10">

          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 items-start">

            {/* LEFT - IMAGE BOX */}
            <div className="md:col-span-2 flex justify-center">
              <div className="w-full max-w-sm h-[350px] sm:h-[430px] rounded-3xl border border-[#E8CDD3] bg-white shadow-xl overflow-hidden relative group">
                <img
                  src={womenpreneurSpeaking}
                  alt="Kirti Yadav speaking at leadership conclave"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2326]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E6BEC6] block mb-1">
                    Ecosystem &amp; Recognition
                  </span>
                  <p className="font-serif text-lg font-bold leading-snug">
                    Partnering with corporates, universities &amp; founders across India.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT - THREE SECTIONS */}
            <div className="md:col-span-3 space-y-14 overflow-hidden">

              {/* TEAMS MARQUEE */}
              <div className="text-center">
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#B55E79] mb-6 flex items-center justify-center gap-4">
                  <span className="w-12 sm:w-20 h-px bg-[#E8CDD3]"></span>
                  Teams I've Worked With
                  <span className="w-12 sm:w-20 h-px bg-[#E8CDD3]"></span>
                </p>

                <div className="marquee-wrapper py-2">
                  <div className="marquee-track">
                    {TEAMS_WORKED_WITH.map((team) => (
                      <MarqueePill key={`t1-${team.name}`} item={team} />
                    ))}
                    <div className="marquee-duplicate flex gap-4">
                      {TEAMS_WORKED_WITH.map((team) => (
                        <MarqueePill key={`t2-${team.name}`} item={team} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* RECOGNIZED BY MARQUEE */}
              <div className="text-center">
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#B55E79] mb-6 flex items-center justify-center gap-4">
                  <span className="w-12 sm:w-20 h-px bg-[#E8CDD3]"></span>
                  Recognized By
                  <span className="w-12 sm:w-20 h-px bg-[#E8CDD3]"></span>
                </p>

                <div className="marquee-wrapper py-2">
                  <div className="marquee-track" style={{ animationDuration: "22s" }}>
                    {[...RECOGNIZED_BY, ...RECOGNIZED_BY].map((org, idx) => (
                      <MarqueePill key={`r1-${idx}-${org.name}`} item={org} />
                    ))}
                    <div className="marquee-duplicate flex gap-4">
                      {[...RECOGNIZED_BY, ...RECOGNIZED_BY].map((org, idx) => (
                        <MarqueePill key={`r2-${idx}-${org.name}`} item={org} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* YOU MAY HAVE SEEN ME AT */}
              <div className="text-center">
                <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#B55E79] mb-6 flex items-center justify-center gap-4">
                  <span className="w-12 sm:w-20 h-px bg-[#E8CDD3]"></span>
                  You May Have Seen Me At
                  <span className="w-12 sm:w-20 h-px bg-[#E8CDD3]"></span>
                </p>

                <div className="flex flex-wrap justify-center gap-3">
                  {[
                    { name: "YourStory", link: "https://yourstory.com/smbstory/woman-entrepreneur-bengaluru-healthy-snacks-vegan-food-kukclean", logo: "https://www.google.com/s2/favicons?domain=yourstory.com&sz=64" },
                    { name: "India Today", link: "https://yourstory.com/smbstory/woman-entrepreneur-bengaluru-healthy-snacks-vegan-food-kukclean", logo: "https://www.google.com/s2/favicons?domain=indiatoday.in&sz=64" },
                    { name: "Deccan Herald", link: "https://www.deccanherald.com/india/karnataka/bengaluru/virus-outbreak-nudges-many-towards-veganism-909373.html", logo: "https://www.google.com/s2/favicons?domain=deccanherald.com&sz=64" },
                    { name: "The Better India", link: "https://thebetterindia.com/306747/kirti-yadav-kukclean-bengaluru-offers-plant-based-vegan-sugar-free-healthy-snacks-for-diabetes-patients/", logo: "https://www.google.com/s2/favicons?domain=thebetterindia.com&sz=64" }
                  ].map(pub => (
                    <a
                      key={pub.name}
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-full border border-[#B55E79]/30 bg-[#F4D9DE]/30 flex items-center gap-2 text-sm font-bold text-[#B55E79] hover:bg-[#B55E79] hover:border-[#B55E79] hover:text-white hover:-translate-y-1 transition-all duration-300 shadow-sm"
                    >
                      <img
                        src={pub.logo}
                        alt={`${pub.name} logo`}
                        className="w-5 h-5 object-contain rounded-sm"
                      />
                      {pub.name}
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* NEW CONTENT SECTION: Founders' Manifesto & Core Mission */}
      <section className="py-20 px-6 sm:px-12 text-white" style={{ background: "var(--gradient-brand)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="w-12 h-12 text-[#E6BEC6]/70 mx-auto mb-6" />
          <p className="font-serif text-2xl sm:text-4xl leading-snug mb-8 drop-shadow-sm font-medium">
            My mission is simple: 1 million plate level changes.
          </p>
          <div className="w-20 h-0.5 bg-[#E6BEC6]/40 mx-auto mb-8"></div>
          <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed font-light mb-4">
            I've educated individuals and built communities to inspire them. I do not perform a persona or sell standard products I work with real people, real bodies, and real lives.
          </p>
        </div>
      </section>

      {/* Blog Section (replaces Latest Preview) */}
      <section className="py-24 px-6 sm:px-12 bg-[#FCF8F7]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#B55E79] block mb-2">
                From the Journal
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#2E2326]">
                Latest from the Blog
              </h3>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B55E79] hover:underline underline-offset-4"
            >
              View all posts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {latestPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-3xl border border-[#D9AEBA] overflow-hidden shadow-[0_4px_20px_rgba(181,94,121,0.07)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4D9DE]/40 relative">
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center p-6"
                      style={{ background: "var(--gradient-surface)" }}
                    >
                      <BrandMark className="w-12 h-12 opacity-80" />
                    </div>
                  )}
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest text-[#B55E79] mb-3">
                    <span>{post.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#5F5358] font-medium normal-case tracking-normal">
                      <Calendar className="w-3 h-3" />
                      {post.publishedAt}
                    </span>
                  </div>

                  <h4 className="font-serif text-xl font-bold text-[#2E2326] mb-3 leading-snug">
                    {post.title}
                  </h4>

                  <p className="text-sm text-[#5F5358] leading-relaxed mb-6 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#B55E79] hover:underline underline-offset-4"
                  >
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="bg-[#B55E79] text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-6">
            If something here made you feel seen, let's begin there.
          </h2>
          <p className="text-white/80 mb-10">
            A single honest conversation can change everything.
          </p>
          <Link to="/contact" className="inline-block px-10 py-4 bg-white text-[#B55E79] rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[#FDF5F6] transition-colors">
            Start a conversation
          </Link>
        </div>
      </section>
    </div>
  );
}