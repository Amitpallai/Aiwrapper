import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/utils/cn";

export function Button({
  className,
  asChild,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      className={cn("inline-flex items-center rounded-md bg-black px-4 py-2 text-white dark:bg-white dark:text-black", className)}
      {...props}
    />
  );
}
