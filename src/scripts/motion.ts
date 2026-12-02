import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const PHI = (1 + Math.sqrt(5)) / 2;
const RADIUS = 50 / PHI;
const TILT = Math.PI - (2 * Math.PI) / PHI ** 2;
const DIRECTION = [-Math.sin(TILT), -Math.cos(TILT)];
const EASE = "expo.out";

const shadowAt = (distance: number) => ({
  cx: 50 + DIRECTION[0] * distance,
  cy: 50 + DIRECTION[1] * distance,
});

const smoothScroll = () => {
  const lenis = new Lenis({ lerp: 0.1, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
};

const enter = () => {
  const intro = gsap.timeline({ defaults: { ease: EASE } });
  const header = document.querySelector(".site-header");
  const title = document.querySelector(".hero-title");
  const rest = gsap.utils.toArray<HTMLElement>(".hero [data-reveal]:not(.hero-title)");
  const moon = document.querySelector(".hero-eclipse .eclipse-shadow");
  const shape = document.querySelector(".brand-mark .mark-shape");
  const trace = document.querySelector(".brand-mark .mark-trace");

  gsap.set(header, { opacity: 0 });
  if (shape && trace) {
    shape.setAttribute("mask", "url(#mark-reveal)");
    intro.fromTo(
      trace,
      { attr: { "stroke-dashoffset": 1 } },
      {
        attr: { "stroke-dashoffset": 0 },
        duration: 2.6,
        ease: "power3.inOut",
        onComplete: () => shape.removeAttribute("mask"),
      },
      0.1,
    );
  }
  gsap.set(title, { opacity: 0, y: 20 });
  gsap.set(rest, { opacity: 0, y: 12 });
  if (moon) intro.from(moon, { attr: shadowAt(RADIUS * 2.4), duration: 2.4, ease: "expo.inOut" }, 0);
  intro.to(header, { opacity: 1, duration: 0.8 }, 0);
  intro.to(title, { opacity: 1, y: 0, duration: 1.1 }, 0.15);
  intro.to(rest, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.45);
};

const drawFlow = () => {
  const section = document.querySelector("[data-moment='flow']");
  const flow = section?.querySelector<HTMLElement>(".flow");
  if (!section || !flow) return;
  gsap.fromTo(
    flow,
    { "--p": 0 },
    {
      "--p": 1,
      duration: 1.8,
      ease: "power2.inOut",
      scrollTrigger: { trigger: flow, start: "top 75%", once: true },
    },
  );
};

const start = () => {
  enter();
  drawFlow();
  document.documentElement.classList.add("motion");
  ScrollTrigger.refresh();
  new ResizeObserver(() => ScrollTrigger.refresh()).observe(document.body);
};

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.registerPlugin(ScrollTrigger);
  smoothScroll();
  document.fonts.ready.then(start);
}
