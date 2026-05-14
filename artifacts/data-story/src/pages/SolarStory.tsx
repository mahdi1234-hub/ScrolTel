import { type JSX, useEffect, useRef, useState } from "react";
import scrollama from "scrollama";
import { ReadingProgress } from "@/components/solar/ReadingProgress";
import { SolarNav } from "@/components/solar/SolarNav";
import { SolarHero } from "@/components/solar/SolarHero";
import { StickyChart } from "@/components/solar/StickyChart";
import { Methodology } from "@/components/solar/Methodology";

export type StepId =
  | "intro"
  | "cost-1977"
  | "cost-fall"
  | "learning-curve"
  | "capacity-growth"
  | "country-race"
  | "lcoe-crossover"
  | "jobs"
  | "future";

export default function SolarStory() {
  const [activeStep, setActiveStep] = useState<StepId>("intro");
  const scrollerRef = useRef<ReturnType<typeof scrollama> | null>(null);

  useEffect(() => {
    const scroller = scrollama();
    scrollerRef.current = scroller;

    scroller
      .setup({
        step: ".step-text",
        offset: 0.5,
        debug: false,
      })
      .onStepEnter(({ element }) => {
        document.querySelectorAll(".step-text").forEach(el => el.classList.remove("is-active"));
        element.classList.add("is-active");
        const stepId = element.getAttribute("data-step") as StepId;
        if (stepId) setActiveStep(stepId);
      });

    return () => {
      scroller.destroy();
    };
  }, []);

  const steps: { id: StepId; content: JSX.Element }[] = [
    {
      id: "intro",
      content: (
        <>
          <p className="step-label">The Setup</p>
          <p>In 1977, a single watt of solar power cost <strong>$76</strong>. The technology existed. The physics worked. But no one could afford it.</p>
          <p>Solar panels were for satellites, not suburbs.</p>
        </>
      )
    },
    {
      id: "cost-1977",
      content: (
        <>
          <p className="step-label">The Peak</p>
          <p>At $76 per watt, outfitting a typical home with solar in 1977 would have cost over <strong>$1.5 million</strong>. It was a technology for governments and aerospace — not ordinary people.</p>
        </>
      )
    },
    {
      id: "cost-fall",
      content: (
        <>
          <p className="step-label">The Fall</p>
          <p>Then something remarkable happened. The price didn't just drop — it <em>collapsed</em>. By 2023, a watt of solar cost just <strong>$0.20</strong>.</p>
          <p>That's a <strong>99.7% reduction</strong> in 46 years. No other energy technology has come close.</p>
        </>
      )
    },
    {
      id: "learning-curve",
      content: (
        <>
          <p className="step-label">Wright's Law</p>
          <p>This isn't luck. It's <strong>Wright's Law</strong> — the same economic principle that governed aircraft manufacturing. For every doubling of cumulative production, costs fall by a predictable percentage.</p>
          <p>For solar, that rate is about <strong>20%</strong> for every doubling. Like clockwork, for five decades.</p>
        </>
      )
    },
    {
      id: "capacity-growth",
      content: (
        <>
          <p className="step-label">The Scale-Up</p>
          <p>As prices fell, installations exploded. Global solar capacity went from near-zero in 2000 to over <strong>1,600 gigawatts</strong> in 2023 — enough to power the entire United States twice over.</p>
        </>
      )
    },
    {
      id: "country-race",
      content: (
        <>
          <p className="step-label">The Race</p>
          <p>The solar boom is global, but the leaders are clear. <strong>China</strong> alone accounts for nearly half of all installed capacity — and is building faster than the rest of the world combined.</p>
          <p>But the US, EU, and India are accelerating sharply.</p>
        </>
      )
    },
    {
      id: "lcoe-crossover",
      content: (
        <>
          <p className="step-label">The Crossover</p>
          <p>The game-changing moment came around 2016: solar became the <strong>cheapest source of electricity in history</strong>. Today, new solar undercuts every other form of electricity generation — including coal, gas, and nuclear — in most of the world.</p>
        </>
      )
    },
    {
      id: "jobs",
      content: (
        <>
          <p className="step-label">The Human Side</p>
          <p>The solar industry now employs over <strong>4.9 million people</strong> globally — more than coal mining worldwide. In the US alone, solar employs more workers than oil and gas extraction.</p>
        </>
      )
    },
    {
      id: "future",
      content: (
        <>
          <p className="step-label">What Comes Next</p>
          <p>The International Energy Agency projects solar will be the <strong>dominant source of electricity globally by 2050</strong>, generating 40% of all power. The price will fall further. The scale will be staggering.</p>
          <p>The age of solar isn't coming. It's already here.</p>
        </>
      )
    },
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <ReadingProgress />
      <SolarNav />
      <SolarHero />

      {/* Pudding sticky scrollytelling layout */}
      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row gap-0">
          
          {/* Left: scrolling text steps */}
          <div className="lg:w-[42%] lg:pr-12 py-[20vh]">
            {steps.map(step => (
              <div
                key={step.id}
                className="step-text"
                data-step={step.id}
              >
                <div className="step-content">
                  {step.content}
                </div>
              </div>
            ))}
            {/* Spacer at bottom */}
            <div style={{ height: "50vh" }} />
          </div>

          {/* Right: sticky chart */}
          <div className="hidden lg:block lg:w-[58%]">
            <div className="sticky top-0 h-screen flex items-center">
              <StickyChart activeStep={activeStep} />
            </div>
          </div>

          {/* Mobile: chart below each step — simplified single chart */}
          <div className="lg:hidden w-full pb-8">
            <StickyChart activeStep={activeStep} />
          </div>
        </div>
      </div>

      <Methodology />
    </div>
  );
}