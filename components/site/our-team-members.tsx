"use client";

import Image from "next/image";
import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/container";
import { teamMembers } from "@/lib/site-data";
import { Link } from "@/i18n/navigation";

export function OurTeamMembers() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);

  const members = teamMembers;
  const jobTitles = members.map((m) => m.designation);

  const sectionRef = useRef<HTMLDivElement>(null);
  const sectionX = useMotionValue(0);
  const sectionY = useMotionValue(0);
  const springSectionX = useSpring(sectionX, { stiffness: 150, damping: 25 });
  const springSectionY = useSpring(sectionY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    if (reduceMotion || !sectionRef.current) return;
    const handleMove = (e: MouseEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      sectionX.set(((e.clientX - centerX) / rect.width) * 20);
      sectionY.set(((e.clientY - centerY) / rect.height) * 20);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduceMotion, sectionX, sectionY]);

  const transitionClass = reduceMotion ? "duration-0" : "duration-300 ease-out";

  return (
    <section
      id="our-team-members"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-light py-section text-ink sm:py-section"
      style={
        reduceMotion
          ? undefined
          : {
              transform: `translate(${springSectionX}px, ${springSectionY}px)`,
              transition: "transform 0.1s ease-out",
            }
      }
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[100px] opacity-0 sm:opacity-60" />
        <div className="absolute -bottom-40 right-1/2 translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[80px] opacity-0 sm:opacity-40" />
      </div>

      <Container>
        <div className="mx-auto max-w-272 px-6 lg:px-0">
          <h2 className="font-display text-[clamp(2.5rem,8vw,5rem)] text-ink font-bold leading-none tracking-tight mb-12 lg:mb-20">
            Our Team Members
          </h2>
          <div className="space-y-8 lg:space-y-16">
            {members.map((member, index) => (
              <m.div
                key={member.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: reduceMotion ? 0 : 0.6,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                whileHover={{ y: -6 }}
                className="group relative"
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                onTouchStart={() => setActive(index)}
              >
                <div className="flex items-center gap-4 lg:gap-8">
                  <m.div
                    className="relative shrink-0 cursor-pointer"
                    whileHover={{
                      scale: 1.05,
                      rotate: reduceMotion ? 0 : -3,
                      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={64}
                      height={64}
                      priority={index === 0}
                      className="size-14 lg:size-16 rounded-full object-cover border-2 border-border/40 transition-all duration-300 group-hover/avatar:border-accent"
                    />
                    <div
                      className={cn(
                        "absolute inset-0 rounded-full border-2 transition-all duration-500 opacity-0 group-hover:opacity-100",
                        active === index
                          ? "border-accent shadow-[0_0_25px_rgba(198,255,61,0.3)]"
                          : "border-transparent",
                      )}
                    />
                  </m.div>

                  <div className="flex items-center gap-3 lg:gap-4 flex-1 min-w-0">
                    <div
                      className={cn(
                        "name-box relative inline-flex items-center gap-2 px-3 py-1.5 w-40 h-12",
                        "border-2 border-border/50",
                        "transition-all duration-300",
                        "group-hover/name:border-accent/80",
                        active === index
                          ? "border-accent shadow-[0_0_15px_rgba(198,255,61,0.2)]"
                          : "",
                      )}
                    >
                      <span className="dot absolute -top-1 -left-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                      <span className="dot absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                      <span className="dot absolute -bottom-1 -left-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                      <span className="dot absolute -bottom-1 -right-1 w-1.5 h-1.5 rounded-full bg-accent transition-all duration-300 group-hover/name:scale-125" />
                      <span className="name font-medium text-ink tracking-tight text-sm lg:text-base">
                        {member.name}
                      </span>
                    </div>
                    <div className="flex-1 border-l border-border/30 pl-4 lg:pl-6 min-w-0">
                      <m.span
                        whileHover={{ scale: 1.02 }}
                        className={cn(
                          "font-display text-[clamp(1.75rem,5vw,3rem)] leading-none font-bold tracking-tight block",
                          transitionClass,
                          active === index
                            ? "active-text"
                            : "outline-text border-b-2 border-b-dotted border-ink/30 pb-0.5",
                        )}
                      >
                        {jobTitles[index]}
                      </m.span>
                    </div>
                  </div>
                </div>
              </m.div>
            ))}
          </div>

          <div className="mt-20 sm:mt-24 flex justify-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-3 rounded-full border-2 border-accent bg-accent px-8 py-4 font-display font-bold text-background hover:bg-background hover:text-accent transition-all hover:shadow-[0_0_40px_rgba(198,255,61,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Explore All Work →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
