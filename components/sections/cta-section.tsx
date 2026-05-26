"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-background via-white/50 to-background"
      aria-label="Get in touch"
    >
      {/* Animated background Montessori toys - isolated PNGs with blur */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Pink Tower - top left */}
        <Image
          src="/images/toy-pink-tower.png"
          alt=""
          width={80}
          height={140}
          className="absolute top-8 left-6 opacity-50"
          style={{
            filter: "blur(2px)",
            animation: "toy-enter-left 1.1s cubic-bezier(.22,.68,0,1.2) forwards, toy-img-float 7s ease-in-out 1.1s infinite",
          }}
        />

        {/* Alphabet Cards - top right */}
        <Image
          src="/images/toy-alphabet-cards.png"
          alt=""
          width={110}
          height={90}
          className="absolute top-10 right-8 opacity-45"
          style={{
            filter: "blur(2.5px)",
            animation: "toy-enter-right 1.1s cubic-bezier(.22,.68,0,1.2) forwards, toy-img-drift 10s ease-in-out 1.1s infinite",
          }}
        />

        {/* Triangle Box - bottom left */}
        <Image
          src="/images/toy-triangle-box.png"
          alt=""
          width={100}
          height={80}
          className="absolute bottom-20 left-12 opacity-45"
          style={{
            filter: "blur(2px)",
            animation: "toy-enter-left 1.1s cubic-bezier(.22,.68,0,1.2) 0.3s forwards, toy-img-drift 11s ease-in-out 1.4s infinite",
          }}
        />

        {/* Geometric Solids - bottom right */}
        <Image
          src="/images/toy-geometric-solids.png"
          alt=""
          width={110}
          height={90}
          className="absolute bottom-16 right-12 opacity-50"
          style={{
            filter: "blur(2px)",
            animation: "toy-enter-bottom 1.1s cubic-bezier(.22,.68,0,1.2) 0.2s forwards, toy-img-float 8s ease-in-out 1.3s infinite",
          }}
        />

        {/* Pink Tower small - middle right */}
        <Image
          src="/images/toy-pink-tower.png"
          alt=""
          width={55}
          height={95}
          className="absolute top-1/3 right-1/5 opacity-35"
          style={{
            filter: "blur(3px)",
            animation: "toy-enter-top 1.1s cubic-bezier(.22,.68,0,1.2) 0.4s forwards, toy-img-float 9s ease-in-out 1.5s infinite",
          }}
        />

        {/* Additional toys for more density */}
        
        {/* Triangle Box - top center */}
        <Image
          src="/images/toy-triangle-box.png"
          alt=""
          width={70}
          height={55}
          className="absolute top-16 left-1/3 opacity-30"
          style={{
            filter: "blur(3.5px)",
            animation: "toy-enter-top 1.1s cubic-bezier(.22,.68,0,1.2) 0.5s forwards, toy-img-drift 12s ease-in-out 1.6s infinite",
          }}
        />

        {/* Alphabet Cards - middle left */}
        <Image
          src="/images/toy-alphabet-cards.png"
          alt=""
          width={80}
          height={65}
          className="absolute top-1/2 left-4 opacity-30"
          style={{
            filter: "blur(3px)",
            animation: "toy-enter-left 1.1s cubic-bezier(.22,.68,0,1.2) 0.6s forwards, toy-img-float 10s ease-in-out 1.7s infinite",
          }}
        />

        {/* Geometric Solids - top right far */}
        <Image
          src="/images/toy-geometric-solids.png"
          alt=""
          width={75}
          height={60}
          className="absolute top-6 right-1/3 opacity-25"
          style={{
            filter: "blur(4px)",
            animation: "toy-enter-top 1.1s cubic-bezier(.22,.68,0,1.2) 0.7s forwards, toy-img-drift 13s ease-in-out 1.8s infinite",
          }}
        />

        {/* Pink Tower - bottom center */}
        <Image
          src="/images/toy-pink-tower.png"
          alt=""
          width={60}
          height={105}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-30"
          style={{
            filter: "blur(3px)",
            animation: "toy-enter-bottom 1.1s cubic-bezier(.22,.68,0,1.2) 0.8s forwards, toy-img-float 11s ease-in-out 1.9s infinite",
          }}
        />

        {/* Triangle Box - right side middle */}
        <Image
          src="/images/toy-triangle-box.png"
          alt=""
          width={65}
          height={50}
          className="absolute top-2/3 right-6 opacity-35"
          style={{
            filter: "blur(2.5px)",
            animation: "toy-enter-right 1.1s cubic-bezier(.22,.68,0,1.2) 0.9s forwards, toy-img-drift 9s ease-in-out 2s infinite",
          }}
        />

        {/* Alphabet Cards - bottom left corner */}
        <Image
          src="/images/toy-alphabet-cards.png"
          alt=""
          width={70}
          height={55}
          className="absolute bottom-28 left-1/4 opacity-25"
          style={{
            filter: "blur(4px)",
            animation: "toy-enter-left 1.1s cubic-bezier(.22,.68,0,1.2) 1s forwards, toy-img-float 14s ease-in-out 2.1s infinite",
          }}
        />

        {/* Geometric Solids - left side */}
        <Image
          src="/images/toy-geometric-solids.png"
          alt=""
          width={85}
          height={70}
          className="absolute top-1/4 left-20 opacity-28"
          style={{
            filter: "blur(3.5px)",
            animation: "toy-enter-left 1.1s cubic-bezier(.22,.68,0,1.2) 1.1s forwards, toy-img-drift 10s ease-in-out 2.2s infinite",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 md:px-12 lg:px-20 lg:py-32 relative z-10">
        
        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr] items-center">

          {/* Left column — blurred image background with overlay */}
          <div
            className="relative h-80 md:h-96 lg:h-[500px] overflow-hidden rounded-2xl"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-40px)",
              transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
            }}
          >
            {/* Background image — clear and unblurred */}
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_d53wxsd53wxsd53w-bZBTYkqWNQtwrpTk7YqFWIv0HYaGWh.png"
              alt="Montessori classroom with wooden learning materials"
              fill
              className="object-cover"
              style={{
                filter: "brightness(1) contrast(1.05)",
              }}
            />

            {/* Soft overlay gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(135deg, rgba(240,232,216,0.08) 0%, rgba(200,135,58,0.05) 100%)",
              }}
            />

            {/* Accent element */}
            <div
              className="absolute bottom-6 left-6 w-24 h-24 rounded-full"
              style={{
                background: "radial-gradient(circle at 30% 30%, rgba(200,135,58,0.3), rgba(200,135,58,0.05))",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(200,135,58,0.2)",
              }}
            />
          </div>

          {/* Right column — CTA content */}
          <div
            className="flex flex-col justify-center"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s",
            }}
          >
            {/* Eyebrow */}
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-amber-700 font-sans font-semibold">
              Get In Touch
            </p>

            {/* Main heading */}
            <h2
              className="mb-6 text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-foreground"
              style={{ lineHeight: 1.15 }}
            >
              Let&apos;s Talk
            </h2>

            {/* Description */}
            <p className="mb-8 text-base md:text-lg leading-relaxed text-foreground/75 max-w-md">
              Whether you&apos;re a school administrator, educator, or parent, we&apos;d love to discuss how TG Montessori materials can transform learning experiences. Reach out today.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-7 py-3 text-sm font-semibold transition-all hover:gap-3 hover:shadow-lg hover:scale-105 font-sans"
              >
                Contact Us
                <ArrowUpRight size={16} />
              </Link>

              <Link
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white/40 backdrop-blur-sm text-foreground px-7 py-3 text-sm font-semibold transition-all hover:bg-white/60 hover:border-foreground/40 font-sans"
              >
                Learn More
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Contact info snippet */}
            <div
              className="mt-12 pt-8 border-t border-border/40"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s",
              }}
            >
              <p className="text-xs uppercase tracking-[0.25em] text-amber-700 font-sans font-semibold mb-2">
                Reach Out
              </p>
              <p className="text-sm text-foreground font-sans">
                Email:{" "}
                <a
                  href="mailto:tgmontessori@gmail.com"
                  className="font-semibold text-amber-700 hover:text-amber-900 transition-colors"
                >
                  tgmontessori@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
