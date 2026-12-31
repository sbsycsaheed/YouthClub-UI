
import { useState, useEffect } from "react";
import { listGallery, getApiUrl } from "../api/api";

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        const data = await listGallery();
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching gallery:", err);
        setError("Unable to load gallery images.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <section
      id="gallery"
      className="py-16 px-6 md:px-20 bg-white"
    >
      <h2 className="text-3xl font-bold text-center mb-8 text-red-600">
        Gallery
      </h2>

      {loading && (
        <p className="text-center">Loading gallery...</p>
      )}

      {error && (
        <p className="text-center text-red-500">{error}</p>
      )}

      {!loading && !error && items.length === 0 && (
        <p className="text-center text-gray-500">
          No gallery images available.
        </p>
      )}

      <div className="grid md:grid-cols-3 gap-6">
        {items.map((item) => (
          <img
            key={item.id}
            src={getApiUrl(item.url)}
            alt={item.title || "Youth Club Event"}
            onError={(e) => {
              console.error("Image failed to load:", e.currentTarget.src);
            }}
            className="rounded-xl shadow-md hover:scale-105 transition-transform w-full h-56 object-cover"
          />
        ))}
      </div>
    </section>
  );
}
