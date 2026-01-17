export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-black">
      <h2 className="text-4xl font-bold text-center mb-16">
        Contact <span className="text-cyan-400">Us</span>
      </h2>

      <form className="max-w-xl mx-auto bg-gray-900 p-8 rounded-2xl border border-gray-800">
        <input
          className="w-full mb-4 p-3 rounded bg-black border border-gray-700 text-white"
          placeholder="Your Name"
        />
        <input
          className="w-full mb-4 p-3 rounded bg-black border border-gray-700 text-white"
          placeholder="Email"
        />
        <textarea
          className="w-full mb-6 p-3 rounded bg-black border border-gray-700 text-white"
          placeholder="Message"
        ></textarea>

        <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-semibold text-black hover:scale-105 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
