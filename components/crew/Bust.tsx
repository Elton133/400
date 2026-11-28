import Image from "next/image";
import type { CrewMember } from "@/content/crew";

/**
 * The faceted portrait of a crew member. The art is a transparent cutout, so it
 * sits on a tile in the person's own colour (--p, set by personVars) or bare
 * when `bare` is set (over a hero's own background).
 */
export function Bust({
  m,
  className = "",
  sizes = "160px",
  bare = false,
  priority = false,
}: {
  m: CrewMember;
  className?: string;
  sizes?: string;
  bare?: boolean;
  priority?: boolean;
}) {
  return (
    <span className={`relative block overflow-hidden ${className}`} style={bare ? undefined : { background: m.color }}>
      <Image
        src={m.bust}
        alt={`Faceted portrait of ${m.name}`}
        fill
        sizes={sizes}
        priority={priority}
        className="object-contain object-bottom"
      />
    </span>
  );
}
