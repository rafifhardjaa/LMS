import type { CSSProperties } from "react";

type Star = {
  top: string;
  left: string;
  size: number;
  delay: string;
  duration: string;
  bright?: boolean;
  mint?: boolean;
  flare?: boolean;
  polaris?: boolean;
};

type Meteor = {
  top: string;
  right: string;
  width: string;
  delay: string;
  duration: string;
  opacity: number;
  flicker?: boolean;
  flickerDelay?: string;
};

const STARS: Star[] = [
  { top: "8%", left: "5%", size: 2, delay: "0s", duration: "4.2s", bright: true },
  { top: "16%", left: "11%", size: 1, delay: "1.1s", duration: "5.4s" },
  { top: "24%", left: "17%", size: 1.5, delay: "2.3s", duration: "3.8s", mint: true },
  { top: "12%", left: "24%", size: 1, delay: "0.6s", duration: "4.8s" },
  { top: "30%", left: "31%", size: 2, delay: "3.1s", duration: "5.9s", bright: true },
  { top: "20%", left: "38%", size: 1, delay: "1.8s", duration: "3.4s" },
  { top: "9%", left: "45%", size: 1.5, delay: "2.7s", duration: "6.1s", mint: true },
  { top: "27%", left: "52%", size: 1, delay: "0.9s", duration: "4.5s" },
  { top: "15%", left: "59%", size: 2, delay: "3.6s", duration: "5.2s", bright: true },
  { top: "34%", left: "66%", size: 1, delay: "1.4s", duration: "3.9s" },
  { top: "22%", left: "73%", size: 1.5, delay: "2.9s", duration: "6.3s", mint: true },
  { top: "11%", left: "80%", size: 1, delay: "0.4s", duration: "4.1s" },
  { top: "28%", left: "88%", size: 2, delay: "3.9s", duration: "5.6s", bright: true },
  { top: "19%", left: "95%", size: 1, delay: "2.1s", duration: "4.9s" },
  { top: "42%", left: "8%", size: 1.5, delay: "1.7s", duration: "5.7s", mint: true },
  { top: "51%", left: "20%", size: 1, delay: "3.4s", duration: "3.7s" },
  { top: "46%", left: "29%", size: 2, delay: "4.2s", duration: "6s", bright: true },
  { top: "58%", left: "41%", size: 1, delay: "2.6s", duration: "4.3s" },
  { top: "63%", left: "54%", size: 1.5, delay: "1.2s", duration: "5.5s", mint: true },
  { top: "49%", left: "62%", size: 1, delay: "3.8s", duration: "3.6s" },
  { top: "57%", left: "71%", size: 2, delay: "0.8s", duration: "4.7s", bright: true },
  { top: "66%", left: "83%", size: 1, delay: "2.4s", duration: "5.8s" },
  { top: "44%", left: "91%", size: 1.5, delay: "4.1s", duration: "6.2s", mint: true },
  { top: "72%", left: "14%", size: 1, delay: "3.3s", duration: "4s" },
  { top: "78%", left: "36%", size: 2, delay: "1.9s", duration: "5.3s", bright: true },
  { top: "74%", left: "58%", size: 1, delay: "4.4s", duration: "3.5s" },
  { top: "6%", left: "2%", size: 1, delay: "0.7s", duration: "4.6s" },
  { top: "14%", left: "9%", size: 1.5, delay: "2.5s", duration: "5.1s", mint: true },
  { top: "31%", left: "3%", size: 1, delay: "1.3s", duration: "4.4s" },
  { top: "47%", left: "5%", size: 1, delay: "0.2s", duration: "5.8s" },
  { top: "54%", left: "16%", size: 1.5, delay: "2.8s", duration: "4.9s", mint: true },
  { top: "63%", left: "3%", size: 1, delay: "4.6s", duration: "3.3s" },
  { top: "69%", left: "22%", size: 2, delay: "1.6s", duration: "5.4s", bright: true },
  { top: "79%", left: "11%", size: 1, delay: "3.2s", duration: "4.2s" },
  { top: "86%", left: "6%", size: 1, delay: "0.9s", duration: "5.2s" },
  { top: "88%", left: "29%", size: 1.5, delay: "3.9s", duration: "4.7s", mint: true },
  { top: "9%", left: "36%", size: 3, delay: "1.4s", duration: "5.6s", flare: true },
  { top: "36%", left: "2%", size: 3, delay: "3.2s", duration: "6.2s", flare: true, mint: true },
  { top: "68%", left: "90%", size: 3, delay: "0.9s", duration: "5.2s", flare: true },
  { top: "48%", left: "96%", size: 2.5, delay: "2.6s", duration: "4.8s", flare: true },
  { top: "10%", left: "7%", size: 4, delay: "0s", duration: "9s", polaris: true },
];

type Cluster = {
  top: string;
  left: string;
  stars: {
    left: string;
    top: string;
    size: number;
    delay: string;
    duration: string;
    mint?: boolean;
  }[];
};

const CLUSTERS: Cluster[] = [
  {
    top: "11%",
    left: "26%",
    stars: [
      { left: "10%", top: "18%", size: 1, delay: "0.4s", duration: "4.8s" },
      { left: "36%", top: "6%", size: 1.5, delay: "1.7s", duration: "5.6s", mint: true },
      { left: "62%", top: "28%", size: 1, delay: "2.9s", duration: "4.1s" },
      { left: "86%", top: "12%", size: 1, delay: "0.9s", duration: "5.2s" },
      { left: "22%", top: "56%", size: 1.5, delay: "3.5s", duration: "6s" },
      { left: "52%", top: "64%", size: 1, delay: "1.2s", duration: "4.6s" },
      { left: "78%", top: "50%", size: 1, delay: "4.2s", duration: "3.8s" },
    ],
  },
  {
    top: "73%",
    left: "54%",
    stars: [
      { left: "8%", top: "22%", size: 1, delay: "3.1s", duration: "5.1s" },
      { left: "32%", top: "8%", size: 1.5, delay: "0.6s", duration: "4.4s", mint: true },
      { left: "58%", top: "30%", size: 1, delay: "2.2s", duration: "5.8s" },
      { left: "84%", top: "16%", size: 1, delay: "4.5s", duration: "3.9s" },
      { left: "20%", top: "62%", size: 1, delay: "1.4s", duration: "4.9s" },
      { left: "48%", top: "70%", size: 1.5, delay: "3.8s", duration: "5.5s", mint: true },
      { left: "74%", top: "56%", size: 1, delay: "2.6s", duration: "4.2s" },
    ],
  },
];

const METEORS: Meteor[] = [
  { top: "-16%", right: "4%", width: "90px", delay: "-3.5s", duration: "9s", opacity: 0.28 },
  { top: "-12%", right: "24%", width: "80px", delay: "-6.5s", duration: "10s", opacity: 0.25 },
  { top: "-18%", right: "44%", width: "95px", delay: "-1.5s", duration: "9.5s", opacity: 0.22 },
  { top: "-10%", right: "58%", width: "85px", delay: "-5s", duration: "10s", opacity: 0.24 },
  { top: "-8%", right: "12%", width: "140px", delay: "-2s", duration: "7.5s", opacity: 0.45 },
  { top: "-4%", right: "30%", width: "150px", delay: "-4.5s", duration: "7s", opacity: 0.5, flicker: true, flickerDelay: "-0.32s" },
  { top: "-14%", right: "38%", width: "135px", delay: "-7s", duration: "8s", opacity: 0.42, flicker: true, flickerDelay: "-0.18s" },
  { top: "-6%", right: "66%", width: "130px", delay: "-2.5s", duration: "8.5s", opacity: 0.3 },
  { top: "-2%", right: "8%", width: "210px", delay: "-1s", duration: "5.5s", opacity: 0.72, flicker: true, flickerDelay: "0s" },
  { top: "0%", right: "20%", width: "240px", delay: "-3.5s", duration: "5s", opacity: 0.78, flicker: true, flickerDelay: "-0.45s" },
];

export function HeroParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {STARS.map((star, index) => (
        <span
          key={`star-${index}`}
          className={`landing-star${star.bright ? " landing-star--bright" : ""}${star.flare ? " landing-star--flare" : ""}${star.polaris ? " landing-star--polaris" : ""}`}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.polaris
              ? "#fff7e6"
              : star.mint
                ? "#d1fae5"
                : "#ffffff",
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
      {CLUSTERS.map((cluster, clusterIndex) => (
        <span
          key={`cluster-${clusterIndex}`}
          className="absolute h-24 w-24"
          style={{ top: cluster.top, left: cluster.left }}
        >
          {cluster.stars.map((star, starIndex) => (
            <span
              key={`cluster-star-${clusterIndex}-${starIndex}`}
              className="landing-star"
              style={{
                left: star.left,
                top: star.top,
                width: `${star.size}px`,
                height: `${star.size}px`,
                backgroundColor: star.mint ? "#d1fae5" : "#ffffff",
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
        </span>
      ))}
      {METEORS.map((meteor, index) => (
        <span
          key={`meteor-${index}`}
          className={`landing-meteor${meteor.flicker ? " landing-meteor--flicker" : ""}`}
          style={
            {
              top: meteor.top,
              right: meteor.right,
              width: meteor.width,
              animationDelay: meteor.delay,
              animationDuration: meteor.duration,
              "--meteor-opacity": meteor.opacity,
              "--meteor-flicker-delay": meteor.flickerDelay ?? "0s",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
