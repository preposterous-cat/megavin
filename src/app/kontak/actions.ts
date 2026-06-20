"use server";

import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/lib/sanity/env";

interface FormState {
  success?: boolean;
  error?: string;
}

export async function submitContactForm(_prevState: FormState | null, formData: FormData): Promise<FormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  if (!name || !phone || !message) {
    return { error: "Nama, nomor telepon, dan pesan wajib diisi." };
  }

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) {
    console.warn("SANITY_API_WRITE_TOKEN not set — skipping Sanity write");
    return { error: "Pesan tidak dapat disimpan. Admin belum mengkonfigurasi token Sanity." };
  }

  const writeClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token,
  });

  try {
    await writeClient.create({
      _type: "contactSubmission",
      name,
      email: email || "",
      phone,
      subject: subject || "",
      message,
      createdAt: new Date().toISOString(),
    });

    return { success: true };
  } catch (err) {
    console.error("Contact form error:", err);
    return { error: "Gagal mengirim pesan. Silakan coba lagi." };
  }
}
