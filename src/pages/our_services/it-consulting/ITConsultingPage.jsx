import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./itConsultingPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import ITConsultingHero from "./ITConsultingHero";

const ITConsultingPage = () => (
  <ServiceOfferingPage
    eyebrow="IT Consulting"
    title="Drive"
    titleHighlight="business transformation with expert IT consulting solutions"
    subtitle="Strategy, optimization, cloud, security, and governance—delivered by consultants who align technology with measurable business outcomes."
    servicesIntro="Optimize your operations, enhance your technology strategy, and unlock innovation with tailored consulting that delivers measurable results and long-term growth."
    processSubtitle="Exploring every possibility at every stage—from assessment through adoption and ongoing optimization."
    ctaText="Tell us about your IT challenges—we'll help you build a roadmap that drives innovation and scalability."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={ITConsultingHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default ITConsultingPage;
