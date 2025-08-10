import React from "react";
import Image from "@/componets/Image";
import PostInfo from "./PostInfo";
import PostInteraction from "./PostInteraction";

function Post() {
  return (
    <div className="p-4 border-y-[1px] border-gray-800">
      {/* POST TYPE */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2 from-bold">
        icons<span>nama dev xf</span>
      </div>
      {/* POST CONTENT */}
      <div className="flex flex-col gap-2">
        <div className="relative w-10 h-10 rounded-full overflow-hidden">
          {/* AVATAR */}
          <Image path="/general/avatar.png" alt="lama dev" w={100} h={100} />
        </div>
        {/* CONTENT */}
        <div className="flex-1">
          {/* TOP */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-md font-bold">Lama Dev</h1>
              <span className="text-gray-500">@lamawebDev</span>
              <span className="text-gray-500">1 day ago</span>
            </div>
            <PostInfo />
          </div>
          {/* TEXT & MEDIA */}
          <p className="">
            ✨ Presenting the soulful song "Gali Mein Chand" 🌙 with lyrics in
            Hindi and English, from the iconic movie Zakhm 🎥, sung by the
            legendary Alka Yagnik 🎤. This masterpiece is celebrated for its
            lyrical beauty 🖋️, delicate composition 🎵, and Alka Yagnik’s
            poignant vocal performance 💫.
          </p>
          <Image
            path="/general/post.jpeg"
            alt="lama dev"
            w={600}
            h={600}
            className="w-full h-auto object-cover rounded-lg"
          />
          <PostInteraction/>
          
        </div>
      </div>
    </div>
  );
}

export default Post;
