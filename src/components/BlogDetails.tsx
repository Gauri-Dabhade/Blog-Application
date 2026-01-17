import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogs";

type Props = {
  blogId: number | null;
};

export default function BlogDetails({ blogId }: Props) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog", blogId],
    queryFn: () => getBlogById(blogId as number),
    enabled: !!blogId, // important
  });

  if (!blogId) {
    return (
      <div className="text-gray-400 text-center mt-10">
        Select a blog to view details
      </div>
    );
  }

  if (isLoading) {
    return <p className="text-gray-500">Loading blog...</p>;
  }

  if (isError || !data) {
    return <p className="text-red-500">Failed to load blog</p>;
  }

  return (
    <div className="space-y-6">
  <img
    src={data.coverImage}
    alt={data.title}
    className="w-full h-72 object-cover rounded-xl shadow"
  />

  <div className="space-y-2">
    <h1 className="text-3xl font-bold">{data.title}</h1>

    <div className="flex gap-2 flex-wrap">
      {data.category.map((cat) => (
        <span
          key={cat}
          className="text-xs px-3 py-1 rounded-full bg-indigo-100 text-indigo-700"
        >
          {cat}
        </span>
      ))}
    </div>

    <p className="text-sm text-gray-500">
      {new Date(data.date).toDateString()}
    </p>
  </div>

  <p className="text-gray-700 text-lg">{data.description}</p>

  <div className="prose max-w-none text-gray-800 whitespace-pre-line">
    {data.content}
  </div>
</div>

  );
}
