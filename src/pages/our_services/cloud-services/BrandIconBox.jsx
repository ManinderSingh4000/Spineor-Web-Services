import {
  SiGooglecloud,
  SiDocker,
  SiKubernetes,
  SiAmazonwebservices,
  SiTerraform,
  SiAndroidstudio,
  SiBitbucket,
  SiEclipseide,
  SiGithub,
  SiJira,
  SiSublimetext,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import {
  Briefcase,
  Cloud,
  Globe2,
  ShieldCheck,
  Rocket,
  Monitor,
  MessageSquare,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  strategy: { Icon: SiGooglecloud, color: "#4285F4" },
  migration: { Icon: SiDocker, color: "#2496ED" },
  infrastructure: { Icon: SiKubernetes, color: "#326CE5" },
  security: { Icon: SiAmazonwebservices, color: "#FF9900" },
  cost: { Icon: SiTerraform, color: "#844FBA" },
  appDev: { Icon: SiGooglecloud, color: "#34A853" },
};

const toolIcons = {
  androidStudio: { Icon: SiAndroidstudio, color: "#3DDC84" },
  bitbucket: { Icon: SiBitbucket, color: "#0052CC" },
  eclipse: { Icon: SiEclipseide, color: "#2C2255" },
  github: { Icon: SiGithub, color: "#181717" },
  jira: { Icon: SiJira, color: "#0052CC" },
  irc: { Icon: MessageSquare, color: "#184a88" },
  sublime: { Icon: SiSublimetext, color: "#FF9800" },
  vscode: { Icon: DiVisualstudio, color: "#5C2D91" },
};

const wayWeWorkIcons = {
  vision: { Icon: Briefcase, color: "#184a88" },
  transition: { Icon: Cloud, color: "#184a88" },
  foundations: { Icon: Globe2, color: "#184a88" },
  governance: { Icon: ShieldCheck, color: "#184a88" },
  optimize: { Icon: Rocket, color: "#184a88" },
  native: { Icon: Monitor, color: "#184a88" },
};

const renderBrand = (item) => {
  if (!item) return null;
  const { Icon, color } = item;
  return (
    <div className={BOX} aria-hidden>
      <Icon size={ICON_PX} color={color} title="" />
    </div>
  );
};

export const ServiceBrandIcon = ({ name }) => renderBrand(serviceIcons[name]);

export const ToolBrandIcon = ({ name }) => {
  const item = toolIcons[name];
  if (!item) return null;
  if (name === "irc") {
    const { Icon, color } = item;
    return (
      <div className={BOX} aria-hidden>
        <Icon size={ICON_PX} color={color} strokeWidth={1.75} />
      </div>
    );
  }
  return renderBrand(item);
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
