import {
  SiGooglecloud,
  SiAndroidstudio,
  SiBitbucket,
  SiEclipseide,
  SiGithub,
  SiJira,
  SiPycharm,
  SiSublimetext,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import {
  Target,
  Gauge,
  Layers,
  ShieldCheck,
  Scale,
  ClipboardList,
  Map,
  Cloud,
  Headphones,
  Users,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  strategy: { Icon: Target, color: "#184a88", lucide: true },
  optimization: { Icon: Gauge, color: "#184a88", lucide: true },
  digitalTransformation: { Icon: Layers, color: "#184a88", lucide: true },
  cloud: { Icon: SiGooglecloud, color: "#4285F4", lucide: false },
  cybersecurity: { Icon: ShieldCheck, color: "#184a88", lucide: true },
  governance: { Icon: Scale, color: "#184a88", lucide: true },
};

const toolIcons = {
  androidStudio: { Icon: SiAndroidstudio, color: "#3DDC84", lucide: false },
  bitbucket: { Icon: SiBitbucket, color: "#0052CC", lucide: false },
  eclipse: { Icon: SiEclipseide, color: "#2C2255", lucide: false },
  github: { Icon: SiGithub, color: "#181717", lucide: false },
  jira: { Icon: SiJira, color: "#0052CC", lucide: false },
  pycharm: { Icon: SiPycharm, color: "#000000", lucide: false },
  sublime: { Icon: SiSublimetext, color: "#FF9800", lucide: false },
  vscode: { Icon: DiVisualstudio, color: "#5C2D91", lucide: false },
};

const wayWeWorkIcons = {
  assessment: { Icon: ClipboardList, color: "#184a88" },
  roadmap: { Icon: Map, color: "#184a88" },
  cloudMigration: { Icon: Cloud, color: "#184a88" },
  security: { Icon: ShieldCheck, color: "#184a88" },
  support: { Icon: Headphones, color: "#184a88" },
  changeManagement: { Icon: Users, color: "#184a88" },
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
