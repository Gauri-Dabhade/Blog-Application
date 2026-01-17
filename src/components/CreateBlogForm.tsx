import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "../api/blogs";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

export default function CreateBlogForm() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      // Refresh blog list after creating a blog
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    mutation.mutate({
      title: (form.elements.namedItem("title") as HTMLInputElement).value,
      category: (form.elements.namedItem("category") as HTMLInputElement).value.split(","),
      description: (form.elements.namedItem("description") as HTMLTextAreaElement).value,
      content: (form.elements.namedItem("content") as HTMLTextAreaElement).value,
      coverImage: (form.elements.namedItem("coverImage") as HTMLInputElement).value,
      date: new Date().toISOString(),
    });

    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-lg font-semibold">Create New Blog</h3>

      <Input name="title" placeholder="Title" required />
      <Input
        name="category"
        placeholder="Categories (comma separated)"
        required
      />
      <Input
        name="coverImage"
        placeholder="Cover Image URL"
        required
      />
      <Textarea
        name="description"
        placeholder="Short description"
        required
      />
      <Textarea
        name="content"
        placeholder="Full blog content"
        required
      />

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Creating..." : "Create Blog"}
      </Button>

      {mutation.isError && (
        <p className="text-sm text-red-500">Failed to create blog</p>
      )}
    </form>
  );
}
