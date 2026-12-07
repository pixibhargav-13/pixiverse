import Image from "next/image";
import { getShots } from "@/lib/screens";
import { cn } from "@/lib/utils";
import { Screen } from "./Screen";

/**
 * Composed "hero shot" for a case study: the main web screen with a phone or a second
 * screen layered on top, cropped by the frame like an edited marketing screenshot.
 */
export function Showcase({ slug, variant = "hero", className }: { slug: string; variant?: "hero" | "card"; className?: string }) {
  const data = getShots(slug);
  if (!data) return null;
  const { tint, shots, phones, photos } = data;
  const main = shots.find((s) => s.device === "desktop") ?? shots[0];
  const phone = shots.find((s) => s.device === "phone");
  const second = !phone ? shots.find((s) => s.device === "desktop" && s.id !== main.id) : undefined;
  const hero = variant === "hero";

  if (phones || !shots.some((s) => s.device === "desktop")) {
    const [a, b, c] = shots.filter((s) => s.device === "phone");
    const photo = photos?.[0];
    return (
      <div className={cn("relative h-full w-full overflow-hidden", className)} style={{ background: tint }}>
        {photo ? (
          <>
            <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 1200px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-black/20 to-black/45" />
          </>
        ) : (
          <>
            <div className="absolute inset-0 dot-bg opacity-70" />
            <div className="absolute -top-1/3 left-1/4 h-[80%] w-[60%] rounded-full bg-white/60 blur-3xl" />
          </>
        )}
        <div className={cn("absolute inset-x-0 flex justify-center gap-[3%]", hero ? "top-[8%]" : "top-[12%]")}>
          {b && <Screen shot={b} className={cn("mt-[6%]", hero ? "w-[20%]" : "w-[27%]")} />}
          <Screen shot={a} className={hero ? "w-[22%]" : "w-[30%]"} />
          {c && <Screen shot={c} className={cn("mt-[6%]", hero ? "w-[20%]" : "w-[27%]")} />}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)} style={{ background: tint }}>
      <div className="absolute inset-0 dot-bg opacity-70" />
      <div className="absolute -top-1/3 left-1/4 h-[80%] w-[60%] rounded-full bg-white/60 blur-3xl" />

      {second && (
        <Screen
          shot={second}
          className={cn("absolute", hero ? "top-[6%] right-[-6%] hidden w-[52%] opacity-90 md:block" : "top-[8%] right-[-30%] w-[70%] opacity-80")}
        />
      )}

      <Screen
        shot={main}
        className={cn(
          "absolute",
          hero ? "top-[9%] left-[5%] w-[118%] md:top-[11%] md:left-[7%] md:w-[72%]" : "top-[13%] left-[8%] w-[112%]",
        )}
      />

      {phone && (
        <Screen
          shot={phone}
          className={cn("absolute", hero ? "top-[26%] right-[5%] w-[30%] md:top-[14%] md:right-[7%] md:w-[19%]" : "top-[22%] right-[6%] w-[27%]")}
        />
      )}

      {hero && (
        <div className="absolute bottom-[7%] left-[7%] hidden flex-wrap gap-2 lg:flex">
          {main.notes.slice(0, 3).map((n, i) => (
            <span
              key={n.text}
              className="flex animate-float items-center gap-2 rounded-full border border-line bg-surface/95 px-3.5 py-2 text-xs shadow-lg backdrop-blur"
              style={{ animationDelay: `${i * 0.8}s` }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {n.text}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
