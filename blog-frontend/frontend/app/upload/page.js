import dynamic from "next/dynamic";
const PostEditor = dynamic(() => import("../../components/PostEditor"), {
  ssr: false,
});

export default function UploadPage() {
  return (
    <div className="pt-24">
      <h2 className="text-2xl font-bold mb-4">Upload Post</h2>
      <PostEditor />
    </div>
  );
}
