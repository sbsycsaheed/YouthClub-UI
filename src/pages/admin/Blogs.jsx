import { useEffect, useState } from "react";
import { getBlogs, deleteBlog } from "../../api/api";
import { useNavigate } from "react-router-dom";

export default function AdminBlogs() {
  debugger;
  const [blogs, setBlogs] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    refresh();
  }, []);

  async function refresh() {
    const data = await getBlogs();
    setBlogs(data);
  }

  async function remove(id) {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;
    await deleteBlog(id);
    refresh();
  }

  return (
    <div className="p-6">
      {/* HEADER SECTION */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Manage Blogs</h2>

        <button
          onClick={() => nav("/admin/blogs/add")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          + Add New Blog
        </button>
      </div>

      {/* EMPTY STATE */}
      {blogs.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No blogs found.</p>
          <button
            onClick={() => nav("/admin/blogs/add")}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Create First Blog
          </button>
        </div>
      )}

      {/* BLOG LIST */}
      <div className="grid gap-4">
        {blogs.map((b) => (
          <div
            key={b.id}
            className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition flex justify-between items-center"
          >
            {/* CONTENT */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800">{b.title}</h3>
              <p className="text-sm text-gray-500 mt-1">
                Posted on {new Date(b.createdAt).toLocaleString()}
              </p>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-3">
                <button
                  onClick={() => nav(`/admin/blogs/edit/${b.id}`)}
                  className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
                >
                  Edit
                </button>

              <button
                onClick={() => remove(b.id)}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
