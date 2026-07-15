import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        glass:
          "relative isolate overflow-hidden border-white/10 bg-[var(--button-bg,rgba(0,0,0,.12))] text-foreground backdrop-blur-2xl backdrop-saturate-125 shadow-[inset_0_1px_0_rgba(255,255,255,.18),inset_0_-1px_0_rgba(255,255,255,.04),inset_1px_0_0_rgba(255,255,255,.03),inset_-1px_0_0_rgba(255,255,255,.03)] hover:bg-[var(--button-bg-hover,rgba(0,0,0,.18))] active:bg-[var(--button-bg-active,rgba(0,0,0,.22))] before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:opacity-80 before:content-[''] before:[background:radial-gradient(circle_at_top_left,rgba(255,255,255,.10),transparent_15%),radial-gradient(circle_at_top_right,rgba(255,255,255,.06),transparent_15%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,.04),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,.08),transparent_30%)] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] after:[background:linear-gradient(180deg,rgba(255,255,255,.025),rgba(255,255,255,0)_45%)]",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonStyle = ButtonPrimitive.Props["style"];

function mergeButtonStyle(
  baseStyle: ButtonStyle,
  extraStyle?: CSSProperties,
): ButtonStyle {
  if (!extraStyle) {
    return baseStyle;
  }

  if (typeof baseStyle === "function") {
    return (state) => ({
      ...baseStyle(state),
      ...extraStyle,
    });
  }

  return {
    ...(baseStyle ?? {}),
    ...extraStyle,
  } as CSSProperties;
}

function Button({
  className,
  variant = "default",
  size = "default",
  backgroundColor,
  style,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    backgroundColor?: string;
  }) {
  const mergedStyle =
    variant === "glass" && backgroundColor
      ? mergeButtonStyle(style, {
          ["--button-bg" as never]: `color-mix(in oklch, ${backgroundColor} 22%, transparent)`,
          ["--button-bg-hover" as never]: `color-mix(in oklch, ${backgroundColor} 30%, transparent)`,
          ["--button-bg-active" as never]: `color-mix(in oklch, ${backgroundColor} 38%, transparent)`,
        })
      : backgroundColor
        ? mergeButtonStyle(style, { backgroundColor })
        : style;

  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      style={mergedStyle}
      {...props}
    />
  );
}

export { Button, buttonVariants };
