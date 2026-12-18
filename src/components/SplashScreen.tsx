import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SplashScreen({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"welcome" | "leaving" | "ready">("welcome");

  useEffect(() => {
    if (phase !== "welcome") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setPhase("leaving"), reducedMotion ? 400 : 3200);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "leaving") return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setPhase("ready"), reducedMotion ? 0 : 400);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return (
    <>
      <div hidden={phase === "welcome"} aria-hidden={phase !== "ready" ? true : undefined}>
        {children}
      </div>
      {phase !== "ready" && (
        <section
          aria-label="Welcome to BabyName AI"
          className={`launch-screen fixed inset-0 z-[100] flex min-h-dvh flex-col items-center justify-center bg-background px-6 text-center ${phase === "leaving" ? "launch-screen-leaving" : ""}`}
        >
          <div className="launch-brand flex w-full max-w-sm flex-col items-center">
            <img
              src="/icons/brand-mark.png?v=celestial-b"
              alt="BabyName AI golden B logo"
              width={144}
              height={144}
              className="mb-8 h-36 w-36 rounded-[20%] object-contain"
              loading="eager"
            />
            <p className="mb-4 text-xs font-medium uppercase tracking-normal text-muted-foreground">A name. A story. A beginning.</p>
            <h1 className="font-serif text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
              Baby<span className="text-primary">Name</span> <span className="italic">AI</span>
            </h1>
            <p className="mt-5 max-w-[17rem] font-serif text-lg leading-relaxed text-muted-foreground">
              Meaningful names,<br />discovered together.
            </p>
            <div className="mt-10 h-px w-16 bg-primary/50" aria-hidden="true" />
          </div>
          <Button
            variant="ghost"
            className="launch-continue absolute bottom-[max(2rem,env(safe-area-inset-bottom))] text-muted-foreground"
            onClick={() => setPhase("ready")}
          >
            Continue <ArrowRight className="h-4 w-4" />
          </Button>
        </section>
      )}
    </>
  );
}