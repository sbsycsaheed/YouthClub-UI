import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddBlog() {
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [notification, setNotification] = useState(null);

  function showNotification(message, type = "success") {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }

  const handleImageChange = (e) => {
    debugger;
    const file = e.target.files[0];
    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("Title", title);
  formData.append("Content", description);
  formData.append("Image", selectedImage); // field name must match backend

  const res = await fetch("https://localhost:7052/api/Blog/Create", {
    method: "POST",
    body: formData,
  });

  if (res.ok) {
    showNotification("Blog created successfully!");
    setTimeout(() => nav("/admin/blogs"), 1500);
  } else {
    const err = await res.text();
    console.log(err);
    showNotification("Error: " + err, "error");
  }
};


  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow rounded">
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

      <h2 className="text-2xl font-semibold mb-6 text-center">Add New Blog</h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Blog Title</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter blog title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            className="w-full border px-3 py-2 rounded"
            rows="5"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter blog description"
          ></textarea>
        </div>

        {/* Image Upload */}
        <div>
          <label className="block mb-1 font-medium">Blog Image</label>

          <label
            htmlFor="imageUpload"
            className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 inline-block"
          >
            Upload Image
          </label>

          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />

          {/* Selected File Name */}
          {selectedImage && (
            <p className="mt-2 text-sm text-gray-600">
              Selected: {selectedImage.name}
            </p>
          )}

          {/* Image Preview */}
          {preview && (
            <img
              src={preview}
              alt="Blog Preview"
              className="mt-3 h-40 rounded border object-cover"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Add Blog
        </button>
      </form>
    </div>
  );
}
