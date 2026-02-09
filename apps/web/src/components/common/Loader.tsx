import "./loader.css";

type LoaderSize = "sm" | "md" | "lg";

interface LoaderProps {
  size?: LoaderSize;
  glow?: boolean;
}

export function Loader({ size = "md", glow = false }: LoaderProps) {
  return (
    <div className="loader-container">
      <div className={`loader loader-${size} ${glow ? "glow" : ""}`} />
    </div>
  );
}
