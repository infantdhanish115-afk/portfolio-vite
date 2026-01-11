import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-5">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Hello, I'm Dhanish 👋
      </h1>

      <p className="text-lg text-gray-600 mb-6">
        Full Stack Developer | React | Tailwind CSS
      </p>

      <div className="flex gap-4">
        <Link
          to="/about"
          className="bg-gray-800 text-white px-5 py-2 rounded hover:bg-gray-700"
        >
          About
        </Link>
        <Link
          to="/projects"
          className="bg-gray-800 text-white px-5 py-2 rounded hover:bg-gray-700"
        >
          Projects
        </Link>
        <Link
          to="/contact"
          className="bg-gray-800 text-white px-5 py-2 rounded hover:bg-gray-700"
        >
          Contact
        </Link>
      </div>
    </div>
  );
}

export default Home;
