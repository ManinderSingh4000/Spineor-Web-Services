import {
  SiFigma,
  SiAdobexd,
  SiAdobeaftereffects,
  SiSketch,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobepremierepro,
  SiAdobeindesign,
  SiAdobecreativecloud,
  SiAdobe,
} from "react-icons/si";
import {
  Users,
  LayoutGrid,
  PenTool,
  Sparkles,
  Smartphone,
  Heart,
  Target,
  Lightbulb,
  Layers,
  Box,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  uiDev: { Icon: SiAdobexd, color: "#FF61F6", lucide: false },
  uiDesign: { Icon: SiFigma, color: "#F24E1E", lucide: false },
  uxDesign: { Icon: Users, color: "#184a88", lucide: true },
  animations: { Icon: SiAdobeaftereffects, color: "#9999FF", lucide: false },
  wireframing: { Icon: LayoutGrid, color: "#184a88", lucide: true },
  prototyping: { Icon: SiSketch, color: "#F7B500", lucide: false },
  logo: { Icon: PenTool, color: "#184a88", lucide: true },
  branding: { Icon: Sparkles, color: "#184a88", lucide: true },
  mobile: { Icon: Smartphone, color: "#184a88", lucide: true },
};

const toolIcons = {
  photoshop: { Icon: SiAdobephotoshop, color: "#31A8FF", lucide: false },
  illustrator: { Icon: SiAdobeillustrator, color: "#FF9A00", lucide: false },
  premiere: { Icon: SiAdobepremierepro, color: "#9999FF", lucide: false },
  indesign: { Icon: SiAdobeindesign, color: "#FF3366", lucide: false },
  fresco: { Icon: SiAdobe, color: "#FF0000", lucide: false },
  characterAnimator: { Icon: SiAdobeaftereffects, color: "#9999FF", lucide: false },
  spark: { Icon: SiAdobecreativecloud, color: "#DA1F26", lucide: false },
  aero: { Icon: Box, color: "#184a88", lucide: true },
};

const wayWeWorkIcons = {
  empathise: { Icon: Heart, color: "#184a88" },
  define: { Icon: Target, color: "#184a88" },
  ideation: { Icon: Lightbulb, color: "#184a88" },
  prototype: { Icon: Layers, color: "#184a88" },
};

const renderSi = (item) => {
  if (!item) return null;
  const { Icon, color } = item;
  return (
    <div className={BOX} aria-hidden>
      <Icon size={ICON_PX} color={color} title="" />
    </div>
  );
};

const renderLucide = (item) => {
  if (!item) return null;
  const { Icon, color } = item;
  return (
    <div className={BOX} aria-hidden>
      <Icon size={ICON_PX} color={color} strokeWidth={1.75} />
    </div>
  );
};

export const ServiceBrandIcon = ({ name }) => {
  const item = serviceIcons[name];
  if (!item) return null;
  return item.lucide ? renderLucide(item) : renderSi(item);
};

export const ToolBrandIcon = ({ name }) => {
  const item = toolIcons[name];
  if (!item) return null;
  return item.lucide ? renderLucide(item) : renderSi(item);
};

export const WayWeWorkBrandIcon = ({ name }) => {
  const item = wayWeWorkIcons[name];
  if (!item) return null;
  const { Icon, color } = item;
  return (
    <div className={`${BOX} rounded-xl bg-[#eef6ff] border border-[#184a88]/10`} aria-hidden>
      <Icon size={28} color={color} strokeWidth={1.75} />
    </div>
  );
};
