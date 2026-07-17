import { SiEthereum, SiSolidity, SiPolygon } from "react-icons/si";
import { Link2, CheckCircle2 } from "lucide-react";

const BLOCKS = [
  { hash: "#8f2a…c41", txs: 142, status: "confirmed" },
  { hash: "#3b91…e07", txs: 89, status: "confirmed" },
  { hash: "#d704…a2f", txs: 201, status: "pending" },
];

const BlockchainServicesHero = ({ className = "" }) => (
  <div className={`relative flex justify-center items-center w-full max-w-full min-w-0 overflow-hidden ${className}`}>
    <div
      className="absolute w-[300px] h-[300px] md:w-[360px] md:h-[360px] rounded-full bg-[#184a88]/10 blur-3xl"
      aria-hidden
    />

    <div className="relative z-10 w-full max-w-[min(100%,480px)] min-w-0 mx-auto">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_56px_-20px_rgba(24,74,136,0.25)] overflow-hidden">
        <div className="bg-[#0c1222] px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400" />
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-2 text-[10px] text-slate-400 font-mono">ledger-explorer</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-medium">Synced</span>
        </div>

        <div className="p-5 space-y-3">
          <p className="text-xs font-medium text-slate-500">Latest blocks</p>
          {BLOCKS.map((block, i) => (
            <div key={block.hash} className="relative">
              {i > 0 && (
                <div
                  className="absolute -top-2 left-6 w-0.5 h-2 bg-[#184a88]/30"
                  aria-hidden
                />
              )}
              <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-[#f8fafc] p-3">
                <div className="w-9 h-9 rounded-lg bg-[#184a88]/10 flex items-center justify-center shrink-0">
                  <Link2 size={16} className="text-[#184a88]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-600 truncate">{block.hash}</span>
                    {block.status === "confirmed" ? (
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                    ) : (
                      <span className="text-[10px] text-amber-600 font-medium shrink-0">Pending</span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-0.5">{block.txs} transactions</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 pb-5 border-t border-slate-100 pt-4 mx-0 bg-gradient-to-r from-[#eef6ff] to-white">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Network</span>
            <span className="font-semibold text-[#184a88]">Ethereum L2</span>
          </div>
          <div className="mt-3 flex gap-2">
            {["ETH", "MATIC", "SOL"].map((t) => (
              <span
                key={t}
                className="text-[10px] font-medium px-2 py-1 rounded-md bg-white border border-slate-200 text-slate-600"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-10 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiEthereum size={24} color="#627EEA" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiSolidity size={24} color="#363636" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-6 bottom-24 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiPolygon size={24} color="#8247E5" />
        </div>
      </div>
    </div>
  </div>
);

export default BlockchainServicesHero;
