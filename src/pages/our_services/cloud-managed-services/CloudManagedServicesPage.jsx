import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./cloudManagedServicesPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import CloudManagedServicesHero from "./CloudManagedServicesHero";

const CloudManagedServicesPage = () => (
  <ServiceOfferingPage
    eyebrow="Cloud Managed Services"
    title="Maximize efficiency and performance with expert"
    titleHighlight="cloud management"
    subtitle="Infrastructure management, 24/7 monitoring, security, DR, and cost optimization—so your cloud runs reliably while your team focuses on innovation."
    servicesIntro="Comprehensive managed services that keep your cloud secure, optimized, and always available—with measurable results and long-term operational excellence."
    processSubtitle="Exploring every possibility at every stage—from assessment and strategy through continuous enhancement."
    ctaText="Tell us about your cloud estate—we'll design a managed services plan that maximizes uptime and controls cost."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={CloudManagedServicesHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default CloudManagedServicesPage;
