import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./blockchainServicesPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import BlockchainServicesHero from "./BlockchainServicesHero";

const BlockchainServicesPage = () => (
  <ServiceOfferingPage
    eyebrow="Blockchain Services"
    title="Revolutionize your"
    titleHighlight="business with advanced blockchain solutions"
    subtitle="Consulting, smart contracts, DApps, and security audits—built for transparency, trust, and real-world integration with your existing systems."
    servicesIntro="Blockchain capabilities that bring transparency, security, and automation to processes—from strategy through long-term network support."
    processSubtitle="Exploring every possibility at every stage—from adoption planning through continuous monitoring and optimization."
    ctaText="Share your blockchain vision—we'll help you choose the right chain, architecture, and delivery path."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={BlockchainServicesHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default BlockchainServicesPage;
