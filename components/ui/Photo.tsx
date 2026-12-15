import Image from "next/image";
import { IMAGES, type ImageKey } from "@/lib/data/images";
import { isConcept } from "@/lib/data/projects";
import { cn } from "@/lib/utils/cn";

type Props = {
  name: ImageKey;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Fixed aspect ratio box with cover crop, e.g. "aspect-[4/5]". Omit to keep the photo's own ratio. */
  ratio?: string;
  hideBadge?: boolean;
  position?: string;
};

/** Renders a supplied photograph. Design-concept images always carry a visible label. */
export function Photo({ name, alt, sizes, priority, className, imgClassName, ratio, hideBadge, position }: Props) {
  const img = IMAGES[name];
  const concept = isConcept(name);
  return (
    <div className={cn("relative overflow-hidden bg-graphite/10", ratio, className)}>
      {ratio ? (
        <Image
          src={img.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imgClassName)}
          style={position ? { objectPosition: position } : undefined}
        />
      ) : (
        <Image
          src={img.src}
          alt={alt}
          width={img.w}
          height={img.h}
          sizes={sizes}
          priority={priority}
          className={cn("h-auto w-full", imgClassName)}
        />
      )}
      {concept && !hideBadge && (
        <span className="absolute left-3 top-3 bg-graphite/85 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ivory">
          Design concept
        </span>
      )}
    </div>
  );
}
