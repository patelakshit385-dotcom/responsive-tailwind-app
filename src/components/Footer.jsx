import { memo } from "react";
import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center">

          {/* Logo & Text */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-blue-400">
              TailwindUI
            </h2>

            <p className="text-gray-400 mt-2">
              Building responsive React applications with Tailwind CSS.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-6 md:mt-0 text-2xl">
            <a href="#" className="hover:text-blue-400">
              <FaFacebook />
            </a>

            <a href="#" className="hover:text-pink-400">
              <FaInstagram />
            </a>

            <a href="#" className="hover:text-gray-300">
              <FaGithub />
            </a>

            <a href="#" className="hover:text-blue-500">
              <FaLinkedin />
            </a>
          </div>

        </div>

        <hr className="my-6 border-gray-700" />

        <p className="text-center text-gray-500">
          © 2026 Responsive Tailwind React Project. Built with ❤️ using React & Tailwind CSS.
        </p>

      </div>
    </footer>
  );
}

export default memo(Footer);