import heroImage from "@/assets/hero-bookstore.jpg";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="A cozy bookstore interior with warm lighting and wooden shelves"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-[hsl(var(--hero-overlay)/0.6)]" />
      </div>

      <div className="relative container mx-auto px-4 py-24 md:py-36">
        <div className="max-w-2xl animate-fade-in">
          <h1 className="font-display text-4xl font-bold leading-tight text-primary-foreground md:text-6xl">
            Where Stories
            <br />
            <span className="italic text-accent">Nestle</span>
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80 md:text-xl font-body">
            Discover your next favorite read from our curated collection of
            timeless classics and exciting new releases.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#books"
              className="rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground transition-transform hover:scale-105"
            >
              Browse Collection
            </a>
            <a
              href="#books"
              className="rounded-lg border border-primary-foreground/30 px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              New Arrivals
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
