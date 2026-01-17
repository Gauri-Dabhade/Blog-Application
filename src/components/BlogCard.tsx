import { Blog } from "../types/blog";
import { Card, CardContent } from "./ui/card";

type Props = {
  blog: Blog;
  onSelect: (id: number) => void;
};

export default function BlogCard({ blog, onSelect }: Props) {
  return (
    <Card
  className="cursor-pointer hover:shadow-lg transition-all duration-200 border border-gray-200"
  onClick={() => onSelect(blog.id)}
>
  <CardContent className="p-4 space-y-2">
    <div className="flex flex-wrap gap-2">
      {blog.category.map((cat) => (
        <span
          key={cat}
          className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700"
        >
          {cat}
        </span>
      ))}
    </div>

    <h3 className="text-lg font-semibold">{blog.title}</h3>

    <p className="text-sm text-gray-600 line-clamp-2">
      {blog.description}
    </p>
  </CardContent>
</Card>

  );
}
