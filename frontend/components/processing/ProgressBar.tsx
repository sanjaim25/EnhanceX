interface Props {
  value: number;
}

export function ProgressBar({ value }: Props) {
  return (
    <div
      className="mx-auto h-2 max-w-md overflow-hidden rounded-full bg-white/[0.04]"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{
          width: `${value}%`,
          background: "linear-gradient(90deg, #b91c1c 0%, #991b1b 50%, #7f1d1d 100%)",
          boxShadow: "0 0 20px rgba(185, 28, 28, 0.35)",
        }}
      />
    </div>
  );
}
