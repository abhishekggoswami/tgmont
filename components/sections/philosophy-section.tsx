"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

const titles = [
  "Learning Through Play.",
  "Built for Little Minds.",
  "Safe. Fun. Bright.",
];

/*
  Real toy images — placed at fixed positions around the panel.
  Each toy enters from a different screen edge (via CSS class),
  then loops with a gentle float/drift animation (floopClass).
  enterDelay staggers the entrance so they don't all arrive together.
*/
const TOY_IMAGES = [
  {
    src:        "/images/toy-pink-tower.png",
    alt:        "Pink Tower",
    // left-center — enters from the left
    x: "3%", y: "15%",
    width: 110, height: 220,
    opacity: 0.55,
    enterClass: "toy-enter-left",
    floopClass: "toy-float-loop",
    enterDelay: "0.1s",
    floopDelay: "1.2s",
    rotate: -6,
  },
  {
    src:        "/images/toy-triangle-box.png",
    alt:        "Triangle Box",
    // top-right — enters from the top
    x: "74%", y: "4%",
    width: 180, height: 160,
    opacity: 0.50,
    enterClass: "toy-enter-top",
    floopClass: "toy-drift-loop",
    enterDelay: "0.35s",
    floopDelay: "1.45s",
    rotate: 8,
  },
  {
    src:        "/images/toy-alphabet-cards.png",
    alt:        "Alphabet Card Box",
    // bottom-left — enters from the bottom
    x: "5%", y: "62%",
    width: 170, height: 150,
    opacity: 0.48,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-float-loop",
    enterDelay: "0.55s",
    floopDelay: "1.65s",
    rotate: -10,
  },
  {
    src:        "/images/toy-geometric-solids.png",
    alt:        "Geometric Solids Box",
    // right-center — enters from the right
    x: "72%", y: "60%",
    width: 200, height: 160,
    opacity: 0.50,
    enterClass: "toy-enter-right",
    floopClass: "toy-drift-loop",
    enterDelay: "0.2s",
    floopDelay: "1.3s",
    rotate: 7,
  },
  // Smaller duplicates fill corners / mid edges
  {
    src:        "/images/toy-pink-tower.png",
    alt:        "Pink Tower small",
    x: "86%", y: "28%",
    width: 65, height: 130,
    opacity: 0.28,
    enterClass: "toy-enter-right",
    floopClass: "toy-float-loop",
    enterDelay: "0.7s",
    floopDelay: "1.8s",
    rotate: 12,
  },
  {
    src:        "/images/toy-triangle-box.png",
    alt:        "Triangle Box small",
    x: "38%", y: "76%",
    width: 110, height: 98,
    opacity: 0.25,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-drift-loop",
    enterDelay: "0.9s",
    floopDelay: "2s",
    rotate: -14,
  },
  {
    src:        "/images/toy-alphabet-cards.png",
    alt:        "Alphabet small",
    x: "56%", y: "3%",
    width: 100, height: 88,
    opacity: 0.22,
    enterClass: "toy-enter-top",
    floopClass: "toy-float-loop",
    enterDelay: "1.1s",
    floopDelay: "2.2s",
    rotate: 5,
  },
  {
    src:        "/images/toy-geometric-solids.png",
    alt:        "Geometric Solids small",
    x: "18%", y: "42%",
    width: 120, height: 96,
    opacity: 0.22,
    enterClass: "toy-enter-left",
    floopClass: "toy-drift-loop",
    enterDelay: "1.3s",
    floopDelay: "2.4s",
    rotate: -8,
  },
  // New toys
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_k7ro8qk7ro8qk7ro-removebg-preview-YvkjzUBwBcb139hyA8GjZHEpkzVsNx.png",
    alt:        "Wooden Tablet Box",
    x: "48%", y: "8%",
    width: 170, height: 140,
    opacity: 0.50,
    enterClass: "toy-enter-top",
    floopClass: "toy-float-loop",
    enterDelay: "0.45s",
    floopDelay: "1.55s",
    rotate: -5,
  },
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_b56lzsb56lzsb56l-removebg-preview-3bKXwscEk5SLIwjOe6kr7OOANlfzVs.png",
    alt:        "Counting Spindle Tray",
    x: "62%", y: "70%",
    width: 185, height: 155,
    opacity: 0.48,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-drift-loop",
    enterDelay: "0.65s",
    floopDelay: "1.75s",
    rotate: 9,
  },
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_ke95h6ke95h6ke95-removebg-preview-QJjiPGeKQRi8FbKtJYgAGnHflyhtBI.png",
    alt:        "Geometric Insets Tray",
    x: "20%", y: "70%",
    width: 195, height: 145,
    opacity: 0.46,
    enterClass: "toy-enter-bottom",
    floopClass: "toy-float-loop",
    enterDelay: "0.80s",
    floopDelay: "1.90s",
    rotate: -12,
  },
  {
    src:        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_vtzwkovtzwkovtzw__1_-removebg-preview-9t28t4rSEK2DbYkUp8teMTYZfFXG57.png",
    alt:        "Colored Disc Box",
    x: "80%", y: "42%",
    width: 175, height: 135,
    opacity: 0.46,
    enterClass: "toy-enter-right",
    floopClass: "toy-drift-loop",
    enterDelay: "0.25s",
    floopDelay: "1.35s",
    rotate: 6,
  },
];

export function PhilosophySection() {
  const sectionRef      = useRef<HTMLDivElement>(null);
  const descriptionRef  = useRef<HTMLDivElement>(null);
  const [titleOpacity, setTitleOpacity]             = useState(0);
  const [descriptionProgress, setDescriptionProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  const updateTransforms = useCallback(() => {
    if (!sectionRef.current) return;

    const rect         = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionHeight = sectionRef.current.offsetHeight;

    const scrollableRange = sectionHeight - windowHeight;
    const scrolled        = -rect.top;
    const progress        = Math.max(0, Math.min(1, scrolled / scrollableRange));

    setTitleOpacity(progress);

    if (descriptionRef.current) {
      const descRect    = descriptionRef.current.getBoundingClientRect();
      const startTrigger = windowHeight * 0.8;
      const endTrigger   = windowHeight * 0.2;

      if (descRect.top < startTrigger && descRect.top > endTrigger - descRect.height) {
        const descProgress = Math.max(
          0,
          Math.min(1, (startTrigger - descRect.top) / (startTrigger - endTrigger))
        );
        setDescriptionProgress(descProgress);
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateTransforms);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTransforms();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateTransforms]);

  return (
    <section id="products" className="bg-background/88">
      {/* ── Scroll-animated sticky panel ── */}
      <div ref={sectionRef} className="relative" style={{ height: "200vh" }}>
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">

          {/* ── Real toy image background ── */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {TOY_IMAGES.map((toy, i) => (
              /*
                Two-layer wrapper trick:
                  Outer div  → entrance animation (runs once, forwards)
                  Inner div  → infinite float/drift loop (starts after entrance)
              */
              <div
                key={i}
                className={toy.enterClass}
                style={{
                  position:       "absolute",
                  left:           toy.x,
                  top:            toy.y,
                  animationDelay: toy.enterDelay,
                  animationFillMode: "both",
                  willChange:     "transform, opacity",
                }}
              >
                <div
                  className={toy.floopClass}
                  style={{
                    animationDelay: toy.floopDelay,
                    transform:      `rotate(${toy.rotate}deg)`,
                  }}
                >
                  <Image
                    src={toy.src}
                    alt={toy.alt}
                    width={toy.width}
                    height={toy.height}
                    style={{ opacity: toy.opacity }}
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* ── Rotating title text ── */}
          <div className="relative w-full max-w-7xl px-4">
            <div className="flex items-center justify-center pointer-events-none" style={{ perspective: "1000px" }}>
              <div className="relative w-full" style={{ transformStyle: "preserve-3d", minHeight: "150px" }}>
                {titles.map((title, index) => {
                  const isLastText   = index === titles.length - 1;
                  const segmentSize  = 1 / titles.length;
                  const startProgress = index * segmentSize;
                  const endProgress   = (index + 1) * segmentSize;

                  let rotateX = 0;
                  let opacity = 0;

                  if (titleOpacity >= startProgress && titleOpacity < endProgress) {
                    const localProgress = (titleOpacity - startProgress) / segmentSize;
                    rotateX = (1 - localProgress) * 90;
                    opacity = localProgress;
                  } else if (titleOpacity >= endProgress) {
                    rotateX = isLastText ? 0 : -90;
                    opacity  = isLastText ? 1 : 0;
                  } else {
                    rotateX = 90;
                    opacity  = 0;
                  }

                  return (
                    <h2
                      key={index}
                      className="absolute inset-0 flex items-center justify-center text-[8vw] sm:text-[7vw] font-medium leading-tight tracking-tighter text-foreground md:text-[6vw] lg:text-[5vw] text-center px-4"
                      style={{
                        transform:              `rotateX(${rotateX}deg) translateZ(0)`,
                        opacity,
                        transformStyle:         "preserve-3d",
                        backfaceVisibility:     "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        willChange:             "transform, opacity",
                        WebkitFontSmoothing:    "antialiased",
                      }}
                    >
                      {title}
                    </h2>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Description with word-reveal ── */}
      <div
        ref={descriptionRef}
        className="px-6 pt-4 pb-8 md:px-12 md:pt-8 md:pb-28 lg:px-20 lg:pt-12 lg:pb-36"
      >
        <div className="text-center">
          <p className="mt-4 leading-relaxed text-foreground/85 text-3xl text-center">
            {(() => {
              const text = "At TG Montessori, we supply premium educational toys and playschool equipment designed to spark curiosity, creativity, and joy in every child. From colorful building blocks to sensory play sets, our products are crafted with safety and learning in mind.";
              const words = text.split(" ");
              // "TG" is index 1, "Montessori," is index 2 — wrap them together
              const elements: React.ReactNode[] = [];
              let i = 0;
              while (i < words.length) {
                const wordProgress = Math.max(0, Math.min(1, descriptionProgress * words.length - i));
                const revealStyle = {
                  opacity:    wordProgress,
                  filter:     `blur(${(1 - wordProgress) * 40}px)`,
                  transition: "opacity 0.3s ease, filter 0.3s ease",
                };

                // Detect the "TG Montessori," two-word span
                if (words[i] === "TG" && words[i + 1]?.startsWith("Montessori")) {
                  const w2Progress = Math.max(0, Math.min(1, descriptionProgress * words.length - (i + 1)));
                  const combinedOpacity = Math.min(wordProgress, w2Progress);
                  elements.push(
                    <span
                      key={i}
                      style={{
                        opacity:    combinedOpacity,
                        filter:     `blur(${(1 - combinedOpacity) * 40}px)`,
                        transition: "opacity 0.3s ease, filter 0.3s ease",
                        display:    "inline",
                      }}
                    >
                      <span className="brand-highlight">TG&nbsp;{words[i + 1]}</span>
                    </span>
                  );
                  elements.push(" ");
                  i += 2;
                } else {
                  elements.push(
                    <span key={i} style={revealStyle}>
                      {words[i]}
                      {i < words.length - 1 ? " " : ""}
                    </span>
                  );
                  i++;
                }
              }
              return elements;
            })()}
          </p>
        </div>
      </div>

      {/* ── Classroom Gallery ── */}
      <ClassroomGallery />
    </section>
  );
}

const CLASSROOM_IMAGES = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_a47q9ca47q9ca47q-iCV4Wxy5iQDVx3b5YGKAfHaxTDc00T.png",
    alt: "Wide modern Montessori classroom with wooden shelves and garden view",
    span: "col-span-2 row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_ehlklvehlklvehlk-nCa7qB3XH53keKeT3DHuajjhxM1cKs.png",
    alt: "Children in uniforms working independently at Montessori tables",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_8d5s0n8d5s0n8d5s-DdEkgYzbRQDC84rK9TyKkMhij3W5sb.png",
    alt: "Educators and children laughing together with colorful wooden toys",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_1fphyt1fphyt1fph-uNWq0UHKgUfWlv8ZWzw5CktYQUGzQf.png",
    alt: "Toddler building the pink tower beside a full Montessori shelf",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_isj03nisj03nisj0-heD4vyCisgNUvx5k94LxbPaU557uTQ.png",
    alt: "Bright mint classroom with rainbow blinds and children on floor mats",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d4i90xd4i90xd4i9-Jubl2ruM2Vofv1i0POyWAscibvZqXd.png",
    alt: "Home-style classroom with children on mats using cylinders and beads",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d53wxsd53wxsd53w-NdXxMz4nvfoglHJYj3ddzGK3bMUyiz.png",
    alt: "Montessori shelf flat-lay with pencil boxes and color cylinders",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_69wsgb69wsgb69ws-lKKoh9QrCsUcjprzX0Mea9oxfkJkyu.png",
    alt: "Clean modern empty Montessori classroom with glass walls and garden",
    span: "col-span-1 row-span-1",
  },
];

function ClassroomGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.08 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="px-4 pb-24 md:px-8 lg:px-12">
      {/* Header */}
      <div
        className="mb-10 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700 mb-3">
          Spaces That Inspire
        </p>
        <h3
          className="text-3xl font-semibold text-foreground text-balance md:text-4xl"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          What a Montessori Environment Could Look Like
        </h3>
        <p className="mt-3 text-base leading-relaxed text-foreground/80 max-w-xl mx-auto font-serif">
          Thoughtfully arranged materials, low open shelves, and child-centered spaces — this is the environment our tools are designed to bring to life.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-3 h-[700px] md:h-[820px]">
        {CLASSROOM_IMAGES.map((img, i) => (
          <div
            key={i}
            className={`relative overflow-hidden rounded-2xl bg-card ${img.span} group h-[150px] md:h-auto`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible
                ? "scale(1) translateY(0)"
                : `scale(0.93) translateY(${i % 2 === 0 ? "40px" : "-40px"})`,
              transition: `opacity 0.65s ease ${i * 0.08}s, transform 0.65s ease ${i * 0.08}s`,
            }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover  transition-transform duration-700 ease-out group-hover:scale-105  ]"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            {/* subtle bottom vignette for legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>
        ))}
      </div>

      {/* Footnote */}
      <p className="mt-5 text-center text-xs text-foreground/50 tracking-wide">
        Illustrative environments — not representations of specific TG Montessori client schools.
      </p>
    </div>
  );
}
