function About() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">About Me</h1>

      <p className="text-gray-700 mb-6">
        I am a passionate Full Stack Developer with strong knowledge in
        React, JavaScript, and modern web technologies. I enjoy building
        responsive and user-friendly web applications.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Skills</h2>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <li className="bg-gray-200 p-2 rounded">React</li>
        <li className="bg-gray-200 p-2 rounded">JavaScript</li>
        <li className="bg-gray-200 p-2 rounded">HTML & CSS</li>
        <li className="bg-gray-200 p-2 rounded">Tailwind CSS</li>
        <li className="bg-gray-200 p-2 rounded">Node.js (Basics)</li>
        <li className="bg-gray-200 p-2 rounded">Git & GitHub</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Education</h2>
      <p className="text-gray-700 mb-6">
        Full Stack Development Program – Batch 22A
      </p>

      {/* Resume Download */}
      <div className="mt-6">
        <a
          href="/resume.pdf"
          download
          className="inline-block bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700"
        >
          Download Resume
        </a>
      </div>
    </div>
  );
}

export default About;
