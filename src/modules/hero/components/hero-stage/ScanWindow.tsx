import { LiveFeed } from './LiveFeed'

/** The live feed framed as a small Monetunes app window. */
export function ScanWindow() {
  return (
    <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#120d0f]/95 shadow-[0_40px_100px_-20px_rgb(0_0_0/0.95)] backdrop-blur-xl">
      <div className="flex items-center gap-1.5 border-b border-white/[0.07] bg-white/[0.02] px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="mx-auto rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/60">
          app.monetunes.com/scan
        </span>
      </div>
      <LiveFeed className="p-4 pb-3" />
    </div>
  )
}
