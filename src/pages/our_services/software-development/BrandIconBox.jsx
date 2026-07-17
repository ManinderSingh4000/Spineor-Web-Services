import {
  SiFigma,
  SiHtml5,
  SiReact,
  SiNodedotjs,
  SiJavascript,
  SiCss3,
  SiAngular,
  SiWordpress,
  SiPhp,
  SiLaravel,
  SiShopify,
  SiAndroidstudio,
  SiGithub,
  SiBitbucket,
  SiJira,
  SiEclipseide,
  SiPycharm,
  SiSublimetext,
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import {
  Target,
  Cpu,
  FileCode2,
  ShieldCheck,
  Rocket,
  Headphones,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  webDesign: { Icon: SiFigma, color: "#F24E1E" },
  webDev: { Icon: SiHtml5, color: "#E34F26" },
  frontend: { Icon: SiReact, color: "#61DAFB" },
  backend: { Icon: SiNodedotjs, color: "#339933" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  css: { Icon: SiCss3, color: "#1572B6" },
  angular: { Icon: SiAngular, color: "#DD0031" },
  react: { Icon: SiReact, color: "#61DAFB" },
  wordpress: { Icon: SiWordpress, color: "#21759B" },
  php: { Icon: SiPhp, color: "#777BB4" },
  laravel: { Icon: SiLaravel, color: "#FF2D20" },
  ecommerce: { Icon: SiShopify, color: "#7AB55C" },
};

const toolIcons = {
  androidStudio: { Icon: SiAndroidstudio, color: "#3DDC84" },
  vscode: { Icon: DiVisualstudio, color: "#5C2D91" },
  github: { Icon: SiGithub, color: "#181717" },
  bitbucket: { Icon: SiBitbucket, color: "#0052CC" },
  jira: { Icon: SiJira, color: "#0052CC" },
  eclipse: { Icon: SiEclipseide, color: "#2C2255" },
  pycharm: { Icon: SiPycharm, color: "#000000" },
  sublime: { Icon: SiSublimetext, color: "#FF9800" },
};

const wayWeWorkIcons = {
  objectives: { Icon: Target, color: "#184a88" },
  technology: { Icon: Cpu, color: "#184a88" },
  coding: { Icon: FileCode2, color: "#184a88" },
  testing: { Icon: ShieldCheck, color: "#184a88" },
  deployment: { Icon: Rocket, color: "#184a88" },
  support: { Icon: Headphones, color: "#184a88" },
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

export const ToolBrandIcon = ({ name }) => renderBrand(toolIcons[name]);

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
