import { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import logo from "../../assets/logo/wealthland-logo.png";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Our Estates", path: "/estates" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      {/* ================= Desktop Navbar ================= */}

      <header className="fixed top-0 left-0 w-full z-50">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mt-4 rounded-2xl bg-white/85 backdrop-blur-lg shadow-xl border border-white/30">

            <div className="flex items-center justify-between h-20">

              <Link to="/">
                <img
                  src={logo}
                  alt="Wealthland Estate Series"
                  className="h-14 md:h-16"
                />
              </Link>

              <nav className="hidden lg:flex items-center gap-10 font-medium text-green-900">
                {links.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="hover:text-green-600 transition duration-300"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              <Link
                to="/subscribe"
                className="hidden lg:flex items-center justify-center bg-green-700 hover:bg-green-800 text-white px-7 py-3 rounded-full font-semibold transition duration-300"
              >
                Subscribe
              </Link>

              <button
                onClick={() => setOpen(true)}
                className="lg:hidden text-green-900"
              >
                <HiMenuAlt3 size={32} />
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* ================= Mobile Menu ================= */}

      <div
        className={`fixed top-0 right-0 h-screen w-72 bg-white shadow-2xl z-[100] transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b">

          <Link to="/" onClick={() => setOpen(false)}>
            <img
              src={logo}
              alt="Wealthland Estate Series"
              className="h-12"
            />
          </Link>

          <button onClick={() => setOpen(false)}>
            <HiX size={32} />
          </button>

        </div>

        <div className="flex flex-col p-8 gap-7 text-lg font-medium text-green-900">

          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setOpen(false)}
              className="hover:text-green-700 transition"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/subscribe"
            onClick={() => setOpen(false)}
            className="mt-4 bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl text-center font-semibold transition"
          >
            Subscribe
          </Link>

        </div>
      </div>

      {/* ================= Overlay ================= */}

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-50"
        />
      )}
    </>
  );
}

export default Navbar;