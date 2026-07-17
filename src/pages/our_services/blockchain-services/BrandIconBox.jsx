import {
  SiEthereum,
  SiSolidity,
  SiPolygon,
  SiWeb3Dotjs,
  SiChainlink,
  SiBitcoin,
  SiAndroidstudio,
  SiBitbucket,
  SiEclipseide,
  SiGithub,
  SiJira,
  SiSublimetext,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import {
  Target,
  Layers,
  FileCode2,
  Plug,
  ShieldCheck,
  Activity,
  Monitor,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  consulting: { Icon: SiEthereum, color: "#627EEA" },
  smartContract: { Icon: SiSolidity, color: "#363636" },
  platform: { Icon: SiPolygon, color: "#8247E5" },
  dapp: { Icon: SiWeb3Dotjs, color: "#F16822" },
  integration: { Icon: SiChainlink, color: "#375BD2" },
  security: { Icon: SiBitcoin, color: "#F7931A" },
  support: { Icon: SiEthereum, color: "#627EEA" },
};

const toolIcons = {
  androidStudio: { Icon: SiAndroidstudio, color: "#3DDC84", lucide: false },
  bitbucket: { Icon: SiBitbucket, color: "#0052CC", lucide: false },
  eclipse: { Icon: SiEclipseide, color: "#2C2255", lucide: false },
  github: { Icon: SiGithub, color: "#181717", lucide: false },
  jira: { Icon: SiJira, color: "#0052CC", lucide: false },
  pc: { Icon: Monitor, color: "#184a88", lucide: true },
  sublime: { Icon: SiSublimetext, color: "#FF9800", lucide: false },
  vscode: { Icon: DiVisualstudio, color: "#5C2D91", lucide: false },
};

const wayWeWorkIcons = {
  planning: { Icon: Target, color: "#184a88" },
  design: { Icon: Layers, color: "#184a88" },
  contracts: { Icon: FileCode2, color: "#184a88" },
  integration: { Icon: Plug, color: "#184a88" },
  testing: { Icon: ShieldCheck, color: "#184a88" },
  monitoring: { Icon: Activity, color: "#184a88" },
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

export const ServiceBrandIcon = ({ name }) => renderSi(serviceIcons[name]);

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
