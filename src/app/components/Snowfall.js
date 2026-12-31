"const flakes = Array.from({ length: 30}, (_, index) => ({
  id: index,
  glyph: ["❄", "❅", "❆"][index % 3],
  left: (index * 37 + 11) % 100,
  duration: 11 + ((index * 7) % 13),
  delay: -((index * 5) % 22),
  size: 10 + ((index * 11) % 13),
  opacity: 0.24 + (((index * 17) % 50) / 100),
}));

export default function Snowfall() {
  return (
    <div className=\"hero-snow\" aria-hidden=\"true\">
      {flakes.map((flake) => (
        <span
          className=\"snowflake\"
          key={flake.id}
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
          }}
        >
          {flake.glyph}
        </span>
      ))}
    </div>
  );
}
