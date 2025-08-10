"use server";

import ImageKit from "imagekit";

export  const shareAction = async (formData: FormData) => {
  const file = formData.get("file") as File | null;
  const desc = (formData.get("desc") as string) || "";

  if (!file) {
    console.log("No file uploaded. Desc:", desc);
    return { success: true, message: "No file uploaded" };
  }

  // Make sure these env vars exist on the server (do NOT prefix private key with NEXT_PUBLIC)
  const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY || process.env.NEXT_PUBLIC_PUBLIC_KEY || "",
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY || process.env.PRIVATE_KEY || "",
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT || process.env.NEXT_PUBLIC_URI_ENDPOINT || "",
  });

  // Convert File -> base64
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const base64 = buffer.toString("base64");

  try {
    // imagekit expects 'file' as base64 string (prefixed with data:<mime>;base64, optional)
    // You can send "data:<mime>;base64,<base64string>" or just <base64string>. We'll include the mime prefix for clarity.
    const mime = file.type || "application/octet-stream";
    const fileBase64WithPrefix = `data:${mime};base64,${base64}`;

    const result: any = await new Promise((resolve, reject) => {
      imagekit.upload(
        {
          file: fileBase64WithPrefix,
          fileName: file.name,
          folder: "/posts",
          // use transformations as an array
          transformation: [{ width: 600, height: null, crop: "at_max" }],
        },
        (err: any, res: any) => {
          if (err) return reject(err);
          resolve(res);
        }
      );
    });

    console.log("ImageKit upload result:", result);
    // Save post to DB here if needed, using `desc` and result.url or result.filePath

    return { success: true, result };
  } catch (error) {
    console.error("Upload error:", error);
    return { success: false, error: String(error) };
  }
};
