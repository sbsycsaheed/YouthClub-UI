import { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config";

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  // Fetch all events
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/events`);
      const data = await res.json();
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
      setMessage("Error loading events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Handle form submission (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      setMessage("Please fill in all fields");
      return;
    }

    if (!editing && !image) {
      setMessage("Please select an image for new events");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("Title", title);
      formData.append("Content", content);
      if (image) {
        formData.append("Image", image);
      }

      let res;
      if (editing) {
        res = await fetch(`${API_BASE_URL}/api/events/update/${editing.id}`, {
          method: "PUT",
          body: formData,
        });
        setMessage("Event updated successfully!");
      } else {
        res = await fetch(`${API_BASE_URL}/api/events/Create`, {
          method: "POST",
          body: formData,
        });
        setMessage("Event created successfully!");
      }

      if (res.ok) {
        resetForm();
        fetchEvents();
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error saving event");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error saving event");
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/events/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMessage("Event deleted successfully!");
        fetchEvents();
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage("Error deleting event");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error deleting event");
    }
  };

  // Reset form
  const resetForm = () => {
    setTitle("");
    setContent("");
    setImage(null);
    setPreview("");
    setEditing(null);
    setShowForm(false);
  };

  // Edit event
  const handleEdit = (event) => {
    setEditing(event);
    setTitle(event.title);
    setContent(event.content);
    setPreview(event.imageUrl ? `${API_BASE_URL}/${event.imageUrl}` : "");
    setImage(null);
    setShowForm(true);
  };

  return (
    <div className="p-6 md:p-10 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-red-600">Events Management</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
          >
            + Add New Event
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
            {editing ? "Edit Event" : "Add New Event"}
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Image Upload */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Event Image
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

            {/* Title */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Event Title
              </label>
              <input
                type="text"
                className="w-full border rounded-lg p-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter event title"
              />
            </div>

            {/* Content */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Event Content
              </label>
              <textarea
                className="w-full border rounded-lg p-2"
                rows="5"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write event details..."
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
              >
                {editing ? "Update Event" : "Create Event"}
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

      {/* Events List */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <h3 className="text-2xl font-bold p-6 border-b">Events List</h3>

        {loading ? (
          <p className="p-6 text-center">Loading...</p>
        ) : events.length === 0 ? (
          <p className="p-6 text-center text-gray-500">No events found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="p-4 text-left">Image</th>
                  <th className="p-4 text-left">Title</th>
                  <th className="p-4 text-left">Content</th>
                  <th className="p-4 text-left">Created Date</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">
                      {event.imageUrl && (
                        <img
                          src={`${API_BASE_URL}/${event.imageUrl}`}
                          alt={event.title}
                          className="w-16 h-16 object-cover rounded"
                        />
                      )}
                    </td>
                    <td className="p-4">
                      <p className="font-semibold">{event.title}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-gray-600 max-w-xs truncate">
                        {event.content}
                      </p>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-500">
                        {new Date(event.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(event)}
                          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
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
    </div>
  );
}
