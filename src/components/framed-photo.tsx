import type { Photo } from "@/content/types";

export function FramedPhoto({ photo }: { photo: Photo }) {
  return (
    <figure className="framed-photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt={photo.alt} width={720} height={900} loading="lazy" decoding="async" />
    </figure>
  );
}
