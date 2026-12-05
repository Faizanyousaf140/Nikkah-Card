"use client";

import { useEffect, useRef, type ReactNode } from "react";

const soundTriggers = ["mousedown", "pointerup", "touchend", "click", "keydown"];

type InvitationEntranceProps = {
  children: ReactNode;
  title: string;
  groom: string;
  bride: string;
  openLabel: string;
  scrollLabel: string;
  soundSrc: string;
};

export default function InvitationEntrance({ children, title, groom, bride, openLabel, scrollLabel, soundSrc }: InvitationEntranceProps) {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const targets = stageRef.current?.querySelectorAll("[data-scroll-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("has-entered");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -9% 0px" });
    targets?.forEach((target) => observer.observe(target));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const audio = new Audio(soundSrc);

    function playSound() {
      if (audio.ended) return;
      void audio.play().catch(() => {});
    }

    function playAfterInteraction(event: Event) {
      if (event.isTrusted) playSound();
    }

    function removeFallback() {
      for (const event of soundTriggers) {
        window.removeEventListener(event, playAfterInteraction, true);
      }
    }

    // A scratch or swipe can end without firing a click.
    for (const event of soundTriggers) {
      window.addEventListener(event, playAfterInteraction, { capture: true, passive: true });
    }
    audio.addEventListener("playing", removeFallback, { once: true });
    playSound();

    return () => {
      removeFallback();
      audio.removeEventListener("playing", removeFallback);
      audio.pause();
    };
  }, [soundSrc]);

  return (
    <main className="invitation-stage" ref={stageRef}>
      <section className="welcome-scene" aria-labelledby="welcome-heading">
        <div className="welcome-content">
          <p className="small-heading welcome-kicker">{title}</p>
          <h1 className="welcome-names" id="welcome-heading">
            <span>{groom}</span>{" "}
            <span className="welcome-ampersand">&amp;</span>{" "}
            <span>{bride}</span>
          </h1>
          <a className="welcome-envelope" href="#invitation" aria-label={openLabel}>
            <span className="envelope-pocket" aria-hidden="true" />
            <span className="envelope-flap" aria-hidden="true" />
            <span className="envelope-seal" aria-hidden="true"><span className="geometric-star" /></span>
          </a>
          <a className="welcome-scroll" href="#invitation">{scrollLabel}<span className="scroll-chevron" aria-hidden="true" /></a>
        </div>
      </section>
      <div className="card-presentation">
        {children}
      </div>
    </main>
  );
}
