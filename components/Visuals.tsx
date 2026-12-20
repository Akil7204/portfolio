function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel ">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-line-2" />
        <span className="size-2.5 rounded-full bg-line-2" />
        <span className="size-2.5 rounded-full bg-line-2" />
        <span className="ml-3 truncate rounded-md bg-panel-2 px-3 py-1 text-[12px] text-mute">{url}</span>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}

const seats = Array.from({ length: 24 }, (_, i) => i);
const booked = new Set([1, 2, 5, 9, 10, 15, 18, 22]);
const picked = 13;

export function TravelVisual() {
  return (
    <Frame url="travelie.vercel.app">
      <div className="grid grid-cols-[1fr_1fr] gap-4 sm:gap-6">
        <div className="rounded-xl border border-line p-3 sm:p-4">
          <p className="text-[12px] font-medium text-mute">Choose a seat</p>
          <div className="mt-3 grid grid-cols-[1fr_1fr_0.5fr_1fr_1fr] gap-1.5">
            {seats.map((i) => {
              const col = i % 4;
              const cls =
                i === picked
                  ? "bg-accent pulse"
                  : booked.has(i)
                    ? "bg-line-2"
                    : "border border-line-2";
              return (
                <span key={i} className="contents">
                  {col === 2 ? <span aria-hidden="true" /> : null}
                  <span className={`aspect-square rounded-[5px] ${cls}`} />
                </span>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="text-[12px] font-medium text-mute">Live chat</p>
          <span className="h-7 w-4/5 rounded-xl rounded-bl-sm bg-panel-2" />
          <span className="h-7 w-3/5 self-end rounded-xl rounded-br-sm bg-accent/60" />
          <span className="h-7 w-2/3 rounded-xl rounded-bl-sm bg-panel-2" />
          <div className="mt-auto flex items-center gap-2 rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-[12px] font-medium">
            <span className="size-2 rounded-full bg-accent" />
            Booking confirmed
          </div>
        </div>
      </div>
    </Frame>
  );
}

const bars = [38, 62, 48, 80, 66, 92, 74];

export function ShopVisual() {
  return (
    <Frame url="hloom">
      <div className="grid grid-cols-[1.1fr_0.9fr] gap-4 sm:gap-6">
        <div className="grid grid-cols-2 gap-2.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-line p-2">
              <div className={`aspect-[4/3] rounded-lg ${i === 1 ? "bg-accent/60" : "bg-panel-2"}`} />
              <span className="mt-2 block h-2 w-3/4 rounded bg-line-2" />
              <span className="mt-1.5 block h-2 w-1/3 rounded bg-line-2" />
            </div>
          ))}
        </div>
        <div className="flex flex-col rounded-xl border border-line p-3">
          <p className="text-[12px] font-medium text-mute">Orders this week</p>
          <div className="mt-3 flex h-24 items-end gap-1.5 sm:h-28">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`bar-grow flex-1 rounded-t ${i === 5 ? "bg-accent" : "bg-line-2"}`}
                style={{ height: `${h}%`, ["--d" as string]: i }}
              />
            ))}
          </div>
          <span className="mt-auto pt-3">
            <span className="block rounded-lg bg-accent py-2 text-center text-[12px] font-medium text-bg">Pay with Razorpay</span>
          </span>
        </div>
      </div>
    </Frame>
  );
}
