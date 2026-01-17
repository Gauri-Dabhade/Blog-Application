import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "../api/blogs";
import BlogCard from "./BlogCard";

type Props = {
  onSelect: (id: number) => void;
};

export default function BlogList({ onSelect }: Props) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) {
    return <p className="text-sm text-gray-500">Loading blogs...</p>;
  }

  if (isError) {
    return <p className="text-sm text-red-500">Failed to load blogs</p>;
  }

  return (
    <div className="space-y-4">
      {data?.map((blog) => (
        <BlogCard key={blog.id} blog={blog} onSelect={onSelect} />
      ))}
    </div>
  );
}
