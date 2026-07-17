import {
  SiGithubactions,
  SiTerraform,
  SiAnsible,
  SiPrometheus,
  SiSlack,
  SiDocker,
  SiChef,
  SiPuppet,
  SiRedhatopenshift,
  SiSaltproject,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import {
  Target,
  Server,
  ShieldCheck,
  Headphones,
  Rocket,
  Wrench,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  cicd: { Icon: SiGithubactions, color: "#2088FF", lucide: false },
  iac: { Icon: SiTerraform, color: "#844FBA", lucide: false },
  automation: { Icon: SiAnsible, color: "#EE0000", lucide: false },
  monitoring: { Icon: SiPrometheus, color: "#E6522C", lucide: false },
  collaboration: { Icon: SiSlack, color: "#4A154B", lucide: false },
  devsecops: { Icon: SiDocker, color: "#2496ED", lucide: false },
};

const toolIcons = {
  chef: { Icon: SiChef, color: "#F09820", lucide: false },
  ansible: { Icon: SiAnsible, color: "#EE0000", lucide: false },
  saltstack: { Icon: SiSaltproject, color: "#00ACEE", lucide: false },
  puppet: { Icon: SiPuppet, color: "#FFAE1A", lucide: false },
  openshift: { Icon: SiRedhatopenshift, color: "#EE0000", lucide: false },
  docker: { Icon: SiDocker, color: "#2496ED", lucide: false },
  sqlserver: { Icon: DiMsqlServer, color: "#CC2927", lucide: false },
  terraform: { Icon: SiTerraform, color: "#844FBA", lucide: false },
};

const wayWeWorkIcons = {
  strategy: { Icon: Target, color: "#184a88" },
  automate: { Icon: Server, color: "#184a88" },
  security: { Icon: ShieldCheck, color: "#184a88" },
  support: { Icon: Headphones, color: "#184a88" },
  deployment: { Icon: Rocket, color: "#184a88" },
  amc: { Icon: Wrench, color: "#184a88" },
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
