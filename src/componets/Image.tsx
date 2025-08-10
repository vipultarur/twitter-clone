"use client";
import { IKImage } from "imagekitio-next";

type ImageType = {
  path: string;
  w?: number;
  h?: number;
  alt: string;
  className?: string;
  tr?: boolean;
};

const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT || "";

const Image = ({ path, w, h, alt, className, tr }: ImageType) => {
  const props: any = {
    urlEndpoint,
    path,
    alt,
    className,
    loading: "lazy",
  };

  // Pass width/height only if provided
  if (w) props.width = w;
  if (h) props.height = h;

  return <IKImage {...props} />;
};

export default Image;
