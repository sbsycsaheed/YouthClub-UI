import { NavLink, Link, useLocation } from "react-router-dom";
import logo from "/img/ClubLogo_trans.png";

export default function Navbar() {
  const { pathname } = useLocation();

  // Check if current URL is admin route
  const isAdmin = pathname.startsWith("/admin");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white h-16 px-6 flex items-center shadow-md">
      
      {/* Logo + Title */}
      <Link to="/" className="flex items-center">
        <img
          src={logo}
          alt="Club logo"
          className="h-10 w-10 rounded-full object-cover mr-3 border-2 border-white"
        />
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold hover:text-yellow-300">
          Saheed Bhagat Singh Youth Club
        </h1>
      </Link>

      {/* PUBLIC MENU (visible only when NOT admin) */}
      {!isAdmin && (
        <ul className="hidden md:flex gap-6 ml-auto font-medium">
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "hover:text-yellow-300"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "hover:text-yellow-300"
              }
            >
              Gallery
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/events"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "hover:text-yellow-300"
              }
            >
              Events
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "hover:text-yellow-300"
              }
            >
              Blog
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/donate"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "hover:text-yellow-300"
              }
            >
              Donate
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "hover:text-yellow-300"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      )}

      {/* ADMIN MENU (visible ONLY inside /admin routes) */}
      {isAdmin && (
        <ul className="hidden md:flex gap-6 ml-auto font-medium">
          <li>
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : "hover:text-yellow-300"
              }
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/events"
              className={({ isActive }) =>
                isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : "hover:text-yellow-300"
              }
            >
              Events
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/blogs"
              className={({ isActive }) =>
                isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : "hover:text-yellow-300"
              }
            >
              Blogs
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/gallery"
              className={({ isActive }) =>
                isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : "hover:text-yellow-300"
              }
            >
              Gallery
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/contact"
              className={({ isActive }) =>
                isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : "hover:text-yellow-300"
              }
            >
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/slides"
              className={({ isActive }) =>
                isActive ? "text-yellow-300 border-b-2 border-yellow-300 pb-1" : "hover:text-yellow-300"
              }
            >
              Slides
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/admin/login"
              className="hover:text-yellow-300"
            >
              Logout
            </NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
}
