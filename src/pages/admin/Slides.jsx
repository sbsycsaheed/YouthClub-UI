import { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config";

export default function AdminSlides() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  // Form state
  const [fileName, setFileName] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Fetch all slides
  const fetchSlides = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/slide`);
      const data = await res.json();
      setSlides(data);
    } catch (error) {
      console.error("Error fetching slides:", error);
      setMessage("Error loading slides");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSlides();
  }, []);

  // Debug: log raw slides response to help identify property names
  useEffect(() => {
    if (slides.length > 0) {
      console.debug("Slides fetched:", slides);
      console.debug("First slide keys:", Object.keys(slides[0]));
      console.debug("First slide:", JSON.stringify(slides[0], null, 2));
    }
  }, [slides]);

  // Handle form submission (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fileName) {
      setMessage("Please enter a file name");
      return;
    }

    if (!editing && !image) {
      setMessage("Please select an image for new slides");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("FileName", fileName);
      if (image) {
        formData.append("Image", image);
      }

      let res;
      if (editing) {
        res = await fetch(`${API_BASE_URL}/api/slide/update/${editing.id}`, {
          method: "PUT",
          body: formData,
        });
        setMessage("Slide updated successfully!");
      } else {
        res = await fetch(`${API_BASE_URL}/api/slide/Create`, {
          method: "POST",
          body: formData,
        });
        setMessage("Slide created successfully!");
      }

      if (res.ok) {
        resetForm();
        fetchSlides();
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error saving slide");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error saving slide");
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slide?")) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/slide/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMessage("Slide deleted successfully!");
        fetchSlides();
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error deleting slide");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error deleting slide");
    }
  };

  // Reset form
  const resetForm = () => {
    setFileName("");
    setImage(null);
    setPreview("");
    setEditing(null);
    setShowForm(false);
  };

  // Edit slide
  const handleEdit = (slide) => {
    setEditing(slide);
    setFileName(slide.fileName);
    setPreview(buildUrl(getImagePath(slide)) || "");
    setImage(null);
    setShowForm(true);
  };

  // Accept multiple possible property names from API - prioritize 'url' (from API response)
  const getImagePath = (slide) => {
    if (!slide) return null;
    const imagePath =
      slide.url ||
      slide.imageUrl ||
      slide.ImageUrl ||
      slide.imagePath ||
      slide.ImagePath ||
      slide.image ||
      slide.Image ||
      null;
    
    if (imagePath) {
      console.log("✅ Found image path:", imagePath);
    } else {
      console.warn("❌ No image path found. Slide keys:", Object.keys(slide));
      console.warn("Full slide object:", slide);
    }
    
    return imagePath;
  };

  // Ensure correct url join and handle if imageUrl already absolute
  const buildUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const base = API_BASE_URL.replace(/\/+$/g, "");
    const p = path.replace(/^\/+/, "");
    return `${base}/${p}`;
  };

  return (
    <div className="p-6 md:p-10 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-red-600">Slides Management</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            + Add New Slide
          </button>
        )}
      </div>

      {/* Message Alert */}
      {message && (
        <div
          className={`p-4 mb-4 rounded-lg text-white ${
            message.includes("Error") ? "bg-red-500" : "bg-green-500"
          }`}
        >
          {message}
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-md mb-6 max-w-2xl">
          <h3 className="text-2xl font-bold mb-4">
            {editing ? "Edit Slide" : "Add New Slide"}
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Image Upload */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Slide Image
              </label>
              <input
                type="file"
                accept="image/*"
                className="w-full mb-2 border rounded-lg p-2"
                onChange={(e) => {
                  setImage(e.target.files[0]);
                  setPreview(URL.createObjectURL(e.target.files[0]));
                }}
              />
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
            </div>

            {/* File Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                File Name
              </label>
              <input
                type="text"
                className="w-full border rounded-lg p-2"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="Enter slide file name (e.g., 'Hero Banner 1')"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
              >
                {editing ? "Update Slide" : "Create Slide"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Slides List */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <h3 className="text-2xl font-bold p-6 border-b">Slides List</h3>

        {loading ? (
          <p className="p-6 text-center">Loading...</p>
        ) : slides.length === 0 ? (
          <p className="p-6 text-center text-gray-500">No slides found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-4 text-left">Image</th>
                  <th className="p-4 text-left">File Name</th>
                  <th className="p-4 text-left">Created Date</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {slides.map((slide) => (
                  <tr key={slide.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      {getImagePath(slide) && (
                        <img
                          src={buildUrl(getImagePath(slide))}
                          alt={slide.fileName}
                          title={buildUrl(getImagePath(slide))}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = "/img/ClubLogo_trans.png";
                          }}
                          className="w-20 h-16 object-cover rounded"
                        />
                      )}
                      {/* debug: show resolved url (remove later) */}
                      {/* {getImagePath(slide) && (
                        <div className="text-xs text-gray-400 mt-1 break-all">{buildUrl(getImagePath(slide))}</div>
                      )} */}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold">{slide.fileName}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-500">
                        {new Date(slide.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(slide)}
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(slide.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Debug Panel - Remove in Production */}
      {/* {slides.length > 0 && (
        <div className="mt-6 p-6 bg-red-100 border-2 border-red-500 rounded-lg">
          <h4 className="font-bold mb-2 text-red-800">🔴 DEBUG: API Response (Find image property)</h4>
          <div className="bg-white p-4 rounded font-mono text-xs overflow-x-auto max-h-96 overflow-y-auto">
            <pre>{JSON.stringify(slides[0], null, 2)}</pre>
          </div>
          <p className="text-red-800 mt-2 text-sm">
            <strong>Action:</strong> Check the object above. Find the property that contains the image path (like "imageUrl", "ImageUrl", "imagePath", etc.) and tell me the exact property name and value.
          </p>
        </div>
      )} */}
    </div>
  );
}
