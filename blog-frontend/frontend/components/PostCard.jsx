"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function LocalDate({ isoString }) {
  if (!isoString) return null;
  const d = new Date(isoString);
  return (
    <span>
      {`${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1)
        .toString()
        .padStart(2, "0")}/${d.getFullYear()}`}
    </span>
  );
}

export default function PostCard({ post }) {
  const cover = post.CoverImage?.url
    ? post.CoverImage.url.startsWith("http")
      ? post.CoverImage.url
      : `http://localhost:1337${post.CoverImage.url}`
    : post.CoverImage?.formats?.thumbnail?.url
    ? `http://localhost:1337${post.CoverImage.formats.thumbnail.url}`
    : "/monkey.jpeg";

  const firstParagraph = post.Body?.[0]?.children?.[0]?.text || "";
  const authorName = post.author?.name || "Unknown";
  const categories = post.categories || [];
  const topCategories = categories.slice(0, 3);
  const moreCount = categories.length - topCategories.length;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-gradient-to-r from-black via-gray-900 to-blue-900 border border-slate-700 rounded-xl overflow-hidden shadow-lg hover:shadow-[0_0_20px_rgba(255,140,0,0.5)] transition-shadow duration-300 mx-auto" // keep card centered
      style={{ maxWidth: "1024px", width: "100%" }} // wider card
    >
      <div className="flex flex-col sm:flex-row gap-4 p-6 h-80 min-h-[320px]">
        {/* Cover Image (WIDE) */}
        <div className="w-full sm:w-96 h-64 sm:h-auto flex-shrink-0 rounded-md overflow-hidden bg-black shadow-inner">
          <img
            src={cover}
            alt={post.Title}
            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content (wide + larger font) */}
        <div className="flex flex-col justify-between flex-grow">
          <div>
            <Link href={`/post/${post.Slug}`}>
              <h3 className="text-2xl font-bold text-white hover:text-orange-400 transition-colors duration-300">
                {" "}
                {/* larger heading */}
                {post.Title}
              </h3>
            </Link>
            <p className="text-base text-slate-300 mt-2 line-clamp-4">
              {" "}
              {/* larger, brighter text */}
              {firstParagraph}
            </p>
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3 text-sm text-slate-200">
                {topCategories.map((c, i) => (
                  <span
                    key={i}
                    className="bg-slate-800 px-2 py-1 rounded hover:bg-orange-500 transition-colors duration-300"
                  >
                    {c}
                  </span>
                ))}
                {moreCount > 0 && (
                  <span className="bg-slate-800 px-2 py-1 rounded">
                    +{moreCount} more
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-5 gap-2 sm:gap-0">
            <div className="text-sm text-slate-400">
              {authorName} •{" "}
              <LocalDate isoString={post.Published_time_of_post} />
            </div>
            <Link
              href={`/post/${post.Slug}`}
              className="flex items-center gap-2 text-base text-orange-400 hover:underline"
            >
              Read more <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
