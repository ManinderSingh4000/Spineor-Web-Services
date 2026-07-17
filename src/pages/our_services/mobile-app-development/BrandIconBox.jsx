import {
  SiApple,
  SiAndroid,
  SiFlutter,
  SiIonic,
  SiCapacitor,
  SiNativescript,
  SiAndroidstudio,
  SiGithub,
  SiBitbucket,
  SiJira,
  SiEclipseide,
  SiSublimetext,
  SiPostgresql,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import {
  Target,
  Palette,
  FileCode2,
  RefreshCw,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";

const platformIcons = {
  ios: { Icon: SiApple, color: "#000000" },
  android: { Icon: SiAndroid, color: "#3DDC84" },
  native: { Icon: SiNativescript, color: "#3655FF" },
  hybrid: { Icon: SiCapacitor, color: "#119EFF" },
  flutter: { Icon: SiFlutter, color: "#02569B" },
  ionic: { Icon: SiIonic, color: "#3880FF" },
};

const toolIcons = {
  androidStudio: { Icon: SiAndroidstudio, color: "#3DDC84" },
  vscode: { Icon: DiVisualstudio, color: "#5C2D91" },
  github: { Icon: SiGithub, color: "#181717" },
  bitbucket: { Icon: SiBitbucket, color: "#0052CC" },
  jira: { Icon: SiJira, color: "#0052CC" },
  eclipse: { Icon: SiEclipseide, color: "#2C2255" },
  sublime: { Icon: SiSublimetext, color: "#FF9800" },
  postgres: { Icon: SiPostgresql, color: "#336791" },
};

const wayWeWorkIcons = {
  objectives: { Icon: Target, color: "#184a88" },
  design: { Icon: Palette, color: "#184a88" },
  coding: { Icon: FileCode2, color: "#184a88" },
  agile: { Icon: RefreshCw, color: "#184a88" },
  qa: { Icon: ShieldCheck, color: "#184a88" },
  support: { Icon: Headphones, color: "#184a88" },
};

const ICON_PX = 36;

export const PlatformBrandIcon = ({ name }) => {
  const item = platformIcons[name];
  if (!item) return null;
  const { Icon, color } = item;
  return (
    <div className={BOX} aria-hidden>
      <Icon size={ICON_PX} color={color} title="" />
    </div>
  );
};

export const ToolBrandIcon = ({ name }) => {
  const item = toolIcons[name];
  if (!item) return null;
  const { Icon, color } = item;
  return (
    <div className={BOX} aria-hidden>
      <Icon size={ICON_PX} color={color} title="" />
    </div>
  );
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
