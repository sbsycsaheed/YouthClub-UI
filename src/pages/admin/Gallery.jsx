import { useState, useEffect, useRef } from "react";
import { uploadGallery, listGallery, updateGallery, deleteGallery } from "../../api/api";

export default function AdminGallery() {
  const [file, setFile] = useState(null);
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editFile, setEditFile] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const inputRef = useRef(null);
  const editInputRef = useRef(null);

  useEffect(() => { load(); }, []);

  function showNotification(message, type = "success") {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }

  async function load() {
    const g = await listGallery();
    setItems(g);
  }

  async function submit(e) {
    e.preventDefault();
    if (!file) return showNotification("Choose a file", "error");

    setLoading(true);
    await uploadGallery(file);
    setFile(null);
    if (inputRef.current) inputRef.current.value = "";
    setLoading(false);
    showNotification("Image uploaded successfully!");
    load();
  }

  function openEditModal(item) {
    setEditingId(item.id);
    setEditTitle(item.fileName || "");
    setEditFile(null);
    setShowModal(true);
    if (editInputRef.current) editInputRef.current.value = "";
  }

  async function handleEdit(e) {
    e.preventDefault();
    if (!editTitle.trim() && !editFile) {
      return showNotification("Enter a title or select a new image", "error");
    }

    setLoading(true);
    try {
      await updateGallery(editingId, editFile, editTitle);
      showNotification("Gallery item updated successfully!");
      setShowModal(false);
      setEditingId(null);
      setEditTitle("");
      setEditFile(null);
      load();
    } catch (error) {
      showNotification("Error updating gallery item", "error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this image?")) return;

    setLoading(true);
    try {
      await deleteGallery(id);
      showNotification("Gallery item deleted successfully!");
      load();
    } catch (error) {
      showNotification("Error deleting gallery item", "error");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6">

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

      {/* Upload Section */}
      <div className="bg-white shadow p-3 rounded mb-6 max-w-md">
        <h2 className="text-lg font-medium mb-2">Upload Image</h2>

        <form onSubmit={submit} className="flex items-center gap-2">
          <input
            type="file"
            ref={inputRef}
            onChange={(e) => setFile(e.target.files[0])}
            className="text-sm border p-1 rounded w-44"
            disabled={loading}
          />

          <button
            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </form>
      </div>


      {/* Gallery Section */}
      <h3 className="text-xl font-semibold mb-2">Gallery Images</h3>
      <div className="grid grid-cols-3 gap-4">
        {items.map((i) => (
          <div key={i.id} className="relative group">
            <img
              src={`${import.meta.env.VITE_API_URL || "https://localhost:7052"}${i.url}`}
              alt={i.fileName}
              className="w-full h-40 object-cover rounded"
            />
            {/* Action Buttons Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => openEditModal(i)}
                className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
                disabled={loading}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(i.id)}
                className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                disabled={loading}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg max-w-md w-full">
            <h2 className="text-lg font-medium mb-4">Edit Gallery Item</h2>

            <form onSubmit={handleEdit} className="space-y-4">
              {/* Title Input */}
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border p-2 rounded text-sm"
                  placeholder="Enter image title"
                  disabled={loading}
                />
              </div>

              {/* File Input */}
              <div>
                <label className="block text-sm font-medium mb-1">Replace Image (Optional)</label>
                <input
                  type="file"
                  ref={editInputRef}
                  onChange={(e) => setEditFile(e.target.files[0])}
                  className="w-full text-sm border p-1 rounded"
                  disabled={loading}
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditingId(null);
                    setEditTitle("");
                    setEditFile(null);
                  }}
                  className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
