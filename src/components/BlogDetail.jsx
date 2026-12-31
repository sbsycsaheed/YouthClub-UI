import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBlogById } from "../api/api";
import { API_BASE_URL } from "../config";

export default function BlogDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlog() {
      try {
        const data = await getBlogById(id);
        setBlog(data);
      } catch (err) {
        console.error("Error fetching blog:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchBlog();
  }, [id]);

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (!blog) return <div className="p-6 text-center">Blog not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 pt-20">
      {/* Back Button */}
      <button
        onClick={() => nav(-1)}
        className="mb-8 text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
      >
        ← Back to Blogs
      </button>

      {/* Blog Image */}
      {blog.imageUrl && (
        <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
          <img
            src={`${API_BASE_URL}/${blog.imageUrl}`}
            alt={blog.title}
            className="w-full h-96 object-cover"
          />
        </div>
      )}

      {/* Blog Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{blog.title}</h1>

      {/* Posted Date */}
      <p className="text-sm text-gray-500 mb-8 pb-6 border-b border-gray-200">
        Posted on {new Date(blog.createdAt).toLocaleString()}
      </p>

      {/* Blog Content */}
      <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
        {blog.content}
      </div>
    </div>
  );
}
