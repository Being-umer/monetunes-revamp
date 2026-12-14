/**
 * Quiet, deep background: near-black with a wine-red light behind the record,
 * a soft beam from the top and fine film grain.
 */
export function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#0b0708]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_78%_45%,rgb(150_14_38/0.45),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_15%_0%,rgb(255_255_255/0.07),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0b0708] to-transparent" />
      <div className="bg-noise absolute inset-0 opacity-[0.05] mix-blend-overlay" />
    </div>
  )
}
