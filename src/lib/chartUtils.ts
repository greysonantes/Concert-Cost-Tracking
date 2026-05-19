/** Safe Recharts pie label — avoids crashing when percent is undefined on first paint. */
export function pieSliceLabel(props: {
  name?: string;
  percent?: number;
}): string {
  const name = props.name ?? "";
  if (typeof props.percent !== "number" || !Number.isFinite(props.percent)) {
    return name;
  }
  return `${name} ${(props.percent * 100).toFixed(0)}%`;
}
