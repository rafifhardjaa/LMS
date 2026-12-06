import { HeroNebula } from "./hero-nebula";
import { HeroSaturn } from "./hero-saturn";

export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 landing-space-nebula" />
      <HeroNebula />
      <div className="absolute inset-0 landing-space-grain" />
      <div className="absolute inset-0 landing-space-vignette" />
      <HeroSaturn />
    </div>
  );
}
