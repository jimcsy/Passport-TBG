import Image from "next/image";
import { STROBI_MASCOT_MAP } from "@/lib/constants/mascots";

export function PathMascot({ path }: { path?: string }) {
  const mascot = path ? STROBI_MASCOT_MAP[path] : undefined;
  if (!mascot) return null;

  return (
    <figure className="my-4 flex flex-col items-center gap-2 text-center sm:my-5">
      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(229,169,60,0.18)_0%,transparent_70%)] sm:h-36 sm:w-36">
        <Image
          src={mascot.imagePath}
          alt={mascot.variantTitle}
          width={144}
          height={144}
          unoptimized
          className="h-24 w-24 object-contain mix-blend-multiply sm:h-32 sm:w-32"
        />
      </div>
      <figcaption className="font-serif text-sm text-beat-ink">{mascot.variantTitle}</figcaption>
    </figure>
  );
}
