import Image from "next/image";
import { MapPin } from "lucide-react";
import { Actions } from "@/components/actions";
import { Countdown } from "@/components/countdown";
import { DetailsGrid } from "@/components/details-grid";
import { Gallery } from "@/components/gallery";
import { GiftSection } from "@/components/gift-section";
import { Intro } from "@/components/intro";
import { LuxuryParticles } from "@/components/luxury-particles";
import { MusicPlayer } from "@/components/music-player";
import { RsvpForm } from "@/components/rsvp-form";
import { StoryTimeline } from "@/components/story-timeline";
import { Button } from "@/components/ui/button";
import { formatGuestName } from "@/lib/utils";
import { wedding } from "@/lib/wedding-data";

export default async function InvitePage({ searchParams }: { searchParams: Promise<{ guest?: string }> }) {
  const params = await searchParams;
  const guest = formatGuestName(params.guest ?? null);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--grain)]">
      <Intro />
      <LuxuryParticles />
      <MusicPlayer src={wedding.musicUrl} />

      <section className="relative grid min-h-screen place-items-center px-4 py-12">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90"
          alt="Luxury wedding atmosphere"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-porcelain/60 via-porcelain/35 to-ivory dark:from-ink/70 dark:via-ink/50 dark:to-ink" />
        <div className="glass w-full max-w-4xl rounded-[8px] px-5 py-10 text-center sm:px-12 sm:py-14">
          <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Bismillahirrahmanirrahim</p>
          <p className="mt-5 font-luxury text-sm uppercase tracking-[0.34em] text-ink-soft dark:text-white/65">Walimatul Urus</p>
          <h1 className="mt-6 font-display text-6xl leading-[.9] text-ink sm:text-8xl lg:text-9xl dark:text-porcelain">
            Mohamad Amirol Azlan
            <span className="block text-4xl italic text-soft-gold sm:text-6xl">&</span>
            Adlin Fadhlina
          </h1>
          <div className="mx-auto my-8 gold-line" />
          <p className="mx-auto max-w-2xl text-base leading-8 text-ink-soft dark:text-white/72">
            {guest ? `Dear ${guest}, you are cordially invited to celebrate our wedding.` : "You are cordially invited to celebrate our wedding."}
          </p>
          <div className="mt-8">
            <Countdown date={wedding.date} />
          </div>
        </div>
      </section>

      <section className="luxury-section">
        <div className="section-inner">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Wedding Details</p>
            <h2 className="mt-3 font-display text-5xl text-ink sm:text-7xl dark:text-porcelain">The Celebration</h2>
          </div>
          <DetailsGrid />
          <div className="mt-8 rounded-[8px] border border-champagne/30 bg-white/45 p-4 shadow-veil backdrop-blur-xl dark:bg-white/10">
            <div className="mb-4 flex items-center gap-2 text-sm text-ink-soft dark:text-white/65">
              <MapPin className="h-4 w-4 text-soft-gold" />
              {wedding.address}
            </div>
            <iframe
              title="Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(wedding.address)}&output=embed`}
              className="h-72 w-full rounded-[8px] border-0"
              loading="lazy"
            />
            <div className="mt-5">
              <Actions address={wedding.address} mapsUrl={wedding.mapsUrl} title={`Walimatul Urus ${wedding.couple.short}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="luxury-section bg-white/35 dark:bg-white/[.03]">
        <div className="section-inner">
          <div className="mb-12 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Our Story</p>
            <h2 className="mt-3 font-display text-5xl text-ink sm:text-7xl dark:text-porcelain">A Quiet Kind of Forever</h2>
          </div>
          <StoryTimeline items={wedding.story} />
        </div>
      </section>

      <section className="luxury-section">
        <div className="section-inner">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Gallery</p>
            <h2 className="mt-3 font-display text-5xl text-ink sm:text-7xl dark:text-porcelain">Ivory, Gold, Light</h2>
          </div>
          <Gallery images={wedding.gallery} />
        </div>
      </section>

      <section className="luxury-section bg-white/35 dark:bg-white/[.03]">
        <div className="section-inner grid gap-8 lg:grid-cols-2">
          <div>
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">RSVP</p>
            <h2 className="mt-3 font-display text-5xl text-ink sm:text-7xl dark:text-porcelain">Kindly Respond</h2>
            <p className="mt-6 max-w-md leading-8 text-ink-soft dark:text-white/68">
              Please confirm before {new Date(wedding.rsvpDeadline).toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" })}.
            </p>
          </div>
          <div className="glass rounded-[8px] p-5 sm:p-8">
            <RsvpForm guest={guest} />
          </div>
        </div>
      </section>

      <section className="luxury-section">
        <div className="section-inner">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Gift</p>
            <h2 className="mt-3 font-display text-5xl text-ink sm:text-7xl dark:text-porcelain">With Gratitude</h2>
          </div>
          <GiftSection />
        </div>
      </section>

      <footer className="px-4 pb-12 text-center">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
          <Image src={`/api/qr${guest ? `?guest=${encodeURIComponent(guest)}` : ""}`} alt="QR Code invitation" width={150} height={150} className="rounded-[8px] border border-champagne/30 bg-white p-2" />
          <Button asChild variant="gold">
            <a href="#top">Mohamad Amirol Azlan & Adlin Fadhlina</a>
          </Button>
        </div>
      </footer>
    </main>
  );
}
