import { SiArduino, SiMqtt, SiRaspberrypi } from "react-icons/si";
import { Wifi, Thermometer, Activity } from "lucide-react";

const DEVICES = [
  { name: "Temp sensor A1", value: "22.4°C", status: "online" },
  { name: "Motion hub B2", value: "Active", status: "online" },
  { name: "Gateway C3", value: "12 devices", status: "syncing" },
];

const IotAppHero = ({ className = "" }) => (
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
            <span className="ml-2 text-[10px] text-slate-400 font-mono flex items-center gap-1">
              <Wifi size={10} />
              iot-dashboard
            </span>
          </div>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-medium">
            <Activity size={12} />
            Live
          </span>
        </div>

        <div className="p-5 bg-[#f8fafc] border-b border-slate-100">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-white border border-slate-100 py-2">
              <p className="text-lg font-bold text-[#184a88]">128</p>
              <p className="text-[9px] text-slate-500">Devices</p>
            </div>
            <div className="rounded-lg bg-white border border-slate-100 py-2">
              <p className="text-lg font-bold text-emerald-600">99.2%</p>
              <p className="text-[9px] text-slate-500">Uptime</p>
            </div>
            <div className="rounded-lg bg-white border border-slate-100 py-2">
              <p className="text-lg font-bold text-slate-700">2.4k</p>
              <p className="text-[9px] text-slate-500">Events/hr</p>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-2.5">
          <p className="text-xs font-medium text-slate-500 mb-2">Connected devices</p>
          {DEVICES.map((d) => (
            <div
              key={d.name}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-white px-3 py-2.5"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Thermometer size={14} className="text-[#184a88] shrink-0" />
                <span className="text-[11px] font-medium text-slate-700 truncate">{d.name}</span>
              </div>
              <div className="text-right shrink-0 ml-2">
                <p className="text-[11px] font-semibold text-[#184a88]">{d.value}</p>
                <p
                  className={`text-[9px] ${
                    d.status === "online" ? "text-emerald-600" : "text-amber-600"
                  }`}
                >
                  {d.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -left-4 md:-left-8 top-10 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiArduino size={24} color="#00979D" />
        </div>
      </div>
      <div className="absolute -right-2 md:-right-6 bottom-24 flex flex-col gap-2 hidden sm:flex" aria-hidden>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiMqtt size={24} color="#660066" />
        </div>
        <div className="w-11 h-11 rounded-xl bg-white shadow-md border flex items-center justify-center">
          <SiRaspberrypi size={24} color="#C51A4A" />
        </div>
      </div>
    </div>
  </div>
);

export default IotAppHero;
