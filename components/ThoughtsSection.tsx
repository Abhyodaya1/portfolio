"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Heart, PenSquare, Send } from "lucide-react";
import { SEED_POSTS, type ThoughtPost } from "@/data/portfolio";

const ThoughtsModal = dynamic(() => import("@/components/ThoughtsModal"), {
  ssr: false,
});

const STORAGE_KEY = "abhyodaya_thought_log_v1";

const CATEGORIES = [
  "All",
  "Engineering",
  "Life & Detours",
  "Football",
  "Random 2 AM Thoughts",
] as const;

const SweatDropScribbleSvg = (
  <svg aria-hidden="true" viewBox="0 0 48 28" fill="none" className="w-9 h-5 opacity-30">
    <path
      d="M10 6 C14 14 14 20 10 22 C6 20 6 14 10 6 Z"
      stroke="#18181B"
      strokeWidth={1.2}
      vectorEffect="non-scaling-stroke"
    />
    <path
      d="M22 10 L38 10 M22 16 L34 16"
      stroke="#18181B"
      strokeWidth={1.2}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

const CoffeeMarginSvg = (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 88"
    fill="none"
    className="hidden xl:block pointer-events-none absolute -right-12 top-16 w-12 h-16 opacity-20"
  >
    <path
      d="M18 24 L24 10 L40 10 L46 24 L46 76 L18 76 Z"
      stroke="#18181B"
      strokeWidth={1.2}
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
    <path
      d="M18 24 L46 24 M24 10 L24 24 M36 24 L40 6"
      stroke="#18181B"
      strokeWidth={1.2}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    />
    <circle
      cx="32"
      cy="48"
      r="6"
      stroke="#18181B"
      strokeWidth={1.2}
      vectorEffect="non-scaling-stroke"
    />
  </svg>
);

interface ThoughtCardProps {
  post: ThoughtPost;
  titleOnly?: boolean;
  onOpen: (id: string) => void;
  onToggleLike: (id: string) => void;
}

const ThoughtCard = React.memo(function ThoughtCard({
  post,
  titleOnly = false,
  onOpen,
  onToggleLike,
}: ThoughtCardProps) {
  const [popping, setPopping] = useState(false);

  useEffect(() => {
    if (!popping) return;
    const t = setTimeout(() => setPopping(false), 240);
    return () => clearTimeout(t);
  }, [popping]);

  const handleLikeClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setPopping(true);
      onToggleLike(post.id);
    },
    [onToggleLike, post.id]
  );

  const handleOpenClick = useCallback(() => {
    onOpen(post.id);
  }, [onOpen, post.id]);

  return (
    <article className="frosted-glass-card bg-light-surface-container-lowest/85 rounded-2xl p-gutter-xl flex flex-col justify-between gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
          <span className="bg-light-surface-container text-accent-deep rounded-full px-gutter-sm py-0.5 font-label text-label-sm uppercase">
            {post.category}
          </span>
          <span className="font-label text-label-sm text-light-secondary uppercase">
            {post.date} · {post.readTime}
          </span>
        </div>

        <h3
          onClick={handleOpenClick}
          className="font-headline text-title-lg text-light-primary cursor-pointer hover:text-accent-deep transition-colors duration-state-change"
        >
          {post.title}
        </h3>

        {!titleOnly && (
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {post.excerpt}
          </p>
        )}
      </div>

      <div className="pt-gutter-sm hairline-divider-b flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={handleLikeClick}
          title={post.tooltip || "Fuel for strawberry milk"}
          className={`like-pop ${
            popping ? "is-popping" : ""
          } inline-flex items-center gap-gutter-xs rounded-full px-gutter-sm py-1 font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
            post.likedByMe
              ? "bg-light-primary text-light-on-primary"
              : "bg-light-surface-container text-light-primary hover:bg-light-surface-container-high"
          }`}
        >
          <Heart className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="tabular-nums">{post.likes}</span>
        </button>

        <button
          type="button"
          onClick={handleOpenClick}
          className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-primary hover:text-accent-deep cursor-pointer transition-colors duration-state-change"
        >
          <span>{post.comments.length} comments · Read</span>
        </button>
      </div>
    </article>
  );
});

interface ThoughtsSectionProps {
  titleOnlyCards?: boolean;
  showFullPageLink?: boolean;
}

const ThoughtsSection = React.memo(function ThoughtsSection({
  titleOnlyCards = false,
  showFullPageLink = true,
}: ThoughtsSectionProps) {
  const [posts, setPosts] = useState<ThoughtPost[]>(SEED_POSTS);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [writeOpen, setWriteOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newCat, setNewCat] = useState<ThoughtPost["category"]>("Engineering");
  const [newBody, setNewBody] = useState("");

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const id = requestAnimationFrame(() => setPosts(parsed));
          return () => cancelAnimationFrame(id);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistPosts = useCallback((next: ThoughtPost[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }, []);

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [activeCategory, posts]);

  const activePost = useMemo(
    () => posts.find((p) => p.id === activePostId) ?? null,
    [activePostId, posts]
  );

  const handleToggleLike = useCallback(
    (postId: string) => {
      setPosts((prev) => {
        const next = prev.map((p) => {
          if (p.id !== postId) return p;
          const likedByMe = !p.likedByMe;
          return {
            ...p,
            likedByMe,
            likes: Math.max(0, p.likes + (likedByMe ? 1 : -1)),
          };
        });
        persistPosts(next);
        return next;
      });
    },
    [persistPosts]
  );

  const handleAddComment = useCallback(
    (postId: string, name: string, text: string) => {
      setPosts((prev) => {
        const next = prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [{ name, text, time: "Just now" }, ...p.comments],
              }
            : p
        );
        persistPosts(next);
        return next;
      });
    },
    [persistPosts]
  );

  const handlePublish = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const titleVal = newTitle.trim();
      const bodyVal = newBody.trim();
      if (!titleVal || !bodyVal) return;

      const words = bodyVal.split(/\s+/).length;
      const mins = Math.max(1, Math.round(words / 160));
      const newPost: ThoughtPost = {
        id: `post-${Date.now()}`,
        title: titleVal,
        category: newCat,
        date: "TODAY",
        readTime: `${mins} MIN READ`,
        tooltip: "Fuel for strawberry milk",
        excerpt:
          bodyVal.length > 130 ? `${bodyVal.slice(0, 127)}...` : bodyVal,
        body: bodyVal,
        likes: 1,
        likedByMe: true,
        comments: [],
      };

      setPosts((prev) => {
        const next = [newPost, ...prev];
        persistPosts(next);
        return next;
      });
      setNewTitle("");
      setNewBody("");
      setWriteOpen(false);
    },
    [newBody, newCat, newTitle, persistPosts]
  );

  const handleOpenPost = useCallback((id: string) => {
    setActivePostId(id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActivePostId(null);
  }, []);

  const handleToggleWrite = useCallback(() => {
    setWriteOpen((prev) => !prev);
  }, []);

  const handleCloseWrite = useCallback(() => {
    setWriteOpen(false);
  }, []);

  return (
    <section id="blog" className="relative py-16 flex flex-col gap-gutter-xl">
      {/* Vertical Kanji Watermark: 創 (Create / Thought) */}
      <span
        aria-hidden="true"
        className="hidden lg:block pointer-events-none select-none font-headline text-[12rem] leading-none text-light-primary/[0.035] absolute -right-4 top-8"
        style={{ writingMode: "vertical-rl" }}
      >
        創
      </span>

      {CoffeeMarginSvg}

      {/* Header + Deadpan Sweat-Drop Scribble */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-accent-deep uppercase">
              第三訓 — THOUGHTS
            </span>
            {SweatDropScribbleSvg}
          </div>
          <h2 className="font-headline text-headline-lg text-light-primary">
            What I’m building, overthinking, or breaking today.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm self-start md:self-auto">
          {showFullPageLink && (
            <Link
              href="/thoughts"
              className="inline-flex items-center gap-gutter-xs bg-light-surface-container text-light-primary rounded-full px-gutter-md py-gutter-sm hover:bg-light-surface-container-high transition-colors duration-state-change font-body text-label-lg"
            >
              <span>Full Blog</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
          <button
            type="button"
            onClick={handleToggleWrite}
            className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary rounded-full px-gutter-lg py-gutter-sm hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
          >
            <PenSquare className="w-4 h-4" aria-hidden="true" />
            <span className="font-body text-label-lg">
              Quick Write / New Entry
            </span>
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-gutter-xs">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                isActive
                  ? "bg-light-primary text-light-on-primary"
                  : "bg-light-surface-container text-light-primary hover:bg-light-surface-container-high"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Quick Write / New Entry Frosted-Glass Drawer */}
      {writeOpen && (
        <form
          onSubmit={handlePublish}
          className="frosted-glass-card bg-light-surface-container-lowest/90 rounded-2xl p-gutter-xl flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm text-accent-deep uppercase">
              NEW THOUGHT ENTRY (SAVED LOCALLY)
            </span>
            <button
              type="button"
              onClick={handleCloseWrite}
              className="text-light-secondary hover:text-light-primary font-label text-label-sm cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <input
              type="text"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Headline (e.g. Why my Redis cache lied to me)"
              className="md:col-span-2 bg-light-surface-container/70 rounded-xl px-gutter-md py-gutter-sm font-body text-body-md text-light-primary placeholder:text-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            />
            <select
              value={newCat}
              onChange={(e) =>
                setNewCat(e.target.value as ThoughtPost["category"])
              }
              className="bg-light-surface-container/70 rounded-xl px-gutter-md py-gutter-sm font-label text-label-sm text-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <option value="Engineering">Engineering</option>
              <option value="Life & Detours">Life &amp; Detours</option>
              <option value="Football">Football</option>
              <option value="Random 2 AM Thoughts">Random 2 AM Thoughts</option>
            </select>
          </div>
          <textarea
            rows={3}
            required
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="Write the brain dump..."
            className="bg-light-surface-container/70 rounded-xl px-gutter-md py-gutter-sm font-body text-body-md text-light-primary placeholder:text-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary resize-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary rounded-full px-gutter-lg py-gutter-sm hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer font-body text-label-lg"
            >
              <span>Publish Thought</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}

      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        {filteredPosts.map((post) => (
          <ThoughtCard
            key={post.id}
            post={post}
            titleOnly={titleOnlyCards}
            onOpen={handleOpenPost}
            onToggleLike={handleToggleLike}
          />
        ))}
      </div>

      {/* Shoji-Door Modal Reader (lazy-loaded) */}
      {activePost && (
        <ThoughtsModal
          post={activePost}
          onClose={handleCloseModal}
          onToggleLike={handleToggleLike}
          onAddComment={handleAddComment}
        />
      )}
    </section>
  );
});

export default ThoughtsSection;
