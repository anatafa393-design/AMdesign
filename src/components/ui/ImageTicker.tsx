"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import { useScroll, useVelocity, useSpring, useTransform } from "framer-motion";

// ═══ ROW 1 (TOP TICKER): VISUAL IDENTITY SYSTEMS & DESIGN SHOWCASES ═══
const ROW_1 = [
  "/projects/nal-aljazeera/page-1.webp",
  "/projects/rawasi/page-1.webp",
  "/projects/trendana/page-1.webp",
  "/project-2-cover.jpg",
  "/projects/nal-aljazeera/page-8.webp",
  "/projects/trendana/page-10.webp",
  "/project-1-cover.jpg",
  "/projects/rawasi/page-6.webp",
  "/projects/project-3/Artboard 1@4x-100.jpg",
  "/projects/nal-aljazeera/page-2.webp",
  "/projects/trendana/page-18.webp",
  "/projects/project-1/Artboard 2@4x-100.jpg",
  "/projects/project-2/Artboard 1@4x-100.jpg",
  "/projects/rawasi/page-8.webp",
];

// ═══ ROW 2 (BOTTOM TICKER): COMPANY PROFILE 3D DESK & PRESENTATION MOCKUPS ═══
const ROW_2 = [
  "/projects/sinwan/cover.webp",
  "/projects/tamkeen/cover.webp",
  "/projects/tadaruk/cover.webp",
  "/projects/madar-energy/cover.webp",
  "/projects/aroos-albahar/cover.webp",
  "/projects/alboshra/cover.webp",
  "/projects/atyaf-albayad/cover.webp",
  "/projects/core-business-profile/cover.webp",
  "/projects/sinwan/mockup-2.webp",
  "/projects/tamkeen/mockup-2.webp",
  "/projects/tadaruk/mockup-2.webp",
  "/projects/madar-energy/mockup-2.webp",
  "/projects/aroos-albahar/mockup-2.webp",
  "/projects/tamkeen/mockup-3.webp",
  "/projects/sinwan/mockup-3.webp",
  "/projects/madar-energy/mockup-3.webp",
];

function TickerRow({
  images,
  reverse = false,
  baseSpeed = 0.04,
  aspectRatio = "4/3",
  itemWidth = "clamp(160px, 40vw, 260px)",
}: {
  images: string[];
  reverse?: boolean;
  baseSpeed?: number;
  aspectRatio?: string;
  itemWidth?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);

  // Framer Motion hooks for page scroll integration
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  // Transform vertical scroll velocity into a horizontal speed boost
  const speedBoost = useTransform(smoothVelocity, [-1000, 0, 1000], [0.15, 0, 0.15], {
    clamp: false,
  });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationFrameId: number;
    let lastTime = performance.now();
    let exactX = 0;

    let isDragging = false;
    let dragVelocity = 0; // pixels per ms
    let lastDragX = 0;
    let lastDragTime = 0;

    const handleDragStart = (x: number) => {
      isDragging = true;
      lastDragX = x;
      lastDragTime = performance.now();
      dragVelocity = 0;
      track.style.cursor = "grabbing";
    };

    const handleDragMove = (x: number) => {
      if (!isDragging) return;
      const now = performance.now();
      const dt = Math.max(now - lastDragTime, 1);
      const dx = x - lastDragX; // positive if mouse moved right

      dragVelocity = dx / dt;
      lastDragX = x;
      lastDragTime = now;

      // Moving mouse left (dx < 0) should increase exactX (scroll track left)
      exactX -= dx;
    };

    const handleDragEnd = () => {
      isDragging = false;
      track.style.cursor = "grab";
    };

    // Touch events
    const onTouchStart = (e: TouchEvent) => handleDragStart(e.touches[0].clientX);
    const onTouchMove = (e: TouchEvent) => handleDragMove(e.touches[0].clientX);
    const onTouchEnd = () => handleDragEnd();

    // Mouse events
    const onMouseDown = (e: MouseEvent) => handleDragStart(e.clientX);
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) handleDragMove(e.clientX);
    };
    const onMouseUp = () => handleDragEnd();
    const onMouseLeave = () => {
      if (isDragging) handleDragEnd();
    };

    track.addEventListener("touchstart", onTouchStart, { passive: true });
    track.addEventListener("touchmove", onTouchMove, { passive: true });
    track.addEventListener("touchend", onTouchEnd);
    track.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    track.addEventListener("mouseleave", onMouseLeave);

    // Initial setup for reverse
    setTimeout(() => {
      if (reverse && track) exactX = track.scrollWidth / 2;
    }, 100);

    const scroll = (currentTime: number) => {
      const delta = currentTime - lastTime;
      lastTime = currentTime;

      // Ensure halfWidth is dynamically accurate
      const currentHalfWidth = track.scrollWidth / 2;

      if (!isDragging) {
        if (Math.abs(dragVelocity) > 0.01) {
          // Physics momentum friction
          const friction = Math.pow(0.95, delta / 16);
          exactX -= dragVelocity * delta;
          dragVelocity *= friction;
        } else {
          // Normal auto scroll
          const currentBoost = speedBoost.get();
          const speed = baseSpeed + currentBoost;
          const moveDelta = reverse ? -speed * delta : speed * delta;

          if (!isHovered.current) {
            exactX += moveDelta;
          } else {
            // Apply only the scroll boost if hovered
            exactX += reverse ? -currentBoost * delta : currentBoost * delta;
          }
        }
      }

      // Loop teleportation
      if (currentHalfWidth > 0) {
        if (exactX >= currentHalfWidth) {
          exactX -= currentHalfWidth;
        } else if (exactX <= 0) {
          exactX += currentHalfWidth;
        }
      }

      // Apply sub-pixel translation for buttery smooth animation
      track.style.transform = `translate3d(${-exactX}px, 0, 0)`;
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationFrameId);
      track.removeEventListener("touchstart", onTouchStart);
      track.removeEventListener("touchmove", onTouchMove);
      track.removeEventListener("touchend", onTouchEnd);
      track.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      track.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [reverse, baseSpeed, speedBoost]);

  // Duplicate for seamless infinite loop
  const items = [...images, ...images];

  return (
    <div 
      className="w-full overflow-hidden touch-pan-y" 
      ref={containerRef} 
      dir="ltr" 
      style={{ direction: "ltr" }}
    >
      <div
        ref={trackRef}
        className="flex gap-4 w-max cursor-grab active:cursor-grabbing"
        onMouseEnter={() => (isHovered.current = true)}
        onMouseLeave={() => (isHovered.current = false)}
        style={{ willChange: "transform", direction: "ltr" }}
      >
        {items.map((src, i) => (
          <div
            key={i}
            className="relative flex-shrink-0 rounded-2xl overflow-hidden border border-white/10 shadow-xl shadow-black/50 pointer-events-none transition-transform duration-300"
            style={{ width: itemWidth, aspectRatio }}
          >
            <Image
              src={src}
              alt={`Portfolio showcase ${i + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 220px, 340px"
              quality={80}
              loading="lazy"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ImageTicker() {
  return (
    <div 
      className="relative w-full py-8 flex flex-col gap-4 md:gap-6 overflow-hidden" 
      dir="ltr" 
      style={{ direction: "ltr" }}
    >
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-r from-[#050505] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 md:w-32 z-10 bg-gradient-to-l from-[#050505] to-transparent" />

      {/* Row 1: Left → Right (Visual Identity Systems & Brand Showcases) */}
      <TickerRow 
        images={ROW_1} 
        aspectRatio="4/3" 
        itemWidth="clamp(160px, 38vw, 260px)" 
      />

      {/* Row 2: Right → Left (Company Profile 3D Desk & Presentation Mockups) */}
      <TickerRow 
        images={ROW_2} 
        reverse 
        aspectRatio="16/10" 
        itemWidth="clamp(220px, 48vw, 340px)" 
      />
    </div>
  );
}
