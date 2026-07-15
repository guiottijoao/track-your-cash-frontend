import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        default: "",
        outline:
          "border-border bg-background hover:border-ring/50 dark:border-input dark:bg-input/30 dark:hover:border-ring/50",
        glass:
          "border-white/10 bg-white/5 backdrop-blur-2xl backdrop-saturate-125 shadow-[inset_0_1px_0_rgba(255,255,255,.06)] placeholder:text-white/30 hover:bg-white/8 focus-visible:border-white/20 focus-visible:bg-white/10 dark:bg-white/5 dark:hover:bg-white/8",
      },
      size: {
        default: "h-8 px-2.5 py-1 text-base md:text-sm",
        sm: "h-7 rounded-[min(var(--radius-md),12px)] px-2 text-[0.8rem]",
        md: "h-9 px-3 py-1.5 text-base",
        lg: "h-12 px-3 py-1.5 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type InputProps = Omit<React.ComponentProps<typeof InputPrimitive>, "size"> &
  VariantProps<typeof inputVariants> & {
    inputSize?: React.ComponentProps<typeof InputPrimitive>["size"];
  };

function Input({
  className,
  variant = "default",
  size = "default",
  inputSize,
  type,
  ...props
}: InputProps) {
  return (
    <InputPrimitive
      type={type}
      size={inputSize}
      data-slot="input"
      className={cn(inputVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Input };
