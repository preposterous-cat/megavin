"use client";

import { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

type AnimationVariant =
  | "fade-up"
  | "fade-in"
  | "scale-in"
  | "slide-left"
  | "slide-right";

interface AnimateOnScrollProps {
  children: ReactNode;
  variant?: AnimationVariant;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  as?: "div" | "section" | "article" | "span";
}

const variantStyles: Record<AnimationVariant, string> = {
  "fade-up": "translate-y-8 opacity-0",
  "fade-in": "opacity-0",
  "scale-in": "scale-95 opacity-0",
  "slide-left": "-translate-x-12 opacity-0",
  "slide-right": "translate-x-12 opacity-0",
};

const variantVisible: Record<AnimationVariant, string> = {
  "fade-up": "translate-y-0 opacity-100",
  "fade-in": "opacity-100",
  "scale-in": "scale-100 opacity-100",
  "slide-left": "translate-x-0 opacity-100",
  "slide-right": "translate-x-0 opacity-100",
};

export function AnimateOnScroll({
  children,
  variant = "fade-up",
  className,
  delay = 0,
  duration = 500,
  once = true,
  as: Tag = "div",
}: AnimateOnScrollProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ once });

  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-all ease-out will-change-transform",
        variantStyles[variant],
        inView && variantVisible[variant],
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}
