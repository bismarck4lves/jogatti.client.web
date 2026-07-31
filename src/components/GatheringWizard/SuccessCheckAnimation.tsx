interface Props {
  size?: number;
  color?: string;
}

export default function SuccessCheckAnimation({ size = 80, color = "#4caf50" }: Props) {
  return (
    <svg viewBox="0 0 52 52" width={size} height={size}>
      <circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeDasharray="151"
        strokeDashoffset="151"
      >
        <animate attributeName="stroke-dashoffset" from="151" to="0" dur="0.5s" fill="freeze" />
      </circle>
      <path
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14 27 l8 8 l16 -16"
        strokeDasharray="40"
        strokeDashoffset="40"
      >
        <animate attributeName="stroke-dashoffset" from="40" to="0" dur="0.4s" begin="0.4s" fill="freeze" />
      </path>
    </svg>
  );
}
