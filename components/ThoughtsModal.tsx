"use client";

import React, { useCallback, useEffect, useState } from "react";
import { ArrowRight, Heart, X } from "lucide-react";
import type { ThoughtPost } from "@/data/portfolio";

interface ThoughtsModalProps {
  post: ThoughtPost | null;
  onClose: () => void;
  onToggleLike: (postId: string) => void;
  onAddComment: (postId: string, name: string, text: string) => void;
}

const ThoughtsModal = React.memo(function ThoughtsModal({
  post,
  onClose,
  onToggleLike,
  onAddComment,
}: ThoughtsModalProps) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [popping, setPopping] = useState(false);

  useEffect(() => {
    if (!post) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [post, onClose]);

  useEffect(() => {
    if (!popping) return;
    const timer = setTimeout(() => setPopping(false), 240);
    return () => clearTimeout(timer);
  }, [popping]);

  const handleLike = useCallback(() => {
    if (!post) return;
    setPopping(true);
    onToggleLike(post.id);
  }, [post, onToggleLike]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!post) return;
      const trimmedName = name.trim();
      const trimmedText = text.trim();
      if (!trimmedName || !trimmedText) return;
      onAddComment(post.id, trimmedName, trimmedText);
      setText("");
    },
    [name, onAddComment, post, text]
  );

  if (!post) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md md:p-gutter-xl bg-light-primary/20 backdrop-blur-md"
    >
      <div className="shoji-panel frosted-glass-card bg-light-surface-container-lowest/95 rounded-2xl w-full max-w-2xl max-h-[86vh] overflow-y-auto p-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span className="bg-light-surface-container text-accent-deep rounded-full px-gutter-md py-gutter-xs font-label text-label-sm uppercase">
              {post.category}
            </span>
            <span className="font-label text-label-sm text-light-secondary">
              {post.date} · {post.readTime}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reader"
            className="w-9 h-9 rounded-full bg-light-surface-container text-light-primary flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <h3
          id="blog-modal-title"
          className="font-headline text-headline-md text-light-primary"
        >
          {post.title}
        </h3>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed whitespace-pre-line">
          {post.body}
        </p>

        <div className="flex items-center justify-between gap-gutter-md py-gutter-sm hairline-divider-b">
          <button
            type="button"
            onClick={handleLike}
            title={post.tooltip || "Fuel for strawberry milk"}
            className={`like-pop ${
              popping ? "is-popping" : ""
            } inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs transition-colors duration-state-change cursor-pointer ${
              post.likedByMe
                ? "bg-light-primary text-light-on-primary"
                : "bg-light-surface-container text-light-primary hover:bg-light-primary hover:text-light-on-primary"
            }`}
          >
            <Heart className="w-4 h-4" aria-hidden="true" />
            <span className="font-label text-label-sm tabular-nums">
              {post.likes}
            </span>
            <span className="font-label text-label-sm">
              Fuel for strawberry milk
            </span>
          </button>
          <span className="font-label text-label-sm text-light-secondary">
            {post.comments.length}{" "}
            {post.comments.length === 1 ? "comment" : "comments"}
          </span>
        </div>

        {/* Comments Thread */}
        <div className="flex flex-col gap-gutter-md">
          <h4 className="font-title text-title-md text-light-primary">
            Comments
          </h4>
          <div className="flex flex-col gap-gutter-sm">
            {post.comments.length === 0 ? (
              <p className="font-body text-body-md text-light-secondary italic py-gutter-sm">
                No comments yet. Even Shinpachi hasn’t yelled at this post.
              </p>
            ) : (
              post.comments.map((comment, idx) => (
                <div
                  key={`${comment.name}-${comment.time}-${idx}`}
                  className="bg-light-surface-container/65 rounded-xl px-gutter-md py-gutter-sm flex flex-col gap-0.5"
                >
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-sm text-light-primary">
                      {comment.name}
                    </span>
                    <span className="font-label text-label-sm text-light-secondary">
                      {comment.time}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {comment.text}
                  </p>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-gutter-sm pt-gutter-xs"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="bg-light-surface-container/70 rounded-xl px-gutter-md py-gutter-xs font-body text-body-md text-light-primary placeholder:text-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              />
              <input
                type="text"
                required
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Drop a thought or roast..."
                className="sm:col-span-2 bg-light-surface-container/70 rounded-xl px-gutter-md py-gutter-xs font-body text-body-md text-light-primary placeholder:text-light-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-xs bg-light-primary text-light-on-primary rounded-full px-gutter-md py-gutter-xs hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer font-label text-label-sm"
              >
                <span>Post</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
});

export default ThoughtsModal;
