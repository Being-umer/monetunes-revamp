import { VinylLabel } from './VinylLabel'

/**
 * A glossy black record that keeps turning slowly.
 * Textures live in styles/animations.css (.vinyl-grooves, .vinyl-sheen).
 */
export function Vinyl({ className }: { className?: string }) {
  return (
    <div className={className}>
      {/* Drop shadow and a hairline rim catching the light. */}
      <div className="absolute inset-0 rounded-full shadow-[0_30px_80px_-20px_rgb(0_0_0/0.95),0_0_0_1px_rgb(255_255_255/0.1)]" />

      {/* The spinning part: grooves and label turn together. */}
      <div className="vinyl-grooves absolute inset-0 animate-vinyl-spin rounded-full motion-reduce:animate-none">
        <VinylLabel className="absolute inset-[31%]" />
      </div>

      {/* Static reflection on top: it stays put while the record turns. */}
      <div className="vinyl-sheen pointer-events-none absolute inset-0 rounded-full" />
    </div>
  )
}
