// src/components/ui/hero-parallax.tsx

"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  MotionValue,
} from "motion/react";
import { Sparkles, ArrowUpRight } from "lucide-react";

// Magnetic effect hook
const useMagnetic = (strength: number = 0.1) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;
      x.set(deltaX);
      y.set(deltaY);
    },
    [strength, x, y],
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { ref, springX, springY, handleMouseMove, handleMouseLeave };
};

export const HeroParallax = ({
  products,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // const [minHeight, setMinHeight] = useState<string>("150vh");

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig,
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig,
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig,
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.5], [0.5, 1]),
    springConfig,
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig,
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 200]),
    springConfig,
  );

  // useEffect(() => {
  //   const updateHeight = () => {
  //     const vw = window.innerWidth;
  //     const height = vw < 768 ? 2000 : 2247;
  //     setMinHeight(`${height}px`);
  //   };

  //   updateHeight();
  //   window.addEventListener("resize", updateHeight);

  //   return () => window.removeEventListener("resize", updateHeight);
  // }, []);

  return (
    <div
      ref={ref}
      className="-mt-20 md:-mt-24 pb-60 relative overflow-hidden antialiased flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
      // style={{ minHeight }}
    >
      <Header />

      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="relative z-10"
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-20 space-x-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 w-full relative z-20 min-h-dvh flex flex-col justify-center pt-32 md:pt-40">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`
    hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full
    backdrop-blur-xl max-w-fit mb-8
    shadow-[0_8px_32px_rgba(0,0,0,0.3)]
    transition-all duration-300
    border border-line bg-surface
  `}
      >
        <div className="p-1.5 rounded-full bg-fuchsia-500/10">
          <Sparkles className="w-3.5 h-3.5 text-fuchsia-500" />
        </div>
        <span
          className={`
      text-xs font-medium uppercase tracking-wide
      transition-colors duration-300
      text-muted
    `}
        >
          Creative Developer & Designer
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`
          text-3xl sm:text-5xl md:text-6xl font-bold
          flex flex-col gap-2 md:gap-4
          transition-colors duration-300
          text-fg
        `}
      >
        <span>Designing Bold Brands Building Modern Websites</span>
        {/* <span className="flex items-center gap-4">
          <span className="bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
            &
          </span>{" "}
          Building Modern Websites
        </span> */}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`
          max-w-2xl text-base md:text-xl mt-8 leading-relaxed
          transition-colors duration-300
          text-muted
        `}
      >
        Pixel-perfect design meets production-ready code.{" "}
        <span
          className={`font-medium transition-colors duration-300 text-fg`}
        >
          Shopify expert, full-stack developer, and visual creator.
        </span>
      </motion.p>

      {/* CTA Buttons */}
      <motion.div className="flex flex-wrap gap-4 mt-10">
        {/* Primary - solid button stays similar */}
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={`
      inline-flex items-center gap-2 px-6 py-3 rounded-full
      font-medium text-sm
      transition-all duration-300
      bg-blue-600 text-white shadow-lg hover:bg-blue-700
    `}
        >
          Let&apos;s Talk
          <ArrowUpRight className="w-4 h-4" />
        </motion.a>

        {/* Secondary - glass style */}
        <motion.a
          href="/projects"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          className={`
      inline-flex items-center gap-2 px-6 py-3 rounded-full
      backdrop-blur-xl
      font-medium text-sm
      shadow-[0_8px_32px_rgba(0,0,0,0.3)]
      transition-all duration-300
      border border-control bg-surface text-fg hover:border-accent
    `}
        >
          View Projects
        </motion.a>
      </motion.div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
}) => {
  const { ref, springX, springY, handleMouseMove, handleMouseLeave } =
    useMagnetic(0.03);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      key={product.title}
      className="group/product h-80 sm:h-96 w-[20rem] sm:w-[30rem] relative shrink-0"
    >
      <motion.div
        style={{ x: springX, y: springY }}
        className="relative h-full w-full"
      >
        <a
          href={product.link}
          className={`
            relative block h-full w-full overflow-hidden rounded-2xl
            border border-line bg-surface
          `}
        >
          {/* Image */}
          <img
            src={product.thumbnail}
            height="600"
            width="600"
            className="object-cover object-center absolute h-full w-full inset-0"
            alt={product.title}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black via-black/80 to-transparent opacity-0 transition-opacity duration-500 group-hover/product:opacity-100 group-focus-within/product:opacity-100"
          />

          <h2 className="absolute inset-x-5 bottom-5 translate-y-2 text-lg font-semibold text-blue-600 opacity-0 transition-[opacity,translate] duration-500 group-hover/product:translate-y-0 group-hover/product:opacity-100 group-focus-within/product:translate-y-0 group-focus-within/product:opacity-100">
            {product.title}
          </h2>
        </a>
      </motion.div>
    </motion.div>
  );
};

export default HeroParallax;
