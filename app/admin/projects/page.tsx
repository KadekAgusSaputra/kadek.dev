"use client";
import { useState, useRef } from "react";

export default function AdminProjectPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile)); // Menampilkan preview gambar project
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return alert("Pilih foto dulu, Gus!");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("tech_stack", techStack);
    formData.append("image", file);

    const res = await fetch("/api/projects", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("Project berhasil diupload!");
      // Reset form tanpa reload halaman penuh agar lebih smooth
      setTitle("");
      setDescription("");
      setTechStack("");
      setFile(null);
      setPreview(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Tambah Project Baru</h1>
        <p className="text-gray-500 mb-8 text-sm">Masukkan detail project terbaikmu untuk ditampilkan di portfolio.</p>

        <form onSubmit={handleSubmit} className="space-y-6 text-black">
          {/* Input Judul */}
          <div>
            <label className="block text-sm font-semibold mb-2">Judul Project</label>
            <input 
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Contoh: Aplikasi Monitoring Stok Material"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Input Deskripsi */}
          <div>
            <label className="block text-sm font-semibold mb-2">Deskripsi Project</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Jelaskan fitur utama atau masalah yang diselesaikan..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {/* Input Tech Stack */}
          <div>
            <label className="block text-sm font-semibold mb-2">Tech Stack</label>
            <input 
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="Contoh: Next.js, MySQL, Tailwind CSS"
              value={techStack}
              onChange={(e) => setTechStack(e.target.value)}
              required
            />
          </div>

          {/* Custom Upload Section (Identik dengan About) */}
          <div>
            <label className="block text-sm font-semibold mb-2">Banner Project</label>
            <div className="flex flex-col gap-4">
              {/* Preview Gambar (Berbentuk Persegi Panjang untuk Project) */}
              <div className="w-full h-48 rounded-xl border-2 border-dashed border-gray-300 overflow-hidden bg-gray-50 flex items-center justify-center">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center">
                    <p className="text-gray-400 text-xs">Belum ada foto dipilih</p>
                  </div>
                )}
              </div>

              {/* Tombol Upload Custom */}
              <div className="flex items-center gap-4">
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <button 
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors border border-gray-300"
                >
                  Pilih Gambar Project
                </button>
                {file && <span className="text-xs text-green-600 font-medium truncate max-w-[200px]">{file.name}</span>}
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
          >
            Upload ke Projects
          </button>
        </form>
      </div>
    </div>
  );
}