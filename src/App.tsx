import { useState } from "react";
import BlogList from "./components/BlogList";
import BlogDetails from "./components/BlogDetails";
import CreateBlogForm from "./components/CreateBlogForm";

export default function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-6">
        {/* Left Panel */}
        <div className="col-span-1 space-y-6">
          <CreateBlogForm />
          <BlogList onSelect={setSelectedBlogId} />
        </div>

        {/* Right Panel */}
        <div className="col-span-2 bg-white p-6 rounded-lg shadow">
          <BlogDetails blogId={selectedBlogId} />
        </div>
      </div>
    </div>
  );
}
