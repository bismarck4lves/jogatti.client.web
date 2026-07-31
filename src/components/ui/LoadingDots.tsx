import { colors } from "theme";

interface Props {
  size?: number;
  color?: string;
}

export default function LoadingDots({ size = 24, color = colors.accent }: Props) {
  return (
    <svg fill={color} viewBox="0 0 24 24" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="3" />
      <g>
        <circle cx="4" cy="12" r="3" />
        <circle cx="20" cy="12" r="3" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          calcMode="spline"
          dur="1s"
          keySplines=".36,.6,.31,1;.36,.6,.31,1"
          values="0 12 12;180 12 12;360 12 12"
          repeatCount="indefinite"
        />
      </g>
    </svg>
  );
}
