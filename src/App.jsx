import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Blog from "./components/Blog";
import BlogDetail from "./components/BlogDetail";
import EventDetail from "./components/EventDetail";
import Donate from "./components/Donate";
import Contact from "./components/Contact";
import Events from "./components/Events";
import AdminLogin from "./pages/admin/Login";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminBlogs from "./pages/admin/Blogs";
import BlogForm from "./pages/admin/BlogForm";
import AdminGallery from "./pages/admin/Gallery";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminEvents from "./pages/admin/Events";
import AdminContact from "./pages/admin/Contact";
import AdminSlides from "./pages/admin/Slides";
import BlogEdit from "./pages/admin/BlogEdit";  

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow pt-8">
        <Routes>

          {/* ✅ PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/event/:id" element={<EventDetail />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/events" element={<Events />} />
          {/* ✅ ADMIN ROUTES */}
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/blogs" 
            element={
              <ProtectedRoute>
                <AdminBlogs />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/blogs/add" 
            element={
              <ProtectedRoute>
                <BlogForm />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/blogs/edit/:id" 
            element={
              <ProtectedRoute>
                <BlogEdit />
              </ProtectedRoute>
            } 
          />

          <Route 
            path="/admin/gallery" 
            element={
              <ProtectedRoute>
                <AdminGallery />
              </ProtectedRoute>
            } 
          />
          <Route
            path="/admin/events"
            element={
              <ProtectedRoute>
                <AdminEvents />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/contact"
            element={
              <ProtectedRoute>
                <AdminContact />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/slides"
            element={
              <ProtectedRoute>
                <AdminSlides />
              </ProtectedRoute>
            }
          />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}
