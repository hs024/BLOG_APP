import { api } from "../../../lib/api";
import PostCard from "../../../components/PostCard";

export default async function Profile({ params }) {
  const res = await api.get("/api/authors", {
    params: {
      filters: { Slug: { $eq: params.slug } },
      populate: "avatar,post.CoverImage",
    },
  });
  const author = res.data.data?.[0];
  if (!author) return <div className="pt-20">Author not found</div>;

  const a = author.attributes;
  return (
    <section className="pt-20 max-w-3xl mx-auto">
      <div className="flex items-center gap-6">
        {a.avatar?.data && (
          <img
            src={a.avatar.data.attributes.url}
            className="w-24 h-24 rounded-full"
          />
        )}
        <div>
          <h2 className="text-2xl font-bold">{a.name}</h2>
          <p className="text-slate-400">{a.bio?.[0]?.children?.[0]?.text}</p>
        </div>
      </div>

      <h3 className="mt-8 mb-4 text-xl">Posts</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {a.post?.data?.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </section>
  );
}
