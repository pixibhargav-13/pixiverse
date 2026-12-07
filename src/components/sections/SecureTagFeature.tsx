import Image from "next/image";
import { Bike, Car, Dog, KeyRound, Luggage } from "lucide-react";
import { Reveal, Stagger, StaggerItem, WordReveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneImage } from "@/components/screens/frames";

const ST = "/work/securetag";

const proof = [
  { v: "3 sec", l: "from scan to owner alert" },
  { v: "0 apps", l: "needed by the person scanning" },
  { v: "100%", l: "private until the owner accepts" },
  { v: "24/7", l: "emergency SOS to family contacts" },
];

const uses = [
  { icon: Car, label: "Cars" },
  { icon: Bike, label: "Bikes" },
  { icon: Luggage, label: "Luggage" },
  { icon: KeyRound, label: "Keys" },
  { icon: Dog, label: "Pets" },
];

const timeline = [
  { year: "2024", title: "Version one", body: "QR tags for luggage, pets, ID and medical info. Java and Spring Boot on AWS, load-tested with 1,000 users before launch." },
  { year: "2025", title: "Version two", body: "Rebuilt on Next.js and Supabase around consent: the owner is alerted live and decides whether to share their number." },
  { year: "2026", title: "Android app and SOS", body: "A native app for owners, accident alerts that reach family at once, and Lost Mode for anything that goes missing." },
];

/** Home page feature for our own product: real tag photo, printed sticker, app screens and the story so far. */
export function SecureTagFeature() {
  return (
    <div>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <Reveal><span className="eyebrow">Our product</span></Reveal>
          <WordReveal text="SecureTag. Reach the owner," em="never the number." className="h2 mt-5" />
        </div>
        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
          <p className="lead">
            We design, build and run our own product, which keeps our engineering honest. SecureTag is a QR sticker for cars, bags and pets. Anyone can scan it to reach the owner, and the owner decides what is shared.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/products/securetag">Explore SecureTag</ButtonLink>
            <ButtonLink href="https://securetag.in" variant="secondary">Visit securetag.in</ButtonLink>
          </div>
        </Reveal>
      </div>

      <Stagger className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-line bg-line md:grid-cols-4">
        {proof.map((p) => (
          <StaggerItem key={p.v} className="bg-surface px-6 py-5">
            <p className="font-pixel text-3xl text-[#4f46e5] md:text-4xl">{p.v}</p>
            <p className="mt-1 text-sm text-muted">{p.l}</p>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        {/* Physical product */}
        <Reveal className="relative overflow-hidden rounded-[24px] border border-line lg:col-span-7 lg:row-span-2">
          <Image src={`${ST}/tag-photo.webp`} alt="A SecureTag luggage tag with a strap" width={1600} height={1051} sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full object-cover lg:h-full" />
          <div className="flex flex-wrap items-end justify-between gap-4 bg-[#4f46e5] p-6 text-white lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-transparent lg:bg-gradient-to-t lg:from-black/55 lg:to-transparent lg:pt-20">
            <div>
              <p className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-white/70">The tag</p>
              <p className="mt-1 max-w-sm text-lg font-medium leading-snug">Durable tags and stickers, printed with a unique QR for each owner.</p>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {uses.map((u) => (
                <li key={u.label} className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs backdrop-blur"><u.icon className="h-3.5 w-3.5" />{u.label}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Windscreen sticker */}
        <Reveal delay={0.08} className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#1d2433,#3a4660_55%,#1d2433)] p-6 lg:col-span-5">
          <div className="pointer-events-none absolute -top-10 -left-10 h-56 w-[140%] rotate-[-12deg] bg-white/10 blur-2xl" />
          <p className="relative font-mono text-[0.7rem] tracking-[0.14em] uppercase text-white/60">On the windscreen</p>
          <div className="relative mx-auto mt-5 max-w-[360px] rotate-[-3deg] rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            <Image src={`${ST}/sticker.webp`} alt="The printed SecureTag sticker with its QR code" width={919} height={581} sizes="360px" className="h-auto w-full rounded-xl" />
          </div>
          <p className="relative mt-6 text-sm leading-relaxed text-white/70">Parking issue, emergency or lost item: one scan from any phone camera opens the right flow.</p>
        </Reveal>

        {/* App screens */}
        <Reveal delay={0.14} className="relative overflow-hidden rounded-[24px] border border-line bg-[#eeeefb] px-6 pt-6 lg:col-span-5">
          <p className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted">The owner&apos;s phone</p>
          <div className="mt-5 flex justify-center gap-3">
            <PhoneImage image={{ src: `${ST}/owner-alert.webp`, w: 390, h: 806 }} alt="Owner app showing a realtime vehicle blocked alert" className="w-[44%] translate-y-6" />
            <PhoneImage image={{ src: `${ST}/accept.webp`, w: 390, h: 806 }} alt="Owner app asking to accept or decline sharing contact" className="w-[44%] translate-y-14" />
          </div>
        </Reveal>
      </div>

      {/* Story */}
      <div className="mt-4 grid gap-4 rounded-[24px] border border-line bg-surface p-7 md:p-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-muted">The story so far</p>
          <p className="mt-3 text-xl font-medium leading-snug tracking-tight">
            A blocked car, a dead battery, a lost bag. Every day someone needs to reach a stranger, and the only option is a phone number on a dashboard.
          </p>
        </div>
        <ol className="grid gap-6 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
          {timeline.map((t, i) => (
            <li key={t.year} className="border-t border-line pt-4">
              <Reveal delay={i * 0.08}>
                <p className="font-pixel text-2xl text-[#4f46e5]">{t.year}</p>
                <p className="mt-2 font-medium">{t.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{t.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
