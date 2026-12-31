import { useEffect, useState } from "react";
import { getBlogs } from "../api/api";
import { API_BASE_URL } from "../config";

export default function Blog() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    getBlogs().then(data => {
      console.log("API DATA:", data);
      setBlogs(data);
    });
  }, []);

  return (
    <div className="p-4 pt-16">
      <h1 className="text-3xl font-bold mb-8">Blogs</h1>

      {blogs.length === 0 && <p>No blogs found.</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {blogs.map(b => (
    <div
      key={b.id}
      className="rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-white border flex flex-col h-full"
    >
      {/* Blog Image */}
      <div className="h-56 w-full overflow-hidden">
        <img
          src={`${API_BASE_URL}/${b.imageUrl}`}
          alt={b.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Title and Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors mb-3 line-clamp-2">
          {b.title}
        </h2>

        <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">
          {b.content}
        </p>

        <a
          href={`/blog/${b.id}`}
          className="text-blue-600 font-medium hover:text-blue-800 transition"
        >
          Read More →
        </a>
      </div>
    </div>
  ))}
</div>

    </div>
  );
}
