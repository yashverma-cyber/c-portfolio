import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  PenLine,
  BookOpen,
  Plus,
  Search,
  Trash2,
  Edit3,
  Eye,
  Clock,
  Calendar,
  ArrowLeft,
  CheckCircle2,
  FileText,
  Sparkles,
  Bold,
  Italic,
  Heading2,
  Quote,
  List,
  ImagePlus,
  Download,
  Upload,
  X,
} from "lucide-react";
import { BLOG_CATEGORIES, INITIAL_BLOGS } from "../data/initialBlogs";

const STORAGE_KEY = "kirti_portfolio_blogs_v1";

function estimateReadTime(text) {
  const words = (text || "").trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 180));
  return `${mins} min read`;
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function renderInlineFormatting(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-[#2E2326]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

function ArticleContent({ content }) {
  const blocks = useMemo(() => {
    const lines = (content || "").split("\n");
    const result = [];
    let listBuffer = [];

    const flushList = () => {
      if (listBuffer.length > 0) {
        result.push({ type: "list", items: listBuffer });
        listBuffer = [];
      }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        continue;
      }
      if (line.startsWith("- ") || line.startsWith("* ")) {
        listBuffer.push(line.slice(2));
        continue;
      }
      flushList();
      if (line.startsWith("### ")) {
        result.push({ type: "h3", text: line.slice(4) });
      } else if (line.startsWith("## ")) {
        result.push({ type: "h2", text: line.slice(3) });
      } else if (line.startsWith("> ")) {
        result.push({ type: "quote", text: line.slice(2).replace(/^"|"$/g, "") });
      } else {
        result.push({ type: "p", text: line });
      }
    }
    flushList();
    return result;
  }, [content]);

  return (
    <div className="space-y-5 text-[#4A3F43] text-base sm:text-[17px] leading-relaxed">
      {blocks.map((block, i) => {
        if (block.type === "h2") {
          return (
            <h2
              key={i}
              className="font-serif text-2xl sm:text-3xl font-bold text-[#2E2326] pt-4"
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3
              key={i}
              className="font-serif text-xl sm:text-2xl font-bold text-[#B55E79] pt-2"
            >
              {block.text}
            </h3>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={i}
              className="my-6 pl-5 pr-4 py-4 border-l-4 border-[#B55E79] bg-[#F4D9DE]/25 rounded-r-2xl font-serif italic text-lg text-[#2E2326]"
            >
              “{block.text}”
            </blockquote>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={i} className="space-y-2.5 pl-5 list-disc marker:text-[#B55E79]">
              {block.items.map((item, j) => (
                <li key={j}>{renderInlineFormatting(item)}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{renderInlineFormatting(block.text)}</p>;
      })}
    </div>
  );
}

const EMPTY_DRAFT = {
  id: null,
  title: "",
  excerpt: "",
  category: "Nutrition",
  coverImage: "",
  content: "",
  status: "published",
};

export function BlogPage() {
  const { id: routePostId } = useParams();
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial blogs if storage is unavailable
    }
    return INITIAL_BLOGS;
  });

  const [panelMode, setPanelMode] = useState("read"); // "read" | "write"
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    if (routePostId) {
      const found = blogs.find((b) => b.id === routePostId);
      if (found) {
        setActivePost(found);
        setPanelMode("read");
      }
    } else {
      setActivePost(null);
    }
  }, [routePostId, blogs]);

  // Writer Studio state
  const [draft, setDraft] = useState(EMPTY_DRAFT);
  const [showPreview, setShowPreview] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const textareaRef = useRef(null);
  const importInputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
    } catch {
      // Ignore storage quota errors
    }
  }, [blogs]);

  const notify = (message, type = "success") => {
    setFeedback({ message, type });
    setTimeout(() => {
      setFeedback((curr) => (curr?.message === message ? null : curr));
    }, 3500);
  };

  const publishedBlogs = useMemo(
    () => blogs.filter((b) => b.status === "published"),
    [blogs]
  );

  const filteredPublished = useMemo(() => {
    return publishedBlogs.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.content.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [publishedBlogs, selectedCategory, searchQuery]);

  const allCategories = useMemo(() => {
    const extra = blogs.map((b) => b.category).filter(Boolean);
    return ["All", ...Array.from(new Set([...BLOG_CATEGORIES, ...extra]))];
  }, [blogs]);

  const insertSnippet = (before, after = "", placeholder = "text") => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = draft.content.slice(start, end) || placeholder;
    const next =
      draft.content.slice(0, start) +
      before +
      selected +
      after +
      draft.content.slice(end);
    setDraft((prev) => ({ ...prev, content: next }));
    requestAnimationFrame(() => {
      el.focus();
      const cursorPos = start + before.length + selected.length;
      el.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const handleCoverUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setDraft((prev) => ({ ...prev, coverImage: String(reader.result || "") }));
    };
    reader.readAsDataURL(file);
  };

  const handleSavePost = (targetStatus) => {
    if (!draft.title.trim()) {
      notify("Please add a blog title before saving.", "error");
      return;
    }
    if (!draft.content.trim()) {
      notify("Please write some content for your blog post.", "error");
      return;
    }

    const nowDate = new Date().toISOString().slice(0, 10);
    const readTime = estimateReadTime(draft.content);
    const autoExcerpt =
      draft.excerpt.trim() ||
      draft.content
        .replace(/[#>*`-]/g, "")
        .trim()
        .slice(0, 145) + "...";

    if (draft.id) {
      setBlogs((prev) =>
        prev.map((item) =>
          item.id === draft.id
            ? {
                ...item,
                title: draft.title.trim(),
                excerpt: autoExcerpt,
                category: draft.category,
                coverImage: draft.coverImage.trim(),
                content: draft.content.trim(),
                status: targetStatus,
                readTime,
              }
            : item
        )
      );
      notify(
        targetStatus === "published"
          ? "Blog post updated and published!"
          : "Draft updated!"
      );
    } else {
      const newPost = {
        id: `post-${Date.now()}`,
        title: draft.title.trim(),
        excerpt: autoExcerpt,
        category: draft.category,
        author: "Kirti Yadav",
        publishedAt: nowDate,
        readTime,
        status: targetStatus,
        coverImage: draft.coverImage.trim(),
        content: draft.content.trim(),
      };
      setBlogs((prev) => [newPost, ...prev]);
      notify(
        targetStatus === "published"
          ? "New blog post published!"
          : "Saved to your drafts!"
      );
    }

    setDraft(EMPTY_DRAFT);
    setShowPreview(false);
    if (targetStatus === "published") {
      setPanelMode("read");
    }
  };

  const handleEditPost = (post) => {
    setDraft({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      category: post.category,
      coverImage: post.coverImage || "",
      content: post.content,
      status: post.status,
    });
    setShowPreview(false);
    setActivePost(null);
    setPanelMode("write");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeletePost = (id) => {
    setBlogs((prev) => prev.filter((p) => p.id !== id));
    if (draft.id === id) setDraft(EMPTY_DRAFT);
    if (activePost?.id === id) setActivePost(null);
    setConfirmDeleteId(null);
    notify("Blog post deleted.");
  };

  const handleExportBlogs = () => {
    const blob = new Blob([JSON.stringify(blogs, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kirti-yadav-blogs-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Exported all blog posts as JSON.");
  };

  const handleImportBlogs = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "[]"));
        if (!Array.isArray(parsed)) throw new Error("Invalid format");
        setBlogs(parsed);
        notify(`Imported ${parsed.length} blog post(s).`);
      } catch {
        notify("Could not import file. Please choose a valid JSON backup.", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="min-h-screen bg-[#FCF8F7] font-body text-[#2E2326] pt-28 pb-24">
      {/* Top Editorial Header */}
      <section className="px-6 sm:px-12 max-w-6xl mx-auto mb-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#F4D9DE]/60 via-white to-[#FCF8F7] border border-[#E8CDD3] p-8 sm:p-12 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[#B55E79] text-xs font-bold tracking-[0.22em] uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Journal &amp; Reflections</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#2E2326] tracking-tight mb-3">
                Kirti’s Blog Panel
              </h1>
              <p className="text-[#5F5358] max-w-2xl text-sm sm:text-base leading-relaxed">
                Thoughts on nourishing plates, navigating menopause without silence,
                and building purpose-led ventures. Read published essays or switch to
                the dedicated Writer Studio to compose and publish new posts.
              </p>
            </div>

            {/* Dedicated Mode Switcher: Read Blogs vs Write Blog */}
            <div className="inline-flex p-1.5 rounded-full bg-white border border-[#E8CDD3] shadow-sm self-start lg:self-auto">
              <button
                type="button"
                onClick={() => {
                  setPanelMode("read");
                  setActivePost(null);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  panelMode === "read"
                    ? "bg-[#B55E79] text-white shadow-sm"
                    : "text-[#5F5358] hover:text-[#B55E79]"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Blogs ({publishedBlogs.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPanelMode("write");
                  setActivePost(null);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  panelMode === "write"
                    ? "bg-[#B55E79] text-white shadow-sm"
                    : "text-[#5F5358] hover:text-[#B55E79]"
                }`}
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>Write Blog</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback Banner */}
      {feedback && (
        <div className="px-6 sm:px-12 max-w-6xl mx-auto mb-6">
          <div
            className={`flex items-center justify-between px-5 py-3.5 rounded-2xl border text-sm font-medium shadow-sm ${
              feedback.type === "error"
                ? "bg-red-50 border-red-200 text-red-800"
                : "bg-white border-[#B55E79]/40 text-[#2E2326]"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2
                className={`w-4 h-4 ${
                  feedback.type === "error" ? "text-red-600" : "text-[#B55E79]"
                }`}
              />
              <span>{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs opacity-60 hover:opacity-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════
          MODE 1: READER VIEW (or Single Article View)
         ══════════════════════════════════════════════════════ */}
      {panelMode === "read" && (
        <section className="px-6 sm:px-12 max-w-6xl mx-auto">
          {activePost ? (
            <article className="bg-white rounded-3xl border border-[#E8CDD3] p-6 sm:p-12 shadow-sm max-w-4xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    navigate("/blog");
                  }}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#B55E79] hover:underline underline-offset-4 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to all blogs
                </button>
                <button
                  type="button"
                  onClick={() => handleEditPost(activePost)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E8CDD3] text-xs font-bold text-[#5F5358] hover:border-[#B55E79] hover:text-[#B55E79] transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit in Studio
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#B55E79] mb-4">
                <span className="px-3 py-1 rounded-full bg-[#F4D9DE]/60">
                  {activePost.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#5F5358] font-medium normal-case tracking-normal">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(activePost.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-1 text-[#5F5358] font-medium normal-case tracking-normal">
                  <Clock className="w-3.5 h-3.5" />
                  {activePost.readTime}
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2E2326] leading-tight mb-4">
                {activePost.title}
              </h2>
              <p className="text-base sm:text-lg text-[#5F5358] italic font-serif mb-8">
                {activePost.excerpt}
              </p>

              {activePost.coverImage && (
                <div className="mb-8 rounded-2xl overflow-hidden border border-[#E8CDD3] max-h-[420px]">
                  <img
                    src={activePost.coverImage}
                    alt={activePost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="border-t border-[#E8CDD3] pt-8">
                <ArticleContent content={activePost.content} />
              </div>

              <div className="mt-12 pt-6 border-t border-[#E8CDD3] flex items-center justify-between">
                <span className="text-sm font-medium text-[#5F5358]">
                  Written by <strong className="text-[#2E2326]">{activePost.author || "Kirti Yadav"}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="px-6 py-2.5 rounded-full bg-[#B55E79] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#8e455c] transition-colors cursor-pointer"
                >
                  More Articles
                </button>
              </div>
            </article>
          ) : (
            <>
              {/* Filter & Search Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                <div className="flex flex-wrap gap-2">
                  {allCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-[#B55E79] text-white shadow-sm"
                          : "bg-white border border-[#E8CDD3] text-[#5F5358] hover:border-[#B55E79] hover:text-[#B55E79]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-[#5F5358] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#E8CDD3] text-sm text-[#2E2326] placeholder:text-[#5F5358]/60 focus:outline-none focus:border-[#B55E79]"
                  />
                </div>
              </div>

              {/* Blog Grid */}
              {filteredPublished.length === 0 ? (
                <div className="bg-white rounded-3xl border border-[#E8CDD3] p-12 text-center">
                  <FileText className="w-10 h-10 text-[#CF99A6] mx-auto mb-3" />
                  <h3 className="font-serif text-2xl font-bold text-[#2E2326] mb-2">
                    No matching articles yet
                  </h3>
                  <p className="text-sm text-[#5F5358] mb-6">
                    Try another search term or write a new post in the Writer Studio.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(EMPTY_DRAFT);
                      setPanelMode("write");
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B55E79] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#8e455c] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Write New Blog
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {filteredPublished.map((post) => (
                    <div
                      key={post.id}
                      onClick={() => navigate(`/blog/${post.id}`)}
                      className="group bg-white rounded-3xl border border-[#E8CDD3] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
                    >
                      {post.coverImage ? (
                        <div className="h-48 overflow-hidden bg-[#F4D9DE]/30">
                          <img
                            src={post.coverImage}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div className="h-3 bg-gradient-to-r from-[#E6BEC6] via-[#B55E79] to-[#CF99A6]" />
                      )}

                      <div className="p-7 flex-1 flex flex-col">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest text-[#B55E79] mb-3">
                          <span className="px-2.5 py-1 rounded-full bg-[#F4D9DE]/50">
                            {post.category}
                          </span>
                          <span className="text-[#5F5358] font-medium normal-case tracking-normal">
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-bold text-[#2E2326] group-hover:text-[#B55E79] transition-colors mb-3 leading-snug">
                          {post.title}
                        </h3>

                        <p className="text-sm text-[#5F5358] leading-relaxed mb-6 flex-1 line-clamp-3">
                          {post.excerpt}
                        </p>

                        <div className="pt-4 border-t border-[#E8CDD3]/70 flex items-center justify-between text-xs">
                          <span className="text-[#5F5358]">
                            {formatDate(post.publishedAt)}
                          </span>
                          <span className="font-bold uppercase tracking-widest text-[#B55E79] group-hover:underline underline-offset-4">
                            Read Article →
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          MODE 2: DEDICATED BLOG WRITER PANEL
         ══════════════════════════════════════════════════════ */}
      {panelMode === "write" && (
        <section className="px-6 sm:px-12 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left / Main: Composer */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-[#E8CDD3] p-6 sm:p-10 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-[#E8CDD3]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B55E79] block mb-1">
                    Dedicated Writer Studio
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2E2326]">
                    {draft.id ? "Edit Blog Post" : "Compose a New Blog"}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  {draft.id && (
                    <button
                      type="button"
                      onClick={() => {
                        setDraft(EMPTY_DRAFT);
                        setShowPreview(false);
                      }}
                      className="px-4 py-2 rounded-full border border-[#E8CDD3] text-xs font-bold text-[#5F5358] hover:border-[#B55E79] hover:text-[#B55E79] cursor-pointer"
                    >
                      New Blank Post
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      showPreview
                        ? "bg-[#2E2326] text-white border-[#2E2326]"
                        : "border-[#E8CDD3] text-[#2E2326] hover:border-[#B55E79]"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{showPreview ? "Back to Editor" : "Live Preview"}</span>
                  </button>
                </div>
              </div>

              {showPreview ? (
                <div className="py-2">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#B55E79] mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#F4D9DE]/60">
                      {draft.category}
                    </span>
                    <span className="text-[#5F5358] font-medium normal-case tracking-normal">
                      {estimateReadTime(draft.content)}
                    </span>
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#2E2326] mb-3">
                    {draft.title || "Untitled Blog Post"}
                  </h3>
                  {draft.excerpt && (
                    <p className="font-serif italic text-lg text-[#5F5358] mb-6">
                      {draft.excerpt}
                    </p>
                  )}
                  {draft.coverImage && (
                    <img
                      src={draft.coverImage}
                      alt="Cover preview"
                      className="w-full max-h-72 object-cover rounded-2xl border border-[#E8CDD3] mb-6"
                    />
                  )}
                  <div className="border-t border-[#E8CDD3] pt-6">
                    <ArticleContent
                      content={draft.content || "Start writing to see your preview here..."}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#5F5358] mb-2">
                      Blog Title *
                    </label>
                    <input
                      type="text"
                      value={draft.title}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, title: e.target.value }))
                      }
                      placeholder="e.g., Why Small Plate-Level Shifts Change Everything"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FCF8F7] border border-[#E8CDD3] text-[#2E2326] font-serif text-lg focus:outline-none focus:border-[#B55E79]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-[#5F5358] mb-2">
                        Category
                      </label>
                      <select
                        value={draft.category}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, category: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-2xl bg-[#FCF8F7] border border-[#E8CDD3] text-sm text-[#2E2326] focus:outline-none focus:border-[#B55E79]"
                      >
                        {BLOG_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-[#5F5358] mb-2">
                        Cover Image (Optional)
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          value={draft.coverImage.startsWith("data:") ? "" : draft.coverImage}
                          onChange={(e) =>
                            setDraft((prev) => ({ ...prev, coverImage: e.target.value }))
                          }
                          placeholder="Paste image URL or upload →"
                          className="flex-1 px-4 py-3 rounded-2xl bg-[#FCF8F7] border border-[#E8CDD3] text-sm text-[#2E2326] focus:outline-none focus:border-[#B55E79]"
                        />
                        <label className="inline-flex items-center justify-center px-3.5 py-3 rounded-2xl border border-[#E8CDD3] bg-[#FCF8F7] text-[#B55E79] hover:border-[#B55E79] cursor-pointer" title="Upload cover image">
                          <ImagePlus className="w-4 h-4" />
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleCoverUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#5F5358] mb-2">
                      Short Summary / Excerpt
                    </label>
                    <input
                      type="text"
                      value={draft.excerpt}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, excerpt: e.target.value }))
                      }
                      placeholder="A 1-2 sentence hook shown on the blog card (auto-generated if left blank)"
                      className="w-full px-4 py-3 rounded-2xl bg-[#FCF8F7] border border-[#E8CDD3] text-sm text-[#2E2326] focus:outline-none focus:border-[#B55E79]"
                    />
                  </div>

                  {/* Formatting Toolbar + Body */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-[#5F5358]">
                        Article Content *
                      </label>
                      <span className="text-[11px] text-[#5F5358]">
                        {estimateReadTime(draft.content)}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-t-2xl bg-[#F4D9DE]/35 border border-b-0 border-[#E8CDD3]">
                      <button
                        type="button"
                        onClick={() => insertSnippet("\n## ", "", "Section Heading")}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8CDD3]/80 text-xs font-semibold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] cursor-pointer"
                        title="Add Heading"
                      >
                        <Heading2 className="w-3.5 h-3.5" />
                        Heading
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("**", "**", "bold text")}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8CDD3]/80 text-xs font-semibold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] cursor-pointer"
                        title="Bold"
                      >
                        <Bold className="w-3.5 h-3.5" />
                        Bold
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("*", "*", "italic text")}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8CDD3]/80 text-xs font-semibold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] cursor-pointer"
                        title="Italic"
                      >
                        <Italic className="w-3.5 h-3.5" />
                        Italic
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("\n> ", "", "A memorable quote...")}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8CDD3]/80 text-xs font-semibold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] cursor-pointer"
                        title="Quote"
                      >
                        <Quote className="w-3.5 h-3.5" />
                        Quote
                      </button>
                      <button
                        type="button"
                        onClick={() => insertSnippet("\n- ", "", "Key takeaway")}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E8CDD3]/80 text-xs font-semibold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] cursor-pointer"
                        title="Bullet List"
                      >
                        <List className="w-3.5 h-3.5" />
                        Bullet
                      </button>
                    </div>

                    <textarea
                      ref={textareaRef}
                      rows={12}
                      value={draft.content}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, content: e.target.value }))
                      }
                      placeholder="Write your story, insights, or reflections here... Use ## for headings, > for quotes, and - for bullet points."
                      className="w-full px-4 py-4 rounded-b-2xl bg-[#FCF8F7] border border-[#E8CDD3] text-sm sm:text-base text-[#2E2326] leading-relaxed focus:outline-none focus:border-[#B55E79] resize-y"
                    />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-[#E8CDD3] flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#5F5358]">
                  Saved locally in your browser. Export JSON anytime for backup.
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSavePost("draft")}
                    className="px-6 py-3 rounded-full border border-[#B55E79] text-[#B55E79] text-xs font-bold uppercase tracking-widest hover:bg-[#F4D9DE]/40 transition-colors cursor-pointer"
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSavePost("published")}
                    className="px-7 py-3 rounded-full bg-[#B55E79] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#8e455c] transition-colors shadow-md cursor-pointer"
                  >
                    {draft.id ? "Update & Publish" : "Publish Blog"}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Manage All Posts & Backup */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl border border-[#E8CDD3] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-xl font-bold text-[#2E2326]">
                    Your Posts ({blogs.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(EMPTY_DRAFT);
                      setShowPreview(false);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#B55E79] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    New
                  </button>
                </div>

                <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                  {blogs.map((post) => (
                    <div
                      key={post.id}
                      className={`p-4 rounded-2xl border transition-colors ${
                        draft.id === post.id
                          ? "border-[#B55E79] bg-[#F4D9DE]/25"
                          : "border-[#E8CDD3]/80 bg-[#FCF8F7]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            post.status === "published"
                              ? "bg-[#F4D9DE] text-[#B55E79]"
                              : "bg-[#E8CDD3]/70 text-[#5F5358]"
                          }`}
                        >
                          {post.status}
                        </span>
                        <span className="text-[11px] text-[#5F5358]">
                          {formatDate(post.publishedAt)}
                        </span>
                      </div>

                      <h4 className="font-serif font-bold text-sm text-[#2E2326] line-clamp-2 mb-3">
                        {post.title}
                      </h4>

                      {confirmDeleteId === post.id ? (
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E8CDD3]">
                          <span className="text-[11px] font-semibold text-red-700">
                            Delete this post?
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDeletePost(post.id)}
                              className="text-[11px] font-bold text-red-600 hover:underline cursor-pointer"
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="text-[11px] font-bold text-[#5F5358] hover:underline cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 pt-2 border-t border-[#E8CDD3]/60">
                          <button
                            type="button"
                            onClick={() => handleEditPost(post)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#B55E79] hover:underline cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            Edit
                          </button>
                          {post.status === "published" && (
                            <button
                              type="button"
                              onClick={() => {
                                setActivePost(post);
                                setPanelMode("read");
                              }}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#5F5358] hover:text-[#2E2326] cursor-pointer"
                            >
                              <Eye className="w-3 h-3" />
                              View
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(post.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#5F5358] hover:text-red-600 ml-auto cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Backup / Export Card */}
              <div className="bg-white rounded-3xl border border-[#E8CDD3] p-6 shadow-sm">
                <h4 className="font-serif text-lg font-bold text-[#2E2326] mb-1.5">
                  Backup &amp; Portability
                </h4>
                <p className="text-xs text-[#5F5358] leading-relaxed mb-4">
                  Download your written blogs as a JSON file or restore from a saved backup.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportBlogs}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E8CDD3] text-xs font-bold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export
                  </button>
                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E8CDD3] text-xs font-bold text-[#2E2326] hover:border-[#B55E79] hover:text-[#B55E79] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Import
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    onChange={handleImportBlogs}
                    className="hidden"
                  />
                </div>
              </div>
            </aside>
          </div>
        </section>
      )}
    </div>
  );
}
