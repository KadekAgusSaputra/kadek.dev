import { NextResponse } from 'next/server';
import { supabase } from '@/lib/db';
import { writeFile } from 'fs/promises';
import path from 'path';

export const revalidate = 0;

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (!data || data.length === 0) return NextResponse.json({ message: 'Project masih kosong' }, { status: 404 });

    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    console.error('API projects Error:', error);
    return NextResponse.json({ message: 'Gagal mengambil data projects' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;
    const tech_stack = formData.get('tech_stack') as string;
    const file = formData.get('image') as File;

    if (!file) return NextResponse.json({ message: "File gambar tidak ditemukan" }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filename = Date.now() + "_" + file.name.replaceAll(" ", "_");
    const filePath = path.join(process.cwd(), 'public/uploads', filename);
    await writeFile(filePath, buffer);
    const imageUrl = `/uploads/${filename}`;

    const { error } = await supabase
      .from('projects')
      .insert([{ title, description, image_url: imageUrl, tech_stack }]);

    if (error) throw error;

    return NextResponse.json({ message: "Project berhasil ditambahkan!" }, { status: 201 });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Gagal upload", error }, { status: 500 });
  }
}