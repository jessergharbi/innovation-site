export default function Services() {
  const services = [
    { title: "Web Development", desc: "Modern websites & platforms" },
    { title: "Mobile Apps", desc: "Cross-platform applications" },
    { title: "UI / UX Design", desc: "Clean & professional designs" },
    { title: "Innovation Projects", desc: "Arduino, AI & IoT solutions" },
  ];

  return (
    <section id="services" className="py-32 bg-black">
      <h2 className="text-4xl font-bold text-center mb-16">
        Our <span className="text-cyan-400">Services</span>
      </h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-7xl mx-auto px-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 p-8 rounded-2xl hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold mb-4 text-cyan-400">{s.title}</h3>
            <p className="text-gray-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
