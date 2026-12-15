interface Props {
  value: number;
  onChange: (next: number) => void;
  min?: number;
}

const base =
  "grid size-8 place-items-center rounded-full text-white shadow-[0px_4px_8px_0px_#0000001f] transition-transform active:scale-90";

const QtyStepper = ({ value, onChange, min = 1 }: Props) => (
  <div className="flex items-center gap-3">
    <button
      type="button"
      aria-label="Decrease quantity"
      disabled={value <= min}
      onClick={() => onChange(value - 1)}
      className={`${base} ${value <= min ? "bg-[#B1B1B1]" : "bg-[#202020]"}`}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
        <path d="M3 8h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </button>
    <span className="min-w-4 text-center text-base font-medium tabular-nums" aria-live="polite">
      {value}
    </span>
    <button
      type="button"
      aria-label="Increase quantity"
      onClick={() => onChange(value + 1)}
      className={`${base} bg-[#202020]`}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
        <path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </button>
  </div>
);

export default QtyStepper;
