import { api } from "../../../lib/api";
import PostCard from "../../../components/PostCard";

export default async function TagPage({ params }) {
  const slug = params.slug;
  const res = await api.get("/api/posts", {
    params: {
      filters: { tags: { Slug: { $eq: slug } } },
      populate: "CoverImage,author",
    },
  });
  const posts = res.data.data || [];

  return (
    <section className="pt-20">
      <h2 className="text-2xl font-bold mb-6">Posts tagged: {slug}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </section>
  );
}
