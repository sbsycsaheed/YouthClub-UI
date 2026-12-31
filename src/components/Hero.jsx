import { useState, useEffect } from "react";
import { API_BASE_URL } from "../config";

export default function Hero() {
  const [slides, setSlides] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch slides from API
  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/slide`);
        const data = await res.json();
        setSlides(data);
      } catch (error) {
        console.error("Error fetching slides:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSlides();
  }, []);

  // Auto-rotate slides
  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(
      () => setCurrent((c) => (c + 1) % slides.length),
      5000
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  // Helper: build full image URL
  const buildUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const base = API_BASE_URL.replace(/\/+$/g, "");
    const p = path.replace(/^\/+/, "");
    return `${base}/${p}`;
  };

  // Helper: get image path from slide object
  const getImagePath = (slide) => {
    if (!slide) return null;
    return (
      slide.url ||
      slide.imageUrl ||
      slide.ImageUrl ||
      slide.imagePath ||
      slide.ImagePath ||
      slide.image ||
      slide.Image ||
      null
    );
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  // Show loading state or fallback if no slides
  if (loading) {
    return (
      <section className="relative h-[80vh] w-full overflow-hidden mt-16 bg-gray-300">
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-gray-600 text-lg">Loading slides...</p>
        </div>
      </section>
    );
  }

  if (slides.length === 0) {
    return (
      <section className="relative h-[80vh] w-full overflow-hidden mt-16 bg-gray-300">
        <div className="absolute inset-0 flex items-center justify-center text-center text-gray-600">
          <p className="text-lg">No slides available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-[80vh] w-full overflow-hidden mt-16">
      {slides.map((slide, i) => (
        <div
          key={slide.id || i}
          className={`absolute inset-0 flex items-center justify-center text-center text-white transition-opacity duration-1000 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Dynamic Background Image from API */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${buildUrl(getImagePath(slide))})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "brightness(85%)",
              zIndex: -2,
            }}
          />

          {/* Soft Gradient Overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40 z-[-1]" />

          {/* Text - Display slide file name as title */}
          <div className="relative z-10 px-6">
            <h2 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              {slide.fileName || "Saheed Bhagat Singh Youth Club"}
            </h2>
            <p className="text-lg drop-shadow-md">Unity • Culture • Progress</p>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/50 hover:bg-white/75 text-black p-2 rounded-full transition"
        aria-label="Previous slide"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/50 hover:bg-white/75 text-black p-2 rounded-full transition"
        aria-label="Next slide"
      >
        ❯
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === current ? "bg-white" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      {/* <div className="absolute top-4 right-4 z-10 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
        {current + 1} / {slides.length}
      </div> */}
    </section>
  );
}
