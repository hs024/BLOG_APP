import { api } from "../../../lib/api";

function formatDate(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1)
    .toString()
    .padStart(2, "0")}/${d.getFullYear()} ${d
    .getHours()
    .toString()
    .padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`;
}

export default async function PostPage({ params }) {
  const { slug } = await params;

  if (!slug) return <div className="pt-20 text-center">No slug provided</div>;

  let postData;
  try {
    const res = await api.get("/api/posts", {
      params: { filters: { Slug: { $eq: slug } }, populate: "*" },
    });
    postData = res.data.data?.[0];
  } catch (err) {
    console.error("Error fetching post:", err);
    return <div className="pt-20 text-center">Error fetching post data</div>;
  }

  if (!postData) return <div className="pt-20 text-center">Post not found</div>;

  const a = postData;
  const author = postData.author;

  let authorData = null;
  if (author?.name) {
    const authorRes = await api.get("/api/authors", {
      params: { "filters[name][$eq]": author.name, populate: "*" },
    });
    authorData = authorRes.data.data[0];
  }

  const authorAvatarUrl = authorData?.Avatar?.url
    ? authorData.Avatar.url.startsWith("http")
      ? authorData.Avatar.url
      : `http://localhost:1337${authorData.Avatar.url}`
    : "/monkey.jpeg";

  const coverImageUrl = a.CoverImage?.url
    ? a.CoverImage.url.startsWith("http")
      ? a.CoverImage.url
      : `http://localhost:1337${a.CoverImage.url}`
    : a.CoverImage?.formats?.thumbnail?.url
    ? `http://localhost:1337${a.CoverImage.formats.thumbnail.url}`
    : "/monkey.jpeg";

  return (
    <article className="pt-24 max-w-3xl mx-auto px-6">

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold mt-0 text-white tracking-wide">
        {a.Title}
      </h1>

      {/* Author Info */}
      <div className="flex items-center gap-3 my-8">
        <img
          src={authorAvatarUrl}
          alt={authorData?.name || "Author"}
          className="w-12 h-12 rounded-full border-2 border-orange-400 shadow-sm"
        />
        <div>
          <div className="text-white font-medium">
            {author?.name || "Unknown"}
          </div>
          <div className="text-xs text-slate-400">
            {formatDate(a.Published_time_of_post)}
          </div>
        </div>
      </div>
      {/* Cover Image */}
      <div className="overflow-hidden rounded-xl shadow-lg hover:shadow-[0_0_30px_rgba(255,140,0,0.5)] transition-shadow duration-300">
        <img
          src={coverImageUrl}
          alt={a.Title}
          className="w-full h-72 object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Body */}
      <div className="mt-6 prose prose-invert text-slate-100">
        {a.Body?.map((block, i) => (
          <p key={i}>
            {block.children?.map((child, j) => (
              <span key={j}>{child.text}</span>
            ))}
          </p>
        ))}
      </div>

      {/* Categories */}
      {a.categories?.length > 0 && (
        <div className="mt-6">
          <div className="text-xs font-semibold text-slate-400 mb-1">
            Categories:
          </div>
          <div className="flex flex-wrap gap-2">
            {a.categories.map((c, i) => (
              <span
                key={i}
                className="bg-gradient-to-r from-orange-500 via-black to-blue-700 text-white px-3 py-1 rounded-md text-xs hover:shadow-[0_0_8px_rgba(255,140,0,0.7)] transition-shadow duration-300"
              >
                {c.Name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      {a.tags?.length > 0 && (
        <div className="mt-4">
          <div className="text-xs font-semibold text-slate-400 mb-1">Tags:</div>
          <div className="flex flex-wrap gap-2">
            {a.tags.map((t, i) => (
              <span
                key={i}
                className="bg-gradient-to-r from-blue-700 via-black to-orange-500 text-white px-2 py-0.5 rounded text-xs hover:shadow-[0_0_6px_rgba(0,200,255,0.6)] transition-shadow duration-300"
              >
                {t.Name}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
