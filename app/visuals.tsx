import Image from "next/image";
import type { Piece } from "./collection";
import { publicPath } from "./paths";

const paths = {
  menu: "M1 8.5h22M1 15.5h22",
  close: "M4 4l16 16M20 4 4 20",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l6 6",
  heart: "M12 21S2 14.8 2 8.4C2 3 8.6 1.5 12 6.6 15.4 1.5 22 3 22 8.4 22 14.8 12 21 12 21Z",
  plus: "M4 12h16M12 4v16",
  arrow: "M1 12h21m-7-7 7 7-7 7",
  up: "M12 23V1m-7 7 7-7 7 7",
  back: "M23 12H2m7-7-7 7 7 7",
};

export function Icon({ name, filled = false, size = 24 }: {
  name: keyof typeof paths; filled?: boolean; size?: number;
}) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"} stroke="currentColor"
      strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function LongArrow() {
  return (
    <svg aria-hidden="true" width="36" height="14" viewBox="0 0 36 14" fill="none" stroke="currentColor" strokeWidth="1.1">
      <path d="M0 7h34M28 1l6 6-6 6" />
    </svg>
  );
}

export function PiecePhoto({ piece }: { piece: Piece }) {
  return (
    <Image src={publicPath(`/images/${piece.id}.webp`)} width={piece.width} height={1024}
      alt={piece.alt} loading="lazy" data-source="client" data-subject={piece.id}
      className="size-full object-cover" style={{ objectPosition: `50% ${piece.position}` }} />
  );
}

const editorial = {
  portrait: "Autumn/Winter womenswear, a high-collar coat and gold-tone earring in warm sunlight",
  coast: "A woman on a rocky coast in a long black coat, her scarf caught in the wind",
  atelier: "Basting stitches along the shoulder of an ivory jacket on a dress form",
};

export function EditorialPhoto({ name }: { name: keyof typeof editorial }) {
  const hero = name === "portrait";
  return (
    <Image src={publicPath(`/images/${name}.webp`)} alt={editorial[name]} width={1672} height={941}
      data-source="client" data-subject={name} preload={hero}
      aria-hidden={name === "coast" || undefined}
      className={`editorial-image ${name === "atelier" ? "" : "layer"} ${hero ? "hero__bg" : ""}`} />
  );
}