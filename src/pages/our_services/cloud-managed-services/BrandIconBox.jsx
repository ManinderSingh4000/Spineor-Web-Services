import {
  SiKubernetes,
  SiPrometheus,
  SiTerraform,
  SiDocker,
  SiAndroidstudio,
  SiBitbucket,
  SiEclipseide,
  SiGithub,
  SiJira,
  SiGit,
  SiSublimetext,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import {
  ClipboardList,
  Target,
  Headphones,
  ShieldCheck,
  PiggyBank,
  HardDrive,
  TrendingUp,
  Gauge,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  infrastructure: { Icon: SiKubernetes, color: "#326CE5", lucide: false },
  monitoring: { Icon: SiPrometheus, color: "#E6522C", lucide: false },
  backup: { Icon: HardDrive, color: "#184a88", lucide: true },
  security: { Icon: ShieldCheck, color: "#184a88", lucide: true },
  cost: { Icon: SiTerraform, color: "#844FBA", lucide: false },
  migration: { Icon: SiDocker, color: "#2496ED", lucide: false },
  performance: { Icon: Gauge, color: "#184a88", lucide: true },
};

const toolIcons = {
  androidStudio: { Icon: SiAndroidstudio, color: "#3DDC84", lucide: false },
  bitbucket: { Icon: SiBitbucket, color: "#0052CC", lucide: false },
  eclipse: { Icon: SiEclipseide, color: "#2C2255", lucide: false },
  github: { Icon: SiGithub, color: "#181717", lucide: false },
  jira: { Icon: SiJira, color: "#0052CC", lucide: false },
  git: { Icon: SiGit, color: "#F05032", lucide: false },
  sublime: { Icon: SiSublimetext, color: "#FF9800", lucide: false },
  vscode: { Icon: DiVisualstudio, color: "#5C2D91", lucide: false },
};

const wayWeWorkIcons = {
  assessment: { Icon: ClipboardList, color: "#184a88" },
  strategy: { Icon: Target, color: "#184a88" },
  monitoring: { Icon: Headphones, color: "#184a88" },
  security: { Icon: ShieldCheck, color: "#184a88" },
  cost: { Icon: PiggyBank, color: "#184a88" },
  recovery: { Icon: HardDrive, color: "#184a88" },
  enhancement: { Icon: TrendingUp, color: "#184a88" },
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
