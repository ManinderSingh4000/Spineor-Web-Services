import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./ideationDesignPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import IdeationDesignHero from "./IdeationDesignHero";

const IdeationDesignPage = () => (
  <ServiceOfferingPage
    eyebrow="Ideation & Design Strategy"
    title="We produce"
    titleHighlight="designs to improve user experiences"
    subtitle="From research and wireframes to polished UI and brand systems—we turn concepts into digital experiences people love to use."
    servicesIntro="We assist you in transforming a basic concept into a far-fetched vision of digital design revolution."
    processSubtitle="Exploring every possibility at every stage—human-centered design from empathy through prototype."
    ctaText="Tell us about your product—we'll shape a design strategy that elevates usability and brand impact."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={IdeationDesignHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default IdeationDesignPage;
