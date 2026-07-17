import {
  SiNodered,
  SiAndroidstudio,
  SiGooglecloud,
  SiEspressif,
  SiInfluxdb,
  SiMqtt,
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
  Smartphone,
  Cpu,
  BarChart3,
  ShieldCheck,
  Plug,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  consulting: { Icon: SiNodered, color: "#8F0000", lucide: false },
  customApp: { Icon: SiAndroidstudio, color: "#3DDC84", lucide: false },
  platform: { Icon: SiGooglecloud, color: "#4285F4", lucide: false },
  edge: { Icon: SiEspressif, color: "#E7352C", lucide: false },
  analytics: { Icon: SiInfluxdb, color: "#22ADF6", lucide: false },
  security: { Icon: SiMqtt, color: "#660066", lucide: false },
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
  strategy: { Icon: Target, color: "#184a88" },
  apps: { Icon: Smartphone, color: "#184a88" },
  devices: { Icon: Plug, color: "#184a88" },
  data: { Icon: BarChart3, color: "#184a88" },
  edge: { Icon: Cpu, color: "#184a88" },
  security: { Icon: ShieldCheck, color: "#184a88" },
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

export const ServiceBrandIcon = ({ name }) => renderSi(serviceIcons[name]);

export const ToolBrandIcon = ({ name }) => renderSi(toolIcons[name]);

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
