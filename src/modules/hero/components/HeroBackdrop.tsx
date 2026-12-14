/**
 * Quiet, deep background: near-black, a soft beam from the top centre,
 * a wine-red light behind the record and fine film grain.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#0b0708]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_50%_0%,rgb(255_255_255/0.08),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_78%,rgb(150_14_38/0.4),transparent_70%)]" />
      <div className="bg-noise absolute inset-0 opacity-[0.05] mix-blend-overlay" />
    </div>
  )
}
