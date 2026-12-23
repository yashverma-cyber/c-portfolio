import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, Leaf, CheckCircle2, ArrowRight } from "lucide-react";
import { BrandMark } from "../ui/BrandMark";

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function YoutubeIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/nutritionist.kirti/",
    icon: InstagramIcon,
    label: "Kirti Yadav on Instagram",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/yadavkirti/",
    icon: LinkedinIcon,
    label: "Kirti Yadav on LinkedIn",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/watch?v=VxG3KLZJ5j0",
    icon: YoutubeIcon,
    label: "Kirti Yadav on YouTube",
  },
  {
    name: "NotPaused Community",
    href: "https://notpaused.com",
    icon: Users,
    label: "NotPaused Community",
  },
  {
    name: "KuKClean",
    href: "https://kukclean.com",
    icon: Leaf,
    label: "KuKClean",
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | error | success
  const [statusMsg, setStatusMsg] = useState("");

  const handleStayInTouch = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setStatus("error");
      setStatusMsg("Please enter a valid email address.");
      return;
    }
    setStatus("success");
    setStatusMsg("Thank you! You're on the list for updates from Kirti.");
    setEmail("");
  };

  return (
    <footer className="w-full font-body">
      {/* Decorative top border stripe */}
      <div
        style={{
          height: "3px",
          background: "var(--gradient-brand)",
        }}
      />

      {/* Main footer */}
      <div
        className="py-14 px-6 sm:px-10 lg:px-20"
        style={{
          background: "var(--gradient-surface)",
          color: "var(--text-primary)",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 max-w-[1600px] mx-auto">
          {/* Column 1: Brand Statement */}
          <div className="lg:col-span-4 lg:pr-6">
            <div className="flex items-center gap-3 mb-3">
              <BrandMark className="w-9 h-9" />
              <h3 className="text-2xl lg:text-3xl font-serif font-bold leading-tight tracking-tight text-[#2E2326]">
                KIRTI YADAV
              </h3>
            </div>
            <p className="text-sm font-normal leading-relaxed text-[#5F5358]">
              Founder, Nutritionist, Menopause Coach, Corporate Wellness Partner, Startup Mentor, and Lifelong Explorer. Bengaluru, India.
            </p>
          </div>

          {/* Column 2: Work With Me */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 text-[#B55E79]">
              WORK WITH ME
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-medium text-[#5F5358]">
              <Link to="/work-with-me" className="hover:text-[#B55E79] transition-colors">Lifestyle Transformation</Link>
              <Link to="/work-with-me" className="hover:text-[#B55E79] transition-colors">Corporate Wellness</Link>
              <Link to="/work-with-me" className="hover:text-[#B55E79] transition-colors">Menopause Program</Link>
              <Link to="/work-with-me" className="hover:text-[#B55E79] transition-colors">Startup Mentoring</Link>
            </div>
          </div>

          {/* Column 3: Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4 text-[#B55E79]">
              EXPLORE
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-medium text-[#5F5358]">
              <Link to="/life-story" className="hover:text-[#B55E79] transition-colors">Life Story</Link>
              <Link to="/press" className="hover:text-[#B55E79] transition-colors">Press Room</Link>
              <Link to="/blog" className="hover:text-[#B55E79] transition-colors">Blog</Link>
              <Link to="/contact" className="hover:text-[#B55E79] transition-colors">Contact</Link>
            </div>
          </div>

          {/* Column 4: Stay in Touch Form */}
          <div className="lg:col-span-4">
            <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase mb-3 text-[#B55E79]">
              STAY IN TOUCH
            </h4>
            <p className="text-xs text-[#5F5358] leading-relaxed mb-3">
              Occasional notes on clean nutrition, midlife wellness, and community events.
            </p>
            <form onSubmit={handleStayInTouch} noValidate className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="you@example.com"
                aria-label="Email address for updates"
                className="flex-1 px-4 py-2.5 rounded-full bg-white border border-[#E8CDD3] text-xs text-[#2E2326] placeholder:text-[#5F5358]/60 focus:outline-none focus:border-[#B55E79]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#B55E79] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#8E455C] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
            {status !== "idle" && (
              <p
                className={`mt-2.5 text-xs flex items-center gap-1.5 ${
                  status === "error" ? "text-[#8E455C] font-semibold" : "text-[#2E2326] font-medium"
                }`}
              >
                {status === "success" && <CheckCircle2 className="w-3.5 h-3.5 text-[#B55E79]" />}
                <span>{statusMsg}</span>
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar with unified social buttons */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-medium border-t border-[#E8CDD3] text-[#5F5358] max-w-[1600px] mx-auto"
        >
          <span>&copy; {new Date().getFullYear()} Kirti Yadav. All rights reserved.</span>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#B55E79]">
              Connect
            </span>
            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.name}
                    className="w-8 h-8 rounded-full bg-white border border-[#E8CDD3] text-[#5F5358] flex items-center justify-center hover:bg-[#B55E79] hover:border-[#B55E79] hover:text-white transition-all duration-200 shadow-sm"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.8} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
