"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PostImage } from "@/components/post-image";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  formatWibDate,
  wibIsoDate,
} from "@/lib/format-date";
import type { PostCardData } from "@/lib/posts-repository";

export const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export function PostCard({
  post,
  /**
   * First cards above the fold are the LCP element, so they load eagerly.
   * `priority` is not used because it also disables lazy loading for every
   * card, and only the first screenful needs to skip it.
   */
  priority = false,
}: {
  post: PostCardData;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  /*
   * Formatting runs inside the client component rather than on the server.
   *
   * Both sides call the same pure function on the same ISO string, and it reads
   * the zone offset from a constant instead of from the ambient locale, so the
   * two render passes cannot disagree. Doing it here also keeps the date with
   * the markup that shows it, so a future card variant cannot forget it.
   */
  const date = formatWibDate(post.createdAt);

  return (
    <motion.article
      variants={cardVariants}
      initial={shouldReduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group mb-4 block break-inside-avoid sm:mb-5 lg:mb-6"
    >
      <Link
        href={`/photo/${post.id}`}
        className="bg-muted ring-border/40 hover:shadow-raised relative block overflow-hidden rounded-2xl ring-1 outline-none transition-[box-shadow,transform] duration-200 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.985] motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        {/*
          The skeleton only makes sense while a real image is loading. When the
          post has no usable image the placeholder renders immediately.
        */}
        {post.imageAvailable && !loaded && (
          <Skeleton className="absolute inset-0 h-full w-full" />
        )}

        <PostImage
          imgurId={post.imgurId}
          alt={post.title}
          width={post.width}
          height={post.height}
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          quality={85}
          priority={priority}
          imageAvailable={post.imageAvailable}
          onSettled={() => setLoaded(true)}
          className="w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {/* Hover-revealed on pointer devices; always visible on touch. */}
        <Badge
          variant="soft"
          className="pointer-events-none absolute left-2.5 top-2.5 opacity-100 transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 motion-reduce:transition-none"
        >
          {post.category}
        </Badge>

        {/* Caption pill: title and date float over the photo's lower edge.
            Long titles wrap to a second line and are clamped there (not cut to
            one line); `title` keeps the full text on hover. The radius steps
            down from a pill to rounded-2xl so a two-line caption still looks
            deliberate. */}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-end justify-between gap-2">
          <div className="bg-card/90 text-card-foreground flex min-w-0 items-baseline gap-2 rounded-2xl px-3.5 py-1.5 backdrop-blur-md">
            <h2
              title={post.title}
              className="line-clamp-2 min-w-0 text-sm font-semibold leading-snug tracking-[-0.01em] break-words"
            >
              {post.title}
            </h2>
            {/* `<time>`: the visible dd/mm/yyyy reads as bare numbers to assistive
                tech, while `dateTime` carries the unambiguous WIB calendar day. */}
            {date && (
              <time
                dateTime={wibIsoDate(post.createdAt) ?? undefined}
                className="text-muted-foreground shrink-0 text-xs"
              >
                {date}
              </time>
            )}
          </div>

          <span
            aria-hidden="true"
            className="bg-card/90 text-card-foreground grid size-8 shrink-0 place-content-center rounded-full backdrop-blur-md"
          >
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
