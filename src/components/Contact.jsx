import { useState } from "react";
import { API_BASE_URL } from "../config";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Mobile validation
    const mobileRegex = /^[0-9]{10}$/;
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!mobileRegex.test(formData.mobile.replace(/[\s-]/g, ""))) {
      newErrors.mobile = "Please enter a valid 10-digit mobile number";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Allow only numbers for mobile field
    if (name === "mobile") {
      const numbersOnly = value.replace(/[^0-9]/g, "");
      setFormData(prev => ({
        ...prev,
        [name]: numbersOnly
      }));
      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: ""
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      // Clear error for this field when user starts typing
      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: ""
        }));
      }
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const formDataToSend = new FormData();
      formDataToSend.append("Name", formData.name);
      formDataToSend.append("Email", formData.email);
      formDataToSend.append("Mobile", formData.mobile);
      formDataToSend.append("Message", formData.message);

      const res = await fetch(`${API_BASE_URL}/api/contactus/Create`, {
        method: "POST",
        body: formDataToSend
      });

      if (res.ok) {
        const result = await res.json();
        setMessage(result.message || "Message sent successfully!");
        setFormData({ name: "", email: "", mobile: "", message: "" });
        setErrors({});
        
        // Clear success message after 5 seconds
        setTimeout(() => setMessage(""), 5000);
      } else {
        setMessage("Error sending message. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage("Error sending message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-12 px-4 sm:px-6 md:px-20 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-8 text-red-600">Contact Us</h2>

      {/* Success/Error Message */}
      {message && (
        <div
          className={`max-w-2xl mx-auto mb-4 p-4 rounded-lg text-white text-center text-sm sm:text-base ${
            message.includes("successfully") ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-lg space-y-5"
      >
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 text-sm ${
              errors.name
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-red-500"
            }`}
          />
          {errors.name && (
            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 text-sm ${
              errors.email
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-red-500"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Mobile Number Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number
          </label>
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            maxLength="10"
            placeholder="Enter your 10-digit mobile number"
            className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 text-sm ${
              errors.mobile
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-red-500"
            }`}
          />
          {errors.mobile && (
            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.mobile}</p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            placeholder="Write your message here (minimum 10 characters)"
            className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 resize-none text-sm ${
              errors.message
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-red-500"
            }`}
          />
          {errors.message && (
            <p className="text-red-500 text-xs sm:text-sm mt-1">{errors.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white px-6 py-2 rounded-lg font-medium transition text-sm sm:text-base ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-red-600 hover:bg-red-700 active:scale-95"
          }`}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {/* Contact Info */}
      <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
        <div className="bg-white p-6 rounded-lg shadow text-center break-words">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Email</h3>
          <p className="text-gray-600 text-sm break-all">sbsyc.saheed@saheedbhagatsinghyouthclub.com</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Phone</h3>
          <p className="text-gray-600 text-sm">+91-7978752262</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow text-center">
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Location</h3>
          <p className="text-gray-600 text-sm">Budhanga, Brahmagiri, Puri</p>
        </div>
      </div>
    </section>
  );
}
