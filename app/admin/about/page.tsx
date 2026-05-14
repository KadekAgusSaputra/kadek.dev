"use client";
import { useState, useEffect, useRef } from "react";

export default function AdminAboutPage() {
  const [name, setName] = useState("");
  const [bio, setbio] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 1. Ambil data lama saat halaman di-load (GET)
  useEffect(() => {
    fetch("/api/about")
      .then((res) => res.json())
      .then((data) => {
        setName(data.full_name);
        setbio(data.bio);
        setPreview(data.image_url);
      });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile)); // Menampilkan preview gambar
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  const formData = new FormData();
  
  // Gunakan nama key yang konsisten
  formData.append("full_name", name);
  formData.append("bio", bio);
  if (file) {
    formData.append("image", file); // Ubah dari "image_url" ke "image" agar sesuai API
  }

  const res = await fetch("/api/about", {
    method: "PUT",
    body: formData,
  });

  if (res.ok) {
    alert("Profil Berhasil Diperbarui!");
  } else {
    const errorData = await res.json();
    console.error("Error detail:", errorData);
    alert("Gagal memperbarui profil.");
  }
};

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Edit About Me</h1>
        <p className="text-gray-500 mb-8 text-sm">Kelola informasi profil utama yang akan tampil di landing page.</p>

        <form onSubmit={handleSubmit} className="space-y-6 text-black">
          {/* Input Nama */}
          <div>
            <label className="block text-sm font-semibold mb-2">Nama Lengkap</label>
            <input 
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Kadek Agus Saputra"
            />
          </div>

          {/* Input Deskripsi */}
          <div>
            <label className="block text-sm font-semibold mb-2">Deskripsi Diri</label>
            <textarea 
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              value={bio}
              onChange={(e) => setbio(e.target.value)}
              placeholder="Ceritakan tentang dirimu..."
            />
          </div>

          {/* Custom Upload Button (Improvement Visual) */}
          <div>
            <label className="block text-sm font-semibold mb-2">Foto Profil</label>
            <div className="flex items-center gap-6">
              {/* Preview Gambar */}
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 overflow-hidden bg-gray-50 flex items-center justify-center">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400 text-xs">No Image</span>
                )}
              </div>

              {/* Tombol Upload Custom */}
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
                Pilih Foto dari Galeri
              </button>
              {file && <span className="text-xs text-green-600 font-medium">{file.name}</span>}
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
          >
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
}