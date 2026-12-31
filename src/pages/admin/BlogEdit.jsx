import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBlogById, updateBlog } from "../../api/api";
import { API_BASE_URL } from "../../config";

export default function EditBlog() {
  const { id } = useParams();
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    load();
  }, []);

  function showNotification(message, type = "success") {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const data = await getBlogById(id);

    setTitle(data.title);
    setDescription(data.content);
    setPreview(`${API_BASE_URL}/${data.imageUrl}`);
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setSelectedImage(file);
    // Create preview URL for newly selected file
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const form = new FormData();
      form.append("Title", title);
      form.append("Content", description);

      if (selectedImage) {
        form.append("Image", selectedImage);
      }

      const res = await updateBlog(id, form);
      
      // Refresh preview after update to show new image path
      if (res.data && res.data.imageUrl) {
        setPreview(`${API_BASE_URL}/${res.data.imageUrl}`);
      }

      showNotification("Blog updated successfully!");
      setTimeout(() => nav("/admin/blogs"), 1500);
    } catch (err) {
      console.error("Update error:", err);
      showNotification("Update failed: " + (err.message || err), "error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      {/* Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 px-4 py-3 rounded shadow-lg text-white z-50 animate-pulse ${
            notification.type === "success" ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {notification.message}
        </div>
      )}

      <h1 className="text-xl font-bold mb-4">Edit Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="block mb-1 font-medium">Blog Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="Enter blog title"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-2 rounded"
            rows="5"
            placeholder="Enter blog description"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Blog Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border p-2 rounded"
          />
        </div>

        {preview && (
          <img src={preview} alt="preview" className="h-40 mt-2 rounded" />
        )}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update
        </button>

      </form>
    </div>
  );
}
