import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config";

export default function EventDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/events/${id}`);
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        console.error("Error fetching event:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchEvent();
  }, [id]);

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (!event) return <div className="p-6 text-center">Event not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 pt-20">
      {/* Back Button */}
      <button
        onClick={() => nav(-1)}
        className="mb-8 text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
      >
        ← Back to Events
      </button>

      {/* Event Image */}
      {event.imageUrl && (
        <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
          <img
            src={`${API_BASE_URL}/${event.imageUrl}`}
            alt={event.title}
            className="w-full h-96 object-cover"
          />
        </div>
      )}

      {/* Event Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-4">{event.title}</h1>

      {/* Event Date */}
      <p className="text-sm text-gray-500 mb-8 pb-6 border-b border-gray-200">
        Created on {new Date(event.createdAt).toLocaleString()}
      </p>

      {/* Event Content */}
      <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap">
        {event.content}
      </div>
    </div>
  );
}
