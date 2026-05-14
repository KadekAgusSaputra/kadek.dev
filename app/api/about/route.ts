import { NextResponse } from 'next/server';
import { supabase } from '@/lib/db';
import { writeFile } from 'fs/promises';
import path from 'path';

export const revalidate = 0;

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('profile')
      .select('*')
      .limit(1)
      .single();

    if (error) throw error;
    if (!data) return NextResponse.json({ message: 'Profil belum diatur' }, { status: 404 });

    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    console.error('API profile Error:', error);
    return NextResponse.json({ message: 'Gagal mengambil data profil' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const formData = await request.formData();
    const full_name = formData.get('full_name') as string;
    const bio = formData.get('bio') as string;
    const file = formData.get('image') as File | null;

    let updateData: any = { full_name, bio };

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filename = `profile_${Date.now()}_${file.name.replaceAll(" ", "_")}`;
      const filePath = path.join(process.cwd(), 'public/uploads', filename);
      await writeFile(filePath, buffer);
      updateData.photo_url = `/uploads/${filename}`;
    }

    const { error } = await supabase
      .from('profile')
      .update(updateData)
      .eq('id', 1);

    if (error) throw error;

    return NextResponse.json({ message: "Profil berhasil diperbarui!" });

  } catch (error: any) {
    console.error("Detailed API Error:", error);
    return NextResponse.json({ message: "Gagal update profil", error: error.message }, { status: 500 });
  }
}