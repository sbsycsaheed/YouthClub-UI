import { useEffect, useState } from "react";
import { getBlogs, listGallery } from "../../api/api";
import { logout } from "../../auth";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [totals, setTotals] = useState({ blogs:0, gallery:0 });
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      const blogs = await getBlogs();
      const gallery = await listGallery();
      setTotals({ blogs: blogs.length, gallery: gallery.length });
    })();
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl">Admin Dashboard</h1>
        <div>
          <button onClick={() => { logout(); nav("/admin/login"); }} className="px-3 py-1 bg-gray-200 rounded">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 border rounded">
          <h3 className="text-lg">Total Blogs</h3>
          <p className="text-3xl">{totals.blogs}</p>
        </div>
        <div className="p-4 border rounded">
          <h3 className="text-lg">Gallery Items</h3>
          <p className="text-3xl">{totals.gallery}</p>
        </div>
      </div>
    </div>
  );
}
