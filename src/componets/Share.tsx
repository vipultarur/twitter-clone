"use client";

import React, { useState } from "react";
import Image from "@/componets/Image";
import NextImage from "next/image";
import { shareAction } from "@/actions";
import ImageEditor from "./ImageEditor";
import { NextResponse } from "next/server";

const Share = () => {
  const [media, setMedia] = useState<File | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [setting, setSetting] = useState<{
    type: "original" | "wide" | "square";
    sensitive: boolean;
  }>({
    type: "original",
    sensitive: false,
  });

  const handleMediaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setMedia(e.target.files[0]);
    }
  };

  const previewURL = media ? URL.createObjectURL(media) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!media) {
      console.warn("No file selected");
    }

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    if (media) {
      formData.set("file", media);
    }

    const result = await shareAction(formData);
    console.log("Server response:", result);
  };

  return (
    <form
      className="p-4 flex gap-4"
      method="POST"
      action="/api/share"
      encType="multipart/form-data"
    >
      {/* AVATAR */}
      <div className="relative w-10 h-10 rounded-full overflow-hidden">
        <Image path="general/avatar.png" alt="" w={100} h={100} tr />
      </div>

      {/* POST BODY */}
      <div className="flex-1 flex flex-col gap-4">
        <input
          type="text"
          name="desc"
          placeholder="What is happening?!"
          className="bg-transparent outline-none placeholder:text-gray-500 text-xl"
        />

        {/* PREVIEW IMAGE */}
        {previewURL && (
          <div className="relative w-full max-w-sm rounded-xl overflow-hidden">
            <NextImage
              src={previewURL}
              alt="Preview"
              width={600}
              height={600}
              className={`w-full ${
                setting.type === "original"
                  ? "h-full object-contain"
                  : setting.type === "square"
                  ? "aspect-square object-cover"
                  : "aspect-video object-cover"
              }`}
            />
            <div
              onClick={() => setIsEditorOpen(true)}
              className="absolute top-2 left-2 bg-black bg-opacity-50 text-white py-1 px-4 rounded-full font-black text-sm cursor-pointer"
            >
              Edit
            </div>
          </div>
        )}

        {/* IMAGE EDITOR */}
        {isEditorOpen && previewURL && (
          <ImageEditor
            onClose={() => setIsEditorOpen(false)}
            previewURL={previewURL}
            setting={setting}
            setSetting={setSetting}
          />
        )}

        {/* ACTION BAR */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex gap-4 flex-wrap">
            <input
              type="file"
              onChange={handleMediaChange}
              className="hidden"
              id="file"
              name="file"
              accept="image/*"
            />

            <label
              htmlFor="file"
              className="flex items-center gap-2 cursor-pointer"
            >
              <Image
                path="icons/image.svg"
                alt=""
                w={20}
                h={20}
                className="cursor-pointer"
              />
            </label>

            <Image path="icons/gif.svg" alt="" w={20} h={20} />
            <Image path="icons/poll.svg" alt="" w={20} h={20} />
            <Image path="icons/emoji.svg" alt="" w={20} h={20} />
            <Image path="icons/schedule.svg" alt="" w={20} h={20} />
            <Image path="icons/location.svg" alt="" w={20} h={20} />
          </div>

          <button
            type="submit"
            className="bg-white text-black font-bold rounded-full py-2 px-4"
          >
            Post
          </button>
        </div>
      </div>
    </form>
  );
};

export async function POST(req: Request) {
  const formData = await req.formData();
  const desc = formData.get("desc");
  const file = formData.get("file") as File | null;

  // Do your upload/save logic here
  console.log("Description:", desc);
  console.log("File:", file?.name);

  return NextResponse.json({ success: true });
}
export default Share;
