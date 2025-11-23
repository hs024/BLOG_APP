import { api } from "../lib/api";
import PostCard from "../components/PostCard";

export default async function Home() {
  const res = await api.get("/api/posts", {
    params: {
      populate: {
        CoverImage: true,
        author: { populate: ["Avatar"] },
        categories: true,
        tags: true,
      },
      sort: ["Published_time_of_post:desc"],
    },
  });

  // Normalize data for PostCard
  const posts = res.data.data.map((p: any) => ({
    id: p.id,
    Title: p.Title,
    Slug: p.Slug,
    Body: p.Body,
    CoverImage: p.CoverImage || null,
    author: p.author || null,
    categories: p.categories?.map((c: any) => c.Name) || [],
    tags: p.tags?.map((t: any) => t.Name) || [],
    Published_time_of_post: p.Published_time_of_post,
    Status_of_post: p.Status_of_post || "Draft",
  }));

  return (
    <section className="pt-14 max-w-6xl mx-auto px-6">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-white tracking-wide">
        Latest Posts
      </h1>

      {/* Posts List */}
      <div className="flex flex-col gap-8">
        {posts.map((post: any) => (
          <div
            key={post.id}
            className="w-full bg-gradient-to-r  p-4 rounded-xl shadow-lg "
          >
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </section>
  );
}
