import { Faq, Hero, Services, Steps, WhySiManis } from "./landing-content";

export function LandingPage() {
  return (
    <main>
      <Hero />
      <Services />
      <WhySiManis />
      <Steps />
      <Faq />
    </main>
  );
}
