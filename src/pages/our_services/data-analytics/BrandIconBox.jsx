import {
  SiTableau,
  SiLooker,
  SiGoogleanalytics,
  SiSnowflake,
  SiDatabricks,
  SiMysql,
  SiMetabase,
  SiPython,
  SiChartdotjs,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import {
  Search,
  ClipboardCheck,
  LayoutDashboard,
  Hammer,
  Rocket,
  Headphones,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  bi: { Icon: SiTableau, color: "#E97627" },
  predictive: { Icon: SiPython, color: "#3776AB" },
  visualization: { Icon: SiChartdotjs, color: "#FF6384" },
  etl: { Icon: SiSnowflake, color: "#29B5E8" },
  realtime: { Icon: SiLooker, color: "#4285F4" },
  kpi: { Icon: SiGoogleanalytics, color: "#E37400" },
};

const toolIcons = {
  tableau: { Icon: SiTableau, color: "#E97627" },
  looker: { Icon: SiLooker, color: "#4285F4" },
  googleAnalytics: { Icon: SiGoogleanalytics, color: "#E37400" },
  snowflake: { Icon: SiSnowflake, color: "#29B5E8" },
  databricks: { Icon: SiDatabricks, color: "#FF3621" },
  sqlserver: { Icon: DiMsqlServer, color: "#CC2927" },
  mysql: { Icon: SiMysql, color: "#4479A1" },
  metabase: { Icon: SiMetabase, color: "#509EE3" },
};

const wayWeWorkIcons = {
  discovery: { Icon: Search, color: "#184a88" },
  audit: { Icon: ClipboardCheck, color: "#184a88" },
  design: { Icon: LayoutDashboard, color: "#184a88" },
  build: { Icon: Hammer, color: "#184a88" },
  deploy: { Icon: Rocket, color: "#184a88" },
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
