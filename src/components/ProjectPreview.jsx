export default function ProjectPreview({ type, name, image }) {
  if (image) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#FFFFFF]/12 bg-[#09090B] shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        <img
          src={image}
          alt={`${name} application screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#FFFFFF]/12 bg-[#09090B]/90 flex items-center justify-center p-5"
      aria-hidden="true"
    >
      {/* Subtle architectural grid & monochrome silver radial accents */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#FFFFFF]/10 blur-2xl" />
      <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-[#A1A1AA]/10 blur-2xl" />

      {type === 'tunematch' && (
        <div className="relative z-10 flex flex-col items-center gap-4 w-full max-w-[220px]">
          <div className="flex items-end justify-center gap-1.5 h-16">
            {[36, 56, 28, 64, 44, 58, 32, 48, 26].map((height, i) => (
              <span
                key={i}
                style={{ height: `${height}%` }}
                className="w-2 rounded-full bg-gradient-to-t from-[#71717A] to-[#FFFFFF] opacity-90 transition-transform duration-300 group-hover:scale-y-110"
              />
            ))}
          </div>
          <div className="w-full flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] border-t border-[#FFFFFF]/15 pt-2.5">
            <span>ENGINE // FASTAPI</span>
            <span className="text-[#FFFFFF]">MYSQL</span>
          </div>
        </div>
      )}

      {type === 'queuedine' && (
        <div className="relative z-10 w-full max-w-[230px] space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'T1', active: true },
              { id: 'T2', active: false },
              { id: 'T3', active: true },
              { id: 'T4', active: true },
              { id: 'T5', active: false },
              { id: 'T6', active: true },
            ].map((slot) => (
              <div
                key={slot.id}
                className={`rounded-lg border px-2.5 py-2 text-center font-mono text-[11px] ${
                  slot.active
                    ? 'border-[#FFFFFF]/25 bg-[#FFFFFF]/8 text-[#D4D4D8]'
                    : 'border-[#FFFFFF]/65 bg-[#FFFFFF]/20 text-[#FFFFFF]'
                }`}
              >
                {slot.id}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
            <span>ALLOCATION MATRIX</span>
            <span className="text-[#FFFFFF]">SMART QUEUE</span>
          </div>
        </div>
      )}

      {type === 'scansafe' && (
        <div className="relative z-10 flex items-center gap-5">
          <div className="relative h-20 w-20 rounded-xl border border-[#FFFFFF]/30 bg-[#121215]/90 p-2.5 grid grid-cols-3 gap-1">
            {[1, 1, 0, 1, 0, 1, 0, 1, 1].map((cell, idx) => (
              <span
                key={idx}
                className={`rounded-xs ${
                  cell ? 'bg-[#D4D4D8]' : 'bg-[#FFFFFF]/12'
                }`}
              />
            ))}
            <span className="absolute inset-x-1 top-1/2 h-0.5 bg-[#FFFFFF] shadow-[0_0_8px_#FFFFFF]" />
          </div>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="text-[#E4E4E7]">CNN // TFLITE</div>
            <div className="text-[#FFFFFF] font-medium">{name}</div>
            <div className="text-[#A1A1AA]">ANDROID ML</div>
          </div>
        </div>
      )}

      {type === 'streamflix' && (
        <div className="relative z-10 w-full max-w-[230px] space-y-2.5">
          <div className="h-16 rounded-lg border border-[#FFFFFF]/30 bg-gradient-to-br from-[#FFFFFF]/15 via-[#121215] to-[#71717A]/15 flex items-center justify-center">
            <span className="h-8 w-8 rounded-full border border-[#FFFFFF]/70 bg-[#09090B]/85 flex items-center justify-center">
              <span className="ml-0.5 h-0 w-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#FFFFFF]" />
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-6 rounded bg-[#FFFFFF]/10 border border-[#FFFFFF]/15" />
            <div className="h-6 rounded bg-[#FFFFFF]/10 border border-[#FFFFFF]/15" />
            <div className="h-6 rounded bg-[#FFFFFF]/10 border border-[#FFFFFF]/15" />
          </div>
        </div>
      )}

      {type === 'filemanager' && (
        <div className="relative z-10 w-full max-w-[230px] space-y-2 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-md border border-[#FFFFFF]/20 bg-[#121215] px-3 py-1.5 text-[#FFFFFF]">
            <span>/Documents</span>
            <span className="text-[#E4E4E7]">SORTED</span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-[#FFFFFF]/20 bg-[#121215] px-3 py-1.5 text-[#FFFFFF]">
            <span>/Images</span>
            <span className="text-[#A1A1AA]">SORTED</span>
          </div>
          <div className="flex items-center justify-between rounded-md border border-[#FFFFFF]/20 bg-[#121215] px-3 py-1.5 text-[#A1A1AA]">
            <span>Tkinter Desktop GUI</span>
            <span>PY</span>
          </div>
        </div>
      )}

      {type === 'workflowx' && (
        <div className="relative z-10 w-full max-w-[244px] space-y-2.5 font-mono text-[10px]">
          <div className="flex items-center justify-between text-[#A1A1AA] pb-1.5 border-b border-[#FFFFFF]/12">
            <span>WORKFLOWX // MULTI-ORG</span>
            <span className="text-[#FFFFFF]">RBAC</span>
          </div>

          {/* Multi-step approval pipeline */}
          <div className="flex items-center justify-between gap-1.5">
            <span className="flex-1 rounded border border-[#FFFFFF]/25 bg-[#121215] py-1.5 text-center text-[#D4D4D8]">
              REQUEST
            </span>
            <span className="text-[#A1A1AA]">&rarr;</span>
            <span className="flex-1 rounded border border-[#FFFFFF]/55 bg-[#FFFFFF]/15 py-1.5 text-center text-[#FFFFFF] font-semibold">
              APPROVAL
            </span>
            <span className="text-[#A1A1AA]">&rarr;</span>
            <span className="flex-1 rounded border border-[#FFFFFF]/25 bg-[#121215] py-1.5 text-center text-[#D4D4D8]">
              AUDIT
            </span>
          </div>

          {/* Role-scoped analytics & department row */}
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-[#FFFFFF]/15 bg-[#121215]/90 px-2.5 py-1.5 flex items-center justify-between text-[#D4D4D8]">
              <span>FORMS</span>
              <span className="text-[#FFFFFF]">DYNAMIC</span>
            </div>
            <div className="rounded-md border border-[#FFFFFF]/15 bg-[#121215]/90 px-2.5 py-1.5 flex items-center justify-between text-[#D4D4D8]">
              <span>SCOPE</span>
              <span className="text-[#FFFFFF]">ANALYTICS</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
