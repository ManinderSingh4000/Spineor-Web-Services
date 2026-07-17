import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./dataSciencePageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import DataScienceHero from "./DataScienceHero";

const DataSciencePage = () => (
  <ServiceOfferingPage
    eyebrow="Data Science"
    title="Empowering"
    titleHighlight="decisions with data-driven insights"
    subtitle="Machine learning, engineering, and cloud pipelines—built to transform raw data into predictions and products that scale."
    servicesIntro="Data analytics and tailored solutions that help organizations unlock value from complex datasets."
    processSubtitle="Exploring every possibility at every step—from collection through production-ready data platforms."
    ctaText="Let's discuss your data science roadmap and build models that deliver measurable outcomes."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={DataScienceHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default DataSciencePage;
