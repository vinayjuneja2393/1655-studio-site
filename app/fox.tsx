// The mascot from public/logo.svg, cropped to the head. It enters from the left, so the neck joins whatever sits beside it.
const HEAD = "M229.312 198.475C222.986 187.006 225.242 182.633 217.816 170.559C203.294 146.987 184.316 146.877 173.287 131.723C165.338 120.774 160.359 100.449 176.972 59C163.741 70.029 151.941 77.4554 143.498 82.2686C120.091 95.5802 111.345 94.8923 101.169 107.545C98.6653 110.654 97.3453 112.99 84.0069 130.979C78.3113 138.653 76.8285 140.331 74.4899 142.723C67.7247 149.682 59.6104 154.909 50.1469 156.119C36.5533 157.872 4.70822 150.37 -5.6377 144.427V237.331C1.48485 236.981 7.68608 236.864 12.7399 236.845C32.0753 236.762 64.7809 236.816 75.0952 240.666C89.3136 246.031 86.6736 250.927 97.4012 253.594C114.315 257.802 123.174 245.866 145.781 247.295C154.445 247.845 161.458 249.882 166.052 251.532L206.979 264.54C235.885 273.756 266.169 261.433 282.011 237.312C250.215 226.419 236.189 210.963 229.312 198.475ZM198.755 196.798C195.097 200.675 178.375 199.713 175.569 195.284L160.138 170.887L184.838 176.857C191.246 178.369 202.248 189.62 198.755 196.798Z";
const EYE = "M198.755 196.797C195.097 200.675 178.375 199.712 175.57 195.285L160.138 170.889L184.836 176.857C191.244 178.369 202.246 189.619 198.753 196.797H198.755Z";

/** The empty space around the head in the 326-unit logo is cut off. */
export const FOX_BOX = "0 59 282 209";
export const FOX_RATIO = 282 / 209;

/** The two shapes. The eye shows the colour behind the fox, so it needs that colour. */
export function FoxPaths({ eye = "var(--fox-eye, transparent)", blink }: { eye?: string; blink?: string }) {
  return (
    <>
      <path d={HEAD} fill="currentColor" />
      <path d={EYE} fill={eye} className={blink} />
    </>
  );
}

export function Fox({ className, eye }: { className?: string; eye?: string }) {
  return (
    <svg className={className} viewBox={FOX_BOX} aria-hidden="true" focusable="false">
      <FoxPaths eye={eye} />
    </svg>
  );
}
