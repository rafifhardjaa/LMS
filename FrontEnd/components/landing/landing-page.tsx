import { Faq, Hero, Roles, Services, Steps } from "./landing-content";

export function LandingPage() {
  return (
    <main>
      <Hero />
      <Services />
      <Roles />
      <Steps />
      <Faq />
    </main>
  );
}
