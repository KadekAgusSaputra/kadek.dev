"use client";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [about, setAbout] = useState<any>(null);
  const [projects, setProjects] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState<Set<number>>(new Set());

  useEffect(() => {
    Promise.all([
      fetch("/api/about").then((res) => res.json()),
      fetch("/api/projects").then((res) => res.json()),
    ]).then(([aboutData, projectsData]) => {
      setAbout(aboutData);
      setProjects(projectsData);
    });
  }, []);

  const smoothScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const toggleExpand = (id: number) => {
    setExpandedProjects((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="bg-[#F8FAF3] min-h-screen font-inter text-[#1A1A1A]">

      {/* --- NAVBAR --- */}
      <nav className="flex justify-between items-center px-6 py-6 max-w-7xl mx-auto relative">
        <h1 className="text-xl font-bold tracking-tighter">Kadek.dev</h1>

        {/* Hamburger Button (Mobile Only) */}
        <button className="md:hidden text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? "✕" : "☰"}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <button onClick={() => smoothScrollTo("about")} className="hover:text-black transition-colors">About</button>
          <button onClick={() => smoothScrollTo("projects")} className="hover:text-black transition-colors">Projects</button>
          <button onClick={() => smoothScrollTo("contact")} className="hover:text-black transition-colors">Contact</button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-6 flex flex-col gap-4 shadow-lg z-50 md:hidden">
            <button onClick={() => smoothScrollTo("about")} className="font-medium text-left">About</button>
            <button onClick={() => smoothScrollTo("projects")} className="font-medium text-left">Projects</button>
            <button onClick={() => smoothScrollTo("contact")} className="font-medium text-left">Contact</button>
            <a href="https://mail.google.com/mail/?view=cm&to=aldhypahyana99@gmail.com" className="bg-[#8CFF3F] py-3 rounded-xl font-bold text-center hover:brightness-90 active:scale-95 transition-all">Hire Me</a>
          </div>
        )}

        <a href="https://mail.google.com/mail/?view=cm&to=aldhypahyana99@gmail.com" className="hidden md:inline-block bg-[#8CFF3F] px-6 py-2 rounded-full font-bold text-sm shadow-sm hover:brightness-90 hover:scale-105 active:scale-95 transition-all">
          Hire Me
        </a>
      </nav>

      {/* --- HERO SECTION --- */}
      {/* --- HERO SECTION --- */}
<section className="max-w-7xl mx-auto px-8 py-8 md:py-16">
  <div className="flex flex-col md:flex-row items-center justify-between gap-8">

    {/* Sisi Kiri: Teks */}
    <div className="flex-1 space-y-5 text-left order-2 md:order-1">
      <div className="space-y-3">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tighter leading-[1.15] text-[#1A1A1A]">
          Hi, I'm {about?.full_name?.split(' ')[0] || "Kadek"}. <br className="hidden md:block" />
          I build scalable <br className="hidden md:block" />
          web applications.
        </h1>
        <p className="text-gray-600 text-sm md:text-lg max-w-md leading-relaxed font-medium opacity-80">
          Informatics student at INSTIKI Bali, focusing on Full-stack Development and UI/UX Design. Passionate about creating efficient and user-friendly digital solutions.
        </p>
      </div>
      <div className="flex justify-start">
        <button onClick={() => smoothScrollTo("projects")} className="bg-[#8CFF3F] text-black px-6 py-3 rounded-xl font-bold text-base hover:brightness-95 transition-all shadow-md active:scale-95">
          View My Projects
        </button>
      </div>
    </div>

    {/* Sisi Kanan: Gambar */}
    <div className="flex-1 flex justify-center md:justify-end order-1 md:order-2">
      <div className="relative w-full max-w-[260px] md:max-w-[420px]">
        <div className="absolute inset-0 bg-[#8CFF3F]/10 blur-[60px] rounded-full -z-10"></div>
        <img
          src="/uploads/portfolio.png"
          alt="Kadek Agus Saputra"
          className="w-full h-auto object-contain"
          onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/500"; }}
        />
      </div>
    </div>

  </div>
</section>

      {/* --- TECH STACK --- */}
<section className="max-w-7xl mx-auto px-8 py-12">
  <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Tech Stack | Tools I Use</p>
  <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
    <div className="grid grid-cols-4 sm:grid-cols-7 gap-6 items-center justify-items-center">
      {[
        { name: "Java", file: "java" },
        { name: "Python", file: "python" },
        { name: "Spring Boot", file: "spring-boot" },
        { name: "Flutter", file: "flutter" },
        { name: "Figma", file: "figma" },
        { name: "PostgreSQL", file: "postgresql" },
        { name: "MySQL", file: "mysql" },
      ].map((tech) => (
        <div key={tech.name} className="flex flex-col items-center gap-2">
          <img
            src={`/tools_img/${tech.file}.png`}
            alt={tech.name}
            className="w-10 h-10 object-contain hover:scale-110 transition-transform duration-300"
          />
          <span className="text-[10px] text-gray-400 font-medium text-center">{tech.name}</span>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* --- ABOUT ME SECTION --- */}
      <section id="about" className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-2 h-12 bg-[#8CFF3F]"></div>
          <h2 className="text-4xl font-black italic uppercase">About Me</h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 w-full">
            <div className="relative group">
              <div className="absolute -inset-4 bg-[#8CFF3F]/10 rounded-3xl blur-xl group-hover:bg-[#8CFF3F]/20 transition-all"></div>
              <img
                src={about?.photo_url || "/uploads/portfolio.png"}
                alt="Kadek Agus Profile"
                className="relative rounded-3xl object-cover w-full h-[450px] shadow-xl border border-white"
                onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/600x450"; }}
              />
            </div>
          </div>

          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h3 className="text-3xl font-extrabold text-black">Discovering my journey in tech.</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {about?.bio || "Loading your story from database..."}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-gray-100">
              <div>
                <h4 className="font-bold text-[#4F772D] uppercase text-xs tracking-widest mb-2">Based In</h4>
                <p className="text-lg font-medium text-gray-800">Bali, Indonesia</p>
              </div>
              <div>
                <h4 className="font-bold text-[#4F772D] uppercase text-xs tracking-widest mb-2">Education</h4>
                <p className="text-lg font-medium text-gray-800">INSTIKI Bali</p>
              </div>
              <div>
                <h4 className="font-bold text-[#4F772D] uppercase text-xs tracking-widest mb-2">Experience</h4>
                <p className="text-lg font-medium text-gray-800">IT Intern at BCA</p>
              </div>
              <div>
                <h4 className="font-bold text-[#4F772D] uppercase text-xs tracking-widest mb-2">Current Role</h4>
                <p className="text-lg font-medium text-gray-800">Informatics Student</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="max-w-7xl mx-auto px-8 py-20">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-2 h-12 bg-[#8CFF3F]"></div>
          <h2 className="text-4xl font-black italic uppercase">Featured Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project: any) => {
            const isExpanded = expandedProjects.has(project.id);
            const isLong = project.description?.length > 120;
            return (
              <div key={project.id} className="group bg-white rounded-3xl p-4 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
                <div className="overflow-hidden rounded-2xl mb-6 h-48">
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <div className="flex-1">
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {isExpanded || !isLong ? project.description : project.description?.slice(0, 120) + "..."}
                  </p>
                  {isLong && (
                    <button onClick={() => toggleExpand(project.id)} className="mt-2 text-[#4F772D] text-xs font-bold hover:underline focus:outline-none">
                      {isExpanded ? "Show Less ↑" : "Read More ↓"}
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech_stack.split(',').map((tech: string) => (
                    <span key={tech} className="px-3 py-1 bg-[#F1F9E8] text-[#4F772D] text-[10px] font-bold rounded-full uppercase">
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- FOOTER / CONTACT --- */}
      <footer id="contact" className="bg-[#0A0C08] text-white py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-8">Let's Build Something Great Together!</h2>
        <p className="text-gray-400 mb-12">I'm currently looking for new opportunities. Feel free to reach out via email or LinkedIn.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a href="https://mail.google.com/mail/?view=cm&to=aldhypahyana99@gmail.com" className="bg-[#8CFF3F] text-black px-8 py-3 rounded-lg font-bold hover:brightness-90 hover:scale-105 active:scale-95 transition-all shadow-md">
            Send an Email
          </a>
          <a href="https://www.linkedin.com/in/kadekas" target="_blank" rel="noopener noreferrer" className="bg-[#4F772D] text-white px-8 py-3 rounded-lg font-bold hover:brightness-125 hover:scale-105 active:scale-95 transition-all shadow-md">
            LinkedIn Profile
          </a>
        </div>
      </footer>

    </div>
  );
}