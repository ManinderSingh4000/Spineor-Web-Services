import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./cloudServicesPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import CloudServicesHero from "./CloudServicesHero";

const CloudServicesPage = () => (
  <ServiceOfferingPage
    eyebrow="Cloud Services"
    title="Revolutionize your"
    titleHighlight="business with cutting-edge cloud services"
    subtitle="Strategy, migration, security, and cloud-native development—so your infrastructure scales with ambition and stays cost-efficient."
    servicesIntro="End-to-end cloud capabilities that help organizations modernize workloads, strengthen governance, and accelerate innovation."
    processSubtitle="Exploring every possibility at every stage—from cloud vision through optimized, cloud-native delivery."
    ctaText="Tell us about your cloud goals—we'll design a migration and operations plan tailored to your stack and budget."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={CloudServicesHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default CloudServicesPage;
