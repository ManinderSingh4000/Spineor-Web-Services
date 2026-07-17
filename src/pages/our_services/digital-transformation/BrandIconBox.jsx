import {
  SiMailchimp,
  SiAppstore,
  SiContentstack,
  SiAdobe,
  SiGoogleads,
  SiGooglesearchconsole,
  SiYoutube,
  SiInstagram,
  SiFacebook,
  SiAsana,
  SiGoogleanalytics,
  SiSemrush,
  SiYoast,
} from "react-icons/si";
import {
  Search,
  Compass,
  Palette,
  Megaphone,
  LineChart,
} from "lucide-react";

const BOX = "w-14 h-14 shrink-0 flex items-center justify-center";
const ICON_PX = 36;

const serviceIcons = {
  emailMarketing: { Icon: SiMailchimp, color: "#FFE01B" },
  aso: { Icon: SiAppstore, color: "#0D96F6" },
  contentMarketing: { Icon: SiContentstack, color: "#E74C3C" },
  branding: { Icon: SiAdobe, color: "#FF0000" },
  ppc: { Icon: SiGoogleads, color: "#4285F4" },
  seo: { Icon: SiGooglesearchconsole, color: "#458CF5" },
  videoMarketing: { Icon: SiYoutube, color: "#FF0000" },
  smm: { Icon: SiInstagram, color: "#E4405F" },
  smo: { Icon: SiFacebook, color: "#1877F2" },
};

const toolIcons = {
  asana: { Icon: SiAsana, color: "#F06A6A" },
  facebook: { Icon: SiFacebook, color: "#1877F2" },
  googleAnalytics: { Icon: SiGoogleanalytics, color: "#E37400" },
  googleAds: { Icon: SiGoogleads, color: "#4285F4" },
  mailchimp: { Icon: SiMailchimp, color: "#FFE01B" },
  semrush: { Icon: SiSemrush, color: "#FF642D" },
  yoast: { Icon: SiYoast, color: "#A4286A" },
  youtube: { Icon: SiYoutube, color: "#FF0000" },
};

const wayWeWorkIcons = {
  research: { Icon: Search, color: "#184a88" },
  positioning: { Icon: Compass, color: "#184a88" },
  creative: { Icon: Palette, color: "#184a88" },
  marketing: { Icon: Megaphone, color: "#184a88" },
  management: { Icon: LineChart, color: "#184a88" },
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
