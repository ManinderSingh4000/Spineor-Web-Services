import {
  SiAmazonwebservices,
  SiPython,
  SiScala,
  SiPostgresql,
  SiMongodb,
  SiApachespark,
  SiDatabricks,
  SiOracle,
  SiMysql,
  SiApachecassandra,
  SiApachehive,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import {
  Database,
  Code2,
  Terminal,
  Cloud,
  Upload,
  Headphones,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  cloud: { Icon: SiAmazonwebservices, color: "#FF9900" },
  python: { Icon: SiPython, color: "#3776AB" },
  scala: { Icon: SiScala, color: "#DC322F" },
  postgres: { Icon: SiPostgresql, color: "#4169E1" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  spark: { Icon: SiApachespark, color: "#E25A1C" },
};

const toolIcons = {
  python: { Icon: SiPython, color: "#3776AB" },
  databricks: { Icon: SiDatabricks, color: "#FF3621" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  sqlserver: { Icon: DiMsqlServer, color: "#CC2927" },
  oracle: { Icon: SiOracle, color: "#F80000" },
  mysql: { Icon: SiMysql, color: "#4479A1" },
  cassandra: { Icon: SiApachecassandra, color: "#1287B1" },
  hive: { Icon: SiApachehive, color: "#FDEE21" },
};

const wayWeWorkIcons = {
  collection: { Icon: Database, color: "#184a88" },
  language: { Icon: Code2, color: "#184a88" },
  scripting: { Icon: Terminal, color: "#184a88" },
  aws: { Icon: Cloud, color: "#184a88" },
  upload: { Icon: Upload, color: "#184a88" },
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
