type ArrowDirection = "up-right" | "left" | "right" | "down";

export function ArrowIcon({
  direction = "up-right",
  className,
}: {
  direction?: ArrowDirection;
  className?: string;
}) {
  return (
    <span
      className={className ? `arrow-icon ${className}` : "arrow-icon"}
      data-direction={direction}
      aria-hidden="true"
    />
  );
}

const arrowDirections: Partial<Record<string, ArrowDirection>> = {
  "↗": "up-right",
  "←": "left",
  "→": "right",
  "↓": "down",
};

export function ArrowLabel({ children }: { children: string }) {
  return (
    <>
      {children.split(/([↗←→↓])/).map((part, index) => {
        const direction = arrowDirections[part];
        return direction ? <ArrowIcon key={index} direction={direction} /> : part;
      })}
    </>
  );
}
