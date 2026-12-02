const ProjectPreview = ({ projectId }) => {
  switch (projectId) {
    case 'campus-reserve':
      return (
        <div
          aria-hidden="true"
          className="h-36 sm:h-48 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden flex flex-col"
        >
          {/* App Chrome Header */}
          <div className="px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
              <span className="ml-2 text-[11px] font-mono text-[var(--text-muted)]">
                campusreserve / schedule
              </span>
            </div>
            <span className="text-[11px] font-mono font-medium text-[var(--accent-text)]">
              Admin &amp; Student
            </span>
          </div>

          {/* App Body: Sidebar + Table */}
          <div className="flex-1 grid grid-cols-12 min-h-0">
            <div className="col-span-4 border-r border-[var(--border-subtle)] p-2.5 space-y-1.5 bg-[var(--bg-surface)]/50">
              <div className="px-2 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent-text)] text-[11px] font-medium">
                Bookings
              </div>
              <div className="px-2 py-1 rounded-md text-[var(--text-muted)] text-[11px]">
                Classrooms
              </div>
              <div className="px-2 py-1 rounded-md text-[var(--text-muted)] text-[11px]">
                Labs &amp; Halls
              </div>
              <div className="px-2 py-1 rounded-md text-[var(--text-muted)] text-[11px]">
                Utilization
              </div>
            </div>

            <div className="col-span-8 p-3 flex flex-col justify-between gap-1.5">
              {[
                { room: 'LH-102', time: '09:00 – 11:00', state: 'Approved', active: true },
                { room: 'CS-Lab-3', time: '11:30 – 13:00', state: 'Pending', active: false },
                { room: 'Hall-A', time: '14:00 – 16:00', state: 'Open', active: false },
              ].map((slot) => (
                <div
                  key={slot.room}
                  className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between text-[11px]"
                >
                  <div>
                    <span className="font-semibold text-[var(--text-primary)]">{slot.room}</span>
                    <span className="ml-2 font-mono text-[var(--text-muted)]">{slot.time}</span>
                  </div>
                  <span
                    className={`font-mono font-medium px-1.5 py-0.5 rounded ${
                      slot.active
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {slot.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'transmission-visualizer':
      return (
        <div
          aria-hidden="true"
          className="h-36 sm:h-48 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden flex flex-col"
        >
          {/* Oscilloscope Header */}
          <div className="px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between">
            <span className="text-[11px] font-mono text-[var(--text-muted)]">
              signal-analyzer / waveform
            </span>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 text-[var(--accent-text)]">
                <span className="w-2 h-0.5 bg-[var(--accent)] inline-block" />
                Tx
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <span className="w-2 h-0.5 bg-amber-500 inline-block" />
                Rx
              </span>
            </div>
          </div>

          {/* Crisp Oscilloscope Grid + Smooth Waveforms */}
          <div className="flex-1 p-3 relative flex items-center justify-center">
            <svg viewBox="0 0 320 110" className="w-full h-full" fill="none">
              {/* Subtle Grid */}
              <g stroke="currentColor" className="text-[var(--border-subtle)]" strokeWidth="1">
                <line x1="0" y1="27" x2="320" y2="27" />
                <line x1="0" y1="55" x2="320" y2="55" strokeDasharray="3 3" />
                <line x1="0" y1="83" x2="320" y2="83" />
                <line x1="80" y1="0" x2="80" y2="110" />
                <line x1="160" y1="0" x2="160" y2="110" />
                <line x1="240" y1="0" x2="240" y2="110" />
              </g>

              {/* Clean Transmitted Sine Wave */}
              <path
                d="M 8 55 C 28 15, 48 15, 68 55 C 88 95, 108 95, 128 55 C 148 15, 168 15, 188 55 C 208 95, 228 95, 248 55 C 268 15, 288 15, 312 55"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="text-[var(--accent)]"
              />

              {/* Attenuated + Noisy Received Signal */}
              <path
                d="M 8 55 L 22 36 L 34 26 L 46 34 L 58 29 L 68 55 L 82 72 L 94 82 L 106 74 L 118 79 L 128 55 L 142 35 L 154 28 L 166 37 L 178 30 L 188 55 L 202 74 L 214 80 L 226 71 L 238 77 L 248 55 L 262 38 L 274 30 L 286 38 L 298 33 L 312 55"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
                strokeLinecap="round"
                className="text-amber-500"
              />
            </svg>
          </div>
        </div>
      );

    default:
      return (
        <div
          aria-hidden="true"
          className="h-36 sm:h-48 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] overflow-hidden flex flex-col"
        >
          {/* Terminal Window Header */}
          <div className="px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
              <span className="w-2 h-2 rounded-full bg-[var(--border-strong)]" />
              <span className="ml-2 text-[11px] font-mono text-[var(--text-muted)]">
                expense-cli · C++ / Java
              </span>
            </div>
            <span className="text-[11px] font-mono font-medium text-[var(--accent-text)]">
              OOP
            </span>
          </div>

          {/* Console Session */}
          <div className="flex-1 p-3.5 font-mono text-[11px] leading-relaxed flex flex-col justify-center space-y-1.5">
            <div className="text-[var(--text-muted)]">
              <span className="text-[var(--accent-text)] font-semibold">$</span> java mainapp.MainApp
            </div>
            <div className="text-[var(--text-primary)]">
              Group: <span className="text-[var(--accent-text)]">3 Members</span> &middot; Total: ₹1,200
            </div>
            <div className="border-t border-[var(--border-subtle)] my-1" />
            <div className="flex items-center justify-between text-[var(--text-secondary)]">
              <span>Member A (Paid)</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">+₹800.00</span>
            </div>
            <div className="flex items-center justify-between text-[var(--text-secondary)]">
              <span>Member B &amp; C (Due)</span>
              <span className="text-[var(--text-muted)]">-₹400.00 each</span>
            </div>
          </div>
        </div>
      );
  }
};

export default ProjectPreview;
