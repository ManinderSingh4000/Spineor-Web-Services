import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./iotAppPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import IotAppHero from "./IotAppHero";

const IotAppPage = () => (
  <ServiceOfferingPage
    eyebrow="IoT App Development"
    title="Empower your"
    titleHighlight="business with cutting-edge IoT solutions"
    subtitle="Consulting, custom apps, platforms, edge computing, analytics, and security—turn everyday devices into smart, connected systems."
    servicesIntro="Transform everyday devices into smart, connected solutions with innovative IoT development that drives automation, efficiency, and real-time data insights."
    processSubtitle="Exploring every possibility at every stage—from IoT strategy through secure, insight-driven operations."
    ctaText="Tell us about your connected product vision—we'll help you design, build, and scale your IoT ecosystem."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={IotAppHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default IotAppPage;
