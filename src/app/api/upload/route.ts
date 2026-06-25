import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { isCloudinaryConfigured, uploadToCloudinary } from "@/lib/cloudinary";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

// POST /api/upload — admin only.
// Vercel/production: uploads to Cloudinary (persistent).
// Local dev without Cloudinary: saves to /public/uploads.
export async function POST(req: Request) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file");

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json(
      { error: "Only image files are allowed." },
      { status: 400 }
    );
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json(
      { error: "Image must be smaller than 5 MB." },
      { status: 400 }
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "_");
  const filename = `${Date.now()}-${safeName}`;

  try {
    // Cloudinary is for Vercel/production only. Local dev saves to /public/uploads
    // (avoids Cloudinary 403s from restricted keys/accounts on developer machines).
    if (isCloudinaryConfigured() && process.env.VERCEL) {
      const url = await uploadToCloudinary(bytes, file.name);
      return NextResponse.json({ url });
    }

    if (process.env.VERCEL) {
      return NextResponse.json(
        {
          error:
            "Image upload is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in Vercel environment variables.",
        },
        { status: 503 }
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    await writeFile(path.join(uploadDir, filename), bytes);

    return NextResponse.json({ url: `/uploads/${filename}` });
  } catch (err) {
    // Surface the real reason in the Vercel logs (admin-only route).
    const e = err as { http_code?: number; message?: string; name?: string };
    console.error("Image upload failed:", {
      name: e?.name,
      http_code: e?.http_code,
      message: e?.message,
    });
    return NextResponse.json(
      {
        error:
          "Image upload failed: " +
          (e?.message || "unknown error") +
          (e?.http_code ? ` (Cloudinary HTTP ${e.http_code})` : ""),
      },
      { status: 500 }
    );
  }
}
