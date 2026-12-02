type Point = { x: number; y: number };
type ArrowProps = { points: readonly [Point, Point, ...Point[]] };

export default function Arrow({ points }: ArrowProps) {
  const end = points[points.length - 1];
  const previous = points[points.length - 2];
  const angle =
    (Math.atan2(end.y - previous.y, end.x - previous.x) * 180) / Math.PI;

  return (
    <svg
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
        stroke="black"
        strokeWidth={2}
      />

      <polygon
        points="0,0 -12,-6 -12,6"
        fill="black"
        transform={`translate(${end.x}, ${end.y}) rotate(${angle})`}
      />
    </svg>
  );
}
