import {
  SiReact,
  SiHtml5,
  SiAndroid,
  SiPython,
  SiOpenjdk,
  SiDotnet,
  SiMongodb,
  SiTensorflow,
  SiAmazonwebservices,
  SiGoogleads,
  SiMeta,
} from "react-icons/si";
import { Layers } from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const techIcons = {
  webDev: { Icon: SiReact, color: "#61DAFB" },
  mobile: { Icon: SiAndroid, color: "#3DDC84" },
  python: { Icon: SiPython, color: "#3776AB" },
  java: { Icon: SiOpenjdk, color: "#ED8B00" },
  dotnet: { Icon: SiDotnet, color: "#512BD4" },
  mern: { Icon: SiMongodb, color: "#47A248" },
  dataScience: { Icon: SiPython, color: "#3776AB" },
  ai: { Icon: SiTensorflow, color: "#FF6F00" },
  ml: { Icon: SiTensorflow, color: "#FF6F00" },
  cloud: { Icon: SiAmazonwebservices, color: "#FF9900" },
  digitalMarketing: { Icon: SiMeta, color: "#0866FF" },
};

export const TechBrandIcon = ({ name, size = ICON_PX }) => {
  const item = techIcons[name];
  if (!item) {
    return (
      <div className={BOX} aria-hidden>
        <Layers size={size * 0.65} color="#184a88" strokeWidth={1.75} />
      </div>
    );
  }
  const { Icon, color } = item;
  return (
    <div className={BOX} aria-hidden>
      <Icon size={size} color={color} title="" />
    </div>
  );
};

export default TechBrandIcon;
