const REASONS = [
  {
    number: '№ 01',
    text: 'the way you laugh with your whole body',
    bg: '#fdf2d6',
    tape: '#eac5cd',
    rotate: '-2.2deg',
  },
  {
    number: '№ 02',
    text: 'you remember the tiny things everyone forgets',
    bg: '#fce6ef',
    tape: '#dfc8b5',
    rotate: '1.8deg',
  },
  {
    number: '№ 03',
    text: 'your 2am ideas and 8am optimism',
    bg: '#faeade',
    tape: '#eac5cd',
    rotate: '-1.5deg',
  },
  {
    number: '№ 04',
    text: "how brave you are, even when you don't feel it",
    bg: '#f5e8f7',
    tape: '#dfc8b5',
    rotate: '2deg',
  },
  {
    number: '№ 05',
    text: 'you make strangers feel like old friends',
    bg: '#fdf1e3',
    tape: '#eac5cd',
    rotate: '-2.4deg',
  },
  {
    number: '№ 06',
    text: 'the way you say my name',
    bg: '#fce8f0',
    tape: '#dfc8b5',
    rotate: '1.6deg',
  },
];

export function StickyNotesSection() {
  return (
    <section id="notes" className="px-5 py-20 bg-[#fceee9]/80 text-center">
      <p className="font-script text-[#c81d3a] text-[24px] leading-none">I could go on forever</p>
      <h2 className="font-serif italic text-[42px] font-medium text-[#3b1e23] leading-tight mt-1">
        Reasons I Love You
      </h2>
      <div className="diamond-divider">
        <span />
      </div>

      {/* Exact 2×3 Sticky Notes Grid Matching Screenshot 10 */}
      <div className="mt-10 grid grid-cols-2 gap-4 text-left">
        {REASONS.map((note) => (
          <div
            key={note.number}
            tabIndex={0}
            className="sticky-note relative rounded-[3px] p-4 pt-8 pb-6 shadow-[0_10px_22px_rgba(90,30,40,0.08)] cursor-pointer focus:outline-none min-h-[170px] flex flex-col justify-start"
            style={{
              backgroundColor: note.bg,
              transform: `rotate(${note.rotate})`,
            }}
          >
            {/* Top-Center Translucent Tape Strip */}
            <span
              className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 rounded-[1px]"
              style={{ backgroundColor: note.tape }}
              aria-hidden="true"
            />
            <span className="absolute top-3 right-3 text-[11px] font-sans text-[#9c7e83] tracking-wide tabular-nums">
              {note.number}
            </span>
            <p className="font-hand text-[22px] leading-[1.35] text-[#2d161a] mt-1">
              {note.text}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-10 font-hand text-[20px] text-[#7b5b60]">
        ...and about a million more I&rsquo;m saving for later
      </p>
    </section>
  );
}
