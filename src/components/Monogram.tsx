export function Monogram({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "h-8 w-8 text-sm rounded-md",
    md: "h-10 w-10 text-base rounded-lg",
    lg: "h-14 w-14 text-xl rounded-xl",
  };

  return (
    <div
      className={`flex items-center justify-center bg-accent font-display font-bold text-[#0a0a0a] ${sizes[size]}`}
      aria-label="MT Monogram"
    >
      MT
    </div>
  );
}
