import ServiceOfferingPage from "../shared/ServiceOfferingPage";
import { stats, services, tools, wayWeWork } from "./dataAnalyticsPageData";
import { ServiceBrandIcon, ToolBrandIcon, WayWeWorkBrandIcon } from "./BrandIconBox";
import DataAnalyticsHero from "./DataAnalyticsHero";

const DataAnalyticsPage = () => (
  <ServiceOfferingPage
    eyebrow="Data Analytics"
    title="Turn data into"
    titleHighlight="actionable business intelligence"
    subtitle="Dashboards, reporting, and analytics programs that help leaders see clearly—and act with confidence."
    servicesIntro="Business intelligence and analytics services designed to measure, visualize, and improve performance."
    processSubtitle="Exploring every possibility at every step—from KPI discovery to dashboards your teams use daily."
    ctaText="Ready for clearer insights? We'll design analytics that align with how your business runs."
    stats={stats}
    services={services}
    tools={tools}
    wayWeWork={wayWeWork}
    Hero={DataAnalyticsHero}
    ServiceBrandIcon={ServiceBrandIcon}
    ToolBrandIcon={ToolBrandIcon}
    WayWeWorkBrandIcon={WayWeWorkBrandIcon}
  />
);

export default DataAnalyticsPage;
