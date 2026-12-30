import { getCachedPlatformStats } from "@/core/cache/server-cache";
import { FadeIn } from "@/components/motion/motion-primitives";

const BRANDS: readonly string[] = [
  "AarongStyle",
  "DhakaKart",
  "TechHaat",
  "StyleLoft",
  "FreshMart BD",
  "NovaGear",
];

export async function SocialProofBar() {
  const metrics = await getCachedPlatformStats();

  return (
    <section className="border-b bg-muted/20 py-10">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Trusted by high-volume omnichannel commerce teams
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {BRANDS.map((brand) => (
              <span
                key={brand}
                className="text-sm font-bold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground sm:text-base"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t pt-8 md:grid-cols-4">
          {metrics.map((item, idx) => (
            <FadeIn key={item.label} delay={idx * 0.05} className="text-center">
              <div className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{item.label}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
