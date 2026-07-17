import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./devopsPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import DevopsHero from "./DevopsHero";

const DevopsPage = () => (
  <ServiceOfferingPage
    eyebrow="DevOps"
    title="Accelerate innovation with seamless"
    titleHighlight="DevOps solutions"
    subtitle="CI/CD, infrastructure as code, observability, and DevSecOps—so your teams ship faster with reliability built in."
    servicesIntro="Optimize your software development lifecycle and enhance collaboration between development and operations with tailored DevOps services for faster, more reliable delivery."
    processSubtitle="Exploring every possibility at every stage—from strategy and automation through deployment and ongoing support."
    ctaText="Tell us about your delivery pipeline—we'll help you automate, secure, and scale DevOps across your organization."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={DevopsHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default DevopsPage;
