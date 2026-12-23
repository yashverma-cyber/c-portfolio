import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Download, Menu, X } from "lucide-react";
import { BrandMark } from "../ui/BrandMark";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Life Story", path: "/life-story" },
    {
      name: "My Ventures",
      path: "/my-ventures",
      subItems: [
        { name: "KuKClean", path: "/my-ventures#kuk-clean" },
        { name: "NotPaused", path: "/my-ventures#notpaused" },
      ],
    },
    
    { name: "Press Room", path: "/achievements" },
    { name: "Work with Me", path: "/work-with-me" },
    { name: "Blog", path: "/blog" },
  ];

  const cvUrl = `${import.meta.env.BASE_URL}Kirti_Yadav_CV.pdf`;

  const currentPath = location.pathname.replace(/\/$/, "");

  const isActive = (path) => {
    const target = path.replace(/\/$/, "");
    if (target === "") return currentPath === "" || currentPath.endsWith("/portfolio");
    if (target === "/my-ventures") {
      return (
        currentPath.endsWith("/my-ventures") ||
        currentPath.endsWith("/kuk-clean") ||
        currentPath.endsWith("/notpaused")
      );
    }
    if (target === "/achievements" || target === "/press") {
      return (
        currentPath.endsWith("/achievements") ||
        currentPath.endsWith("/press")
      );
    }
    return currentPath.endsWith(target);
  };

  // Determine if current page has a dark banner at top
  const isHomePage = currentPath === "" || currentPath.endsWith("/portfolio");
  const isLifeStory = currentPath.endsWith("/life-story");
  const hasDarkHeader = isLifeStory; // Only Life Story has a dark banner now
  const useWhiteTextAtTop = hasDarkHeader && !isScrolled;

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        background: isScrolled
          ? "linear-gradient(180deg, rgba(230, 190, 198, 0.96) 0%, rgba(252, 248, 247, 0.98) 100%)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(16px)" : "none",
        borderBottom: isScrolled
          ? "1px solid var(--border)"
          : "1px solid transparent",
        boxShadow: isScrolled ? "0 6px 24px rgba(181, 94, 121, 0.08)" : "none"
      }}
    >
      <div
        className="flex w-full items-center justify-between px-6 lg:px-16 transition-all duration-300"
        style={{ height: isScrolled ? "72px" : "84px" }}
      >

        {/* Logo */}
        <div className="flex-shrink-0">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 flex items-center justify-center rounded-full shadow-sm transition-transform duration-300 group-hover:scale-105">
              <BrandMark className="w-11 h-11" />
            </div>
            <div className="flex flex-col justify-center">
              <span
                className="font-serif font-bold text-[1.35rem] tracking-tight transition-colors duration-200 leading-none"
                style={{ color: useWhiteTextAtTop ? "#FFFFFF" : "#2E2326" }}
              >
                <span style={{ color: "#B55E79" }}>Kirti Yadav</span>
              </span>
              <span className="text-[8px] sm:text-[9px] font-sans font-bold uppercase tracking-[0.15em] mt-1.5 opacity-70"
                    style={{ color: useWhiteTextAtTop ? "rgba(255,255,255,0.8)" : "#5F5358" }}>
                Multi Passionate Entrepreneur
              </span>
            </div>
          </Link>
        </div>

        {/* Nav links */}
        <div className="hidden xl:flex items-center justify-center gap-5 2xl:gap-7 font-body font-medium text-[11px] tracking-[0.14em] uppercase">
          {navItems.map((item) => {
            const active = isActive(item.path);
            const defaultTextColor = useWhiteTextAtTop ? "rgba(255, 255, 255, 0.95)" : "#2E2326";
            const activeTextColor = useWhiteTextAtTop ? "#E6BEC6" : "#B55E79";

            if (item.subItems) {
              return (
                <div key={item.name} className="relative group py-2">
                  <Link
                    to={item.path}
                    className="flex items-center gap-1 pb-1 transition-colors duration-200 whitespace-nowrap"
                    style={{ color: active ? activeTextColor : defaultTextColor }}
                  >
                    <span className={active ? "font-bold" : "group-hover:opacity-100 transition-opacity"}>
                      {item.name}
                    </span>
                    <ChevronDown className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180" />
                    {/* Animated underline */}
                    <span
                      className="absolute bottom-1 left-0 h-[2px] rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: useWhiteTextAtTop ? "#E6BEC6" : "#B55E79",
                        width: active ? "100%" : "0%",
                      }}
                    />
                  </Link>

                  {/* Dropdown Menu Wrapper (Invisible bridge) */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-max min-w-[240px] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 z-50">
                    <div className="py-2 px-1.5 rounded-2xl shadow-xl border border-[#E8CDD3]/80 bg-white/95 backdrop-blur-md transform scale-95 group-hover:scale-100 transition-transform duration-200">
                      {item.subItems.map((sub) => {
                        return (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold normal-case text-[#2E2326] hover:bg-[#F4D9DE]/40 hover:text-[#B55E79] transition-colors whitespace-nowrap"
                          >
                            <span>{sub.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.name}
                to={item.path}
                className="relative pb-1 transition-colors duration-200 group whitespace-nowrap"
                style={{ color: active ? activeTextColor : defaultTextColor }}
              >
                <span className={active ? "font-bold" : "group-hover:opacity-100 transition-opacity"}>
                  {item.name}
                </span>
                {/* Animated underline */}
                <span
                  className="absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: useWhiteTextAtTop ? "#E6BEC6" : "#B55E79",
                    width: active ? "100%" : "0%",
                  }}
                />
              </Link>
            );
          })}

          <a
            href={cvUrl}
            download="Kirti_Yadav_CV.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B55E79] text-white font-bold text-[10px] tracking-[0.14em] uppercase hover:bg-[#8e455c] transition-colors shadow-sm whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="xl:hidden flex items-center">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 -mr-2 transition-colors duration-200"
            style={{ color: useWhiteTextAtTop && !isMobileMenuOpen ? "#FFFFFF" : "#2E2326" }}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`xl:hidden absolute top-full left-0 w-full bg-white/98 backdrop-blur-xl border-b border-[#E8CDD3]/50 shadow-2xl transition-all duration-300 ease-in-out overflow-hidden ${isMobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col px-8 py-6 space-y-6 overflow-y-auto">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <div key={item.name} className="flex flex-col">
                <Link
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-lg font-serif font-bold tracking-wide transition-colors ${active ? 'text-[#B55E79]' : 'text-[#2E2326]'}`}
                >
                  {item.name}
                </Link>
                {/* "Work with Me" aur "Press Room" ke liye yeh condition ab false ho jayegi kyunki unme subItems nahi hai */}
                {item.subItems && (
                  <div className="flex flex-col pl-4 mt-3 space-y-4 border-l-2 border-[#F4D9DE]/50">
                    {item.subItems.map((sub) => {
                      const subActive = isActive(sub.path);
                      return (
                        <Link
                          key={sub.name}
                          to={sub.path}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={`flex items-center gap-3 text-sm font-medium transition-colors ${subActive ? 'text-[#B55E79]' : 'text-[#5F5358] hover:text-[#B55E79]'}`}
                        >
                          {sub.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <a
            href={cvUrl}
            download="Kirti_Yadav_CV.pdf"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B55E79] text-white font-bold text-xs tracking-[0.15em] uppercase hover:bg-[#8e455c] transition-colors shadow-md w-fit"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </nav>
  );
}