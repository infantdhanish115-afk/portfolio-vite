function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Contact Me</h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="border p-2 rounded"
        />

        <textarea
          placeholder="Your Message"
          className="border p-2 rounded h-32"
        />

        <button
          type="submit"
          className="bg-gray-800 text-white py-2 rounded hover:bg-gray-700"
        >
          Send Message
        </button>
      </form>

      {/* Social Links */}
      <div className="mt-6">
        <p className="font-semibold mb-2">Social Links:</p>

        <div className="flex gap-6">
          <a
            href="https://github.com/infantdhanish115-afk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/infant-dhanish-d2002/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
