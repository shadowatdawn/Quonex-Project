type Point = { x: number; y: number };
type ArrowProps = { points: readonly [Point, Point, ...Point[]] };

export default function Arrow({ points }: ArrowProps) {
  const end = points[points.length - 1];
  const previous = points[points.length - 2];
  const angle =
    (Math.atan2(end.y - previous.y, end.x - previous.x) * 180) / Math.PI;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      <polyline
        points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
      />

      <polygon
        points="0,0 -6,-3 -6,3"
        fill="currentColor"
        transform={`translate(${end.x}, ${end.y}) rotate(${angle})`}
      />
    </svg>
  );
}
