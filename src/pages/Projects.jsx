function Projects() {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Projects</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="border p-4 rounded shadow">
          <h2 className="text-xl font-semibold">Personal Portfolio</h2>
          <p className="text-gray-600 mt-2">
            A responsive personal portfolio website built using
            React and Tailwind CSS.
          </p>
        </div>

        <div className="border p-4 rounded shadow">
          <h2 className="text-xl font-semibold">E-Commerce Website</h2>
          <p className="text-gray-600 mt-2">
            A MERN stack e-commerce application with product listing,
            cart functionality, and user authentication.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Projects;
