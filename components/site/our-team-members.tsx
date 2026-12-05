"use client";

import Image from "next/image";
import {
  m,
  useReducedMotion,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/container";
import { teamMembers } from "@/lib/site-data";

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: "spring", stiffness: 340, damping: 26, mass: 0.8 } as const;

export function OurTeamMembers() {
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();
  const [active, setActive] = useState(0);

  const members = teamMembers;
  const jobTitles = members.map((m) => m.designation);

  const transitionClass = reduceMotion ? "duration-0" : "duration-300 ease-out";

  const handleEnter = useCallback((i: number) => setActive(i), []);
  const handleLeave = useCallback(() => setActive(0), []);

  return (
    <section id="our-team-members" className="relative isolate overflow-hidden bg-light py-section text-ink sm:py-section">
      <Container>
        <div className="mx-auto max-w-272 px-6 lg:px-0">
          <m.h2
            data-reveal
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease }}
            className="mb-12 font-display text-[clamp(2.5rem,8vw,5rem)] font-bold leading-none tracking-tight text-ink lg:mb-20"
          >
            Our Team Members
          </m.h2>
          <div className="space-y-8 lg:space-y-16">
            {members.map((member, index) => {
              const isActive = active === index;
              return (
                <m.div
                  key={member.id}
                  data-reveal
                  initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.94 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : Math.min(index * 0.05, 0.25),
                    ease,
                  }}
                  whileHover={
                    reduceMotion || isActive
                      ? undefined
                      : { y: -4, scale: 1.005, transition: spring }
                  }
                  whileTap={reduceMotion ? undefined : { scale: 0.99, transition: spring }}
                  className="flex items-center gap-4 lg:gap-8"
                  onMouseEnter={() => handleEnter(index)}
                  onMouseLeave={handleLeave}
                  onTouchStart={() => handleEnter(index)}
                  onBlur={handleLeave}
                  onClick={() => {
                    handleEnter(index);
                    if (lenis) {
                      lenis.scrollTo(`#member-${member.id}`, {
                        offset: -100,
                        duration: 0.8,
                      });
                    }
                  }}
                >
                  <m.div
                    id={`member-${member.id}`}
                    whileHover={
                      reduceMotion || isActive
                        ? undefined
                        : { scale: 1.12, rotate: 4 }
                    }
                    whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                    transition={spring}
                    className="relative shrink-0"
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={64}
                      height={64}
                      priority={index === 0}
                      className="size-14 lg:size-16 rounded-full object-cover border-2 border-border/40 transition-all duration-300 group-hover/avatar:border-accent"
                    />
                  </m.div>

                  <div className="flex items-center gap-3 lg:gap-4">
                    <m.div
                      whileHover={
                        reduceMotion || isActive
                          ? undefined
                          : { scale: 1.03 }
                      }
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      transition={spring}
                      className={cn(
                        "name-box relative inline-flex items-center gap-2 px-3 py-1.5 w-40 h-12",
                        "border-1 border-border/50",
                        "transition-all duration-300",
                        "group-hover/name:border-accent/80",
                        isActive
                          ? "border-accent shadow-[0_0_15px_rgba(198,255,61,0.2)] pulse-glow"
                          : ""
                      )}
                    >
                      <span
                        className={cn(
                          "dot absolute -top-1 -left-1 w-1.5 h-1.5 rounded-full bg-black transition-all duration-300 group-hover/name:scale-125",
                          isActive ? "dot-dance" : ""
                        )}
                      />
                      <span
                        className={cn(
                          "dot absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full bg-black transition-all duration-300 group-hover/name:scale-125",
                          isActive ? "dot-dance" : ""
                        )}
                      />
                      <span
                        className={cn(
                          "dot absolute -bottom-1 -left-1 w-1.5 h-1.5 rounded-full bg-black transition-all duration-300 group-hover/name:scale-125",
                          isActive ? "dot-dance" : ""
                        )}
                      />
                      <span
                        className={cn(
                          "dot absolute -bottom-1 -right-1 w-1.5 h-1.5 rounded-full bg-black transition-all duration-300 group-hover/name:scale-125",
                          isActive ? "dot-dance" : ""
                        )}
                      />
                      <span className="name font-medium text-ink tracking-tight text-sm lg:text-base">
                        {member.name}
                      </span>
                    </m.div>
                    <div className="flex-1 border-l border-border/30 pl-4 lg:pl-6">
                      <span
                        className={cn(
                          "font-display text-[clamp(1.75rem,5vw,3rem)] leading-none font-bold tracking-tight block",
                          transitionClass,
                          active === index ? "active-text" : "outline-text border-b-2 border-b-dotted border-ink/30 pb-0.5"
                        )}
                      >
                        {jobTitles[index]}
                      </span>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>
      </Container>
      <style jsx>{`
        .pulse-glow {
          animation: pulse-glow 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        @keyframes pulse-glow {
          0%,
          100% {
            box-shadow: 0 0 0 rgba(198, 255, 61, 0.2);
          }
          50% {
            box-shadow: 0 0 22px rgba(198, 255, 61, 0.4);
          }
        }
        .dot-dance {
          animation: dot-dance 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        @keyframes dot-dance {
          0%,
          100% {
            transform: scale(1);
            opacity: 1;
          }
          40% {
            transform: scale(1.5);
            opacity: 0.9;
          }
          60% {
            transform: scale(0.85);
            opacity: 0.7;
          }
        }
        .name-box:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}
