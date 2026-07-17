import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./layouts/Navbar/Navbar.jsx";
import Footer from "./layouts/Footer/Footer.jsx";
import ScrollToHash from "./layouts/ScrollToHash.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const Jobs = lazy(() => import("./pages/Jobs.jsx"));
const About = lazy(() => import("./pages/AboutPage.jsx"));
const RecruitmentSolutions = lazy(() => import("./pages/RecruitmentSolutions.jsx"));
const ITTechnologyStaffing = lazy(() => import("./pages/ITTechnologyStaffing.jsx"));
const WorkforceAndEmploymentSolutions = lazy(() => import("./pages/WorkforceAndEmploymentSolutions.jsx"));
const StrategicTalentSolutions = lazy(() => import("./pages/StrategicTalentSolutions.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Technology = lazy(() => import("./pages/Industries/Technology.jsx"));
const FinanceTech = lazy(() => import("./pages/Industries/FinanceTech.jsx"));
const Healthcare = lazy(() => import("./pages/find_a_job/professional_jobs/healthcare.jsx"));
const ECommerceRetail = lazy(() => import("./pages/Industries/ECommerceRetail.jsx"));
const ManufacturingSkilled = lazy(() => import("./pages/Industries/ManufacturingSkilled.jsx"));
const DigitalBusinesses = lazy(() => import("./pages/Industries/DigitalBusinesses.jsx"));
const JobApply = lazy(() => import("./pages/JobApply.jsx"));
const JobDetails = lazy(() => import("./pages/JobDetails.jsx"));
const FaqPage = lazy(() => import("./pages/FaqPage.jsx"));
const OfficeLocation = lazy(() => import("./officelocations/OfficeLocation.jsx"));
const Edi = lazy(() => import("./pages/about/edi.jsx"));
const OurSponsership = lazy(() => import("./pages/about/our-sponsership.jsx"));
const Sustainability = lazy(() => import("./pages/about/sustainability.jsx"));
const EdiReports = lazy(() => import("./pages/resources/edi.jsx"));
const EmployerBrandResearch = lazy(() => import("./pages/resources/employer-brand-research.jsx"));
const SalaryTrends = lazy(() => import("./pages/resources/salary_trends.jsx"));
const StartupHiring = lazy(() => import("./pages/resources/startup_hiring.jsx"));
const TalentInsights = lazy(() => import("./pages/resources/talent_insights.jsx"));
const TalentPulse = lazy(() => import("./pages/resources/talent-pulse.jsx"));
const WorkMonitor = lazy(() => import("./pages/resources/work-monitor.jsx"));
const WorkforceInsights = lazy(() => import("./pages/resources/workforce_insights.jsx"));
const ContractRoles = lazy(() => import("./pages/find_a_job/contract_roles.jsx"));
const CurrentOpenings = lazy(() => import("./pages/find_a_job/current_openings.jsx"));
const CxoRoles = lazy(() => import("./pages/find_a_job/cxo_roles.jsx"));
const PermanentRoles = lazy(() => import("./pages/find_a_job/permanent_roles.jsx"));
const EngineeringPage = lazy(() => import("./pages/find_a_job/operational_jobs/engineering.jsx"));
const Manufactor = lazy(() => import("./pages/find_a_job/operational_jobs/manufactoring.jsx"));
const Supply_Chain = lazy(() => import("./pages/find_a_job/operational_jobs/supply_chain_logistic.jsx"));
const Banking = lazy(() => import("./pages/find_a_job/professional_jobs/banking.jsx"));
const Education = lazy(() => import("./pages/find_a_job/professional_jobs/education.jsx"));
const Finance_accounting = lazy(() => import("./pages/find_a_job/professional_jobs/finance_accounting.jsx"));
const HR_Admin_support = lazy(() => import("./pages/find_a_job/professional_jobs/hr_admin_support.jsx"));
const Ites_gcc = lazy(() => import("./pages/find_a_job/professional_jobs/ites_gcc.jsx"));
const Legal_and_compliance = lazy(() => import("./pages/find_a_job/professional_jobs/legal_&_compliance.jsx"));
const Sales_and_marketing = lazy(() => import("./pages/find_a_job/professional_jobs/sales_&_marketing.jsx"));
const Banking_finance_sales_job = lazy(() => import("./pages/find_a_job/ongoing_hiring_drive/bancking_finance_sales_job.jsx"));
const Finance_product_sales_job = lazy(() => import("./pages/find_a_job/ongoing_hiring_drive/financial_product_sales_jobs.jsx"));
const Testimonial = lazy(() => import("./pages/resources/testimonial/page.jsx"));
const AudioLibrary = lazy(() => import("./pages/resources/audio_library/page.jsx"));
const EmployerBranding = lazy(() => import("./pages/resources/blogs/employer_branding.jsx"));
const HrTrends = lazy(() => import("./pages/resources/blogs/hr_trends.jsx"));
const WorkforceManagement = lazy(() => import("./pages/resources/blogs/workspace_managerment.jsx"));
const BlogsPage = lazy(() => import("./pages/resources/blogs/page.tsx"));
const BlogPostPage = lazy(() => import("./pages/resources/blogs/BlogPostPage.jsx"));
const IndustryInsights = lazy(() => import("./pages/resources/press_rooms/industry_insights.jsx"));
const Engineering = lazy(() => import("./pages/for_talent/operational/engineering.jsx"));
const Manufacturing_talent = lazy(() => import("./pages/for_talent/operational/manufacturing.jsx"));
const SupplyChain_Talent = lazy(() => import("./pages/for_talent/operational/supply_chain.jsx"));
const BankingFinanceSales = lazy(() => import("./pages/for_talent/professional/banking_finance_sales.jsx"));
const FinanceAccounting = lazy(() => import("./pages/for_talent/professional/finance_accounting.jsx"));
const HrSupport = lazy(() => import("./pages/for_talent/professional/hr_support.jsx"));
const ItesGcc = lazy(() => import("./pages/for_talent/professional/Ites_gcc.jsx"));
const LegalCompliance = lazy(() => import("./pages/for_talent/professional/Legal_Compliance.jsx"));
const Pharma = lazy(() => import("./pages/for_talent/professional/pharma.jsx"));
const SalesMarketing = lazy(() => import("./pages/for_talent/professional/sales_marketing.jsx"));
const Retail_App = lazy(() => import("./pages/for_talent/professional/retail.jsx"));
const ExecutiveCxo = lazy(() => import("./pages/for_talent/executive/page.jsx"));
const Job_Scam = lazy(() => import("./pages/for_talent/career_advice/job_scam.jsx"));
const Interview_Tips_ = lazy(() => import("./pages/for_talent/career_advice/Interview_Tips.jsx"));
const Job_Profiles_ = lazy(() => import("./pages/for_talent/career_advice/Job_Profiles.jsx"));
const Career_Tips_Amor = lazy(() => import("./pages/for_talent/career_advice/Career_Tips.jsx"));
const Career_Advice_ = lazy(() => import("./pages/for_talent/career_advice/Career_Advice.jsx"));
const Job_Search_Advice_ = lazy(() => import("./pages/for_talent/career_advice/Job_Search_Advice.jsx"));
const Job_Seeker_Toolkit_ = lazy(() => import("./pages/for_talent/career_advice/Job_Seeker_Toolkit.jsx"));
const Resume_Tips = lazy(() => import("./pages/for_talent/career_advice/Resume_Tips.jsx"));
const Submit_Vacancy = lazy(() => import("./pages/for_employer/submit_vacancy.jsx"));
const Callback = lazy(() => import("./pages/for_employer/request_callback.jsx"));
const Enterprise = lazy(() => import("./pages/for_employer/enterprise/page.jsx"));
const Executive_Search = lazy(() => import("./pages/for_employer/our_services/executive_search.jsx"));
const HireToRetire = lazy(() => import("./pages/for_employer/our_services/hire_to_retire.jsx"));
const Managed_Services = lazy(() => import("./pages/for_employer/our_services/managed_services.jsx"));
const Payroll = lazy(() => import("./pages/for_employer/our_services/payroll.jsx"));
const PermanentRecruitement = lazy(() => import("./pages/for_employer/our_services/permanent_recruitement.jsx"));
const WorkforceAdvisory = lazy(() => import("./pages/for_employer/our_services/workspace_advisory.jsx"));
const TempRecruitment = lazy(() => import("./pages/for_employer/our_services/temp_recruitment.jsx"));
const Talent_Export = lazy(() => import("./pages/for_employer/our_services/Talent_export.jsx"));
const TalentAcquisition = lazy(() => import("./pages/for_employer/our_services/talent_acquisition.jsx"));
const SavedJobs = lazy(() => import("./pages/saved_jobs/page.jsx"));
const Operational = lazy(() => import("./pages/for_talent/Operational.jsx"));
const Professional = lazy(() => import("./pages/for_talent/Professional.jsx"));
const Digital = lazy(() => import("./pages/digital.jsx"));
const OurSolutions = lazy(() => import("./pages/for_employer/our_services/our_solutions.jsx"));
const EmployersPage = lazy(() => import("./pages/for_employer/EmployersPage.jsx"));
const SubmitResumePage = lazy(() => import("./pages/SubmitResumePage.jsx"));
const AboutPage = lazy(() => import("../src/pages/AboutPage.jsx"));
const TermsPage = lazy(() => import("./pages/TermsPage.jsx"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage.jsx"));
const DisclaimerPage = lazy(() => import("./pages/DisclaimerPage.jsx"));
const ServicePage = lazy(() => import("./pages/our_services/ServicePage.jsx"));
const ArtificialIntelligence = lazy(() => import("./pages/our_services/ArtificialIntelligence.jsx"));
const MobileAppDevelopment = lazy(() => import("./pages/our_services/MobileAppDevelopment.jsx"));
const SoftwareDevelopment = lazy(() => import("./pages/our_services/SoftwareDevelopment.jsx"));
const DigitalTransformation = lazy(() => import("./pages/our_services/DigitalTransformation.jsx"));
const DataScience = lazy(() => import("./pages/our_services/DataScience.jsx"));
const DataAnalytics = lazy(() => import("./pages/our_services/DataAnalytics.jsx"));
const CloudServices = lazy(() => import("./pages/our_services/CloudServices.jsx"));
const BlockchainServices = lazy(() => import("./pages/our_services/BlockchainServices.jsx"));
const IdeationDesignStrategy = lazy(() => import("./pages/our_services/IdeationDesignStrategy.jsx"));
const ITConsulting = lazy(() => import("./pages/our_services/ITConsulting.jsx"));
const Devops = lazy(() => import("./pages/our_services/Devops.jsx"));
const IotAppDevelopment = lazy(() => import("./pages/our_services/IotAppDevelopment.jsx"));
const CloudManagedServices = lazy(() => import("./pages/our_services/CloudManagedServices.jsx"));

function App() {
  return (
    <>
      <ScrollToHash />
      <Navbar />

      <Suspense fallback={<div className="flex justify-center items-center h-screen">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/jobs" element={<Jobs />} /> */}

          <Route path="/find_a_job" element={<CurrentOpenings />} />
          <Route path="/submit-a-resume" element={<SubmitResumePage />} />
          <Route path="/jobs" element={<PermanentRoles />} />
          <Route path="/jobs/cxo" element={<CxoRoles />} />
          <Route path="jobs/permanent" element={<PermanentRoles />} />

          <Route
            path="/jobs/operational/engineering"
            element={<EngineeringPage />}
          />
          <Route
            path="/jobs/operational/manufacturing"
            element={<Manufactor />}
          />
          <Route
            path="/jobs/operational/supply_chain"
            element={<Supply_Chain />}
          />

          <Route path="/jobs/operational/banking-sales" element={<Banking />} />
          <Route path="/jobs/operational/education" element={<Education />} />
          <Route
            path="/jobs/operational/finance_accounting"
            element={<Finance_accounting />}
          />
          <Route path="/jobs/operational/healthcare" element={<Healthcare />} />
          <Route
            path="/jobs/operational/hr_admin_support"
            element={<HR_Admin_support />}
          />
          <Route path="/jobs/operational/ites_gcc" element={<Ites_gcc />} />
          <Route
            path="/jobs/operational/legal_and_compliance"
            element={<Legal_and_compliance />}
          />
          <Route
            path="/jobs/operational/sales-marketing"
            element={<Sales_and_marketing />}
          />

          <Route
            path="/jobs/ongoing_hiring_drive/banking_finance_sales_job"
            element={<Banking_finance_sales_job />}
          />
          <Route
            path="/jobs/ongoing_hiring_drive/financial_product_sales_job"
            element={<Finance_product_sales_job />}
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/recruitment-solutions"
            element={<RecruitmentSolutions />}
          />
          <Route
            path="/it-technology-staffing"
            element={<ITTechnologyStaffing />}
          />
          <Route
            path="/workforce-employment-solutions"
            element={<WorkforceAndEmploymentSolutions />}
          />
          <Route
            path="/strategic-talent-solutions"
            element={<StrategicTalentSolutions />}
          />
          {/* <Route path="/industries" element={<Industries />} /> */}
          <Route path="/industries/technology" element={<Technology />} />
          <Route path="/industries/finance-tech" element={<FinanceTech />} />
          <Route path="/industries/healthcare" element={<Healthcare />} />
          <Route
            path="/industries/E-commerce-retail"
            element={<ECommerceRetail />}
          />
          <Route
            path="/industries/manufacturing-skilled"
            element={<ManufacturingSkilled />}
          />
          <Route
            path="/industries/startups-digital-businesses"
            element={<DigitalBusinesses />}
          />
          <Route path="/login" element={<Navigate to="/submit-a-resume" replace />} />
          <Route path="/register" element={<Navigate to="/submit-a-resume" replace />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          <Route path="/job-apply/:id" element={<JobApply />} />
          <Route path="/job-details/:id" element={<JobDetails />} />
          <Route path="/faqs" element={<FaqPage />} />
          {/*  */}

          <Route path="/offices/:country/:city" element={<OfficeLocation />} />

          <Route path="/about/edi" element={<Edi />} />
          <Route path="/about/our-sponsorships" element={<OurSponsership />} />
          <Route path="/about/sustainability" element={<Sustainability />} />

          <Route path="/resources/edi-reports" element={<EdiReports />} />

          <Route path="/jobs/contract" element={<ContractRoles />} />

          <Route
            path="/resources/employer-brand-research"
            element={<EmployerBrandResearch />}
          />

          <Route path="/resources/salary-trends" element={<SalaryTrends />} />

          <Route path="/resources/startup-hiring" element={<StartupHiring />} />

          <Route path="/resources/talent-insights" element={<TalentInsights />} />

          <Route path="/resources/talent-pulse" element={<TalentPulse />} />
          <Route path="/resources/work-monitor" element={<WorkMonitor />} />
          <Route path="/resources/workforce_insights" element={<WorkforceInsights />} />

          <Route path="/resources/testimonial" element={<Testimonial />} />
          <Route path="/resources/audio-library" element={<AudioLibrary />} />
          <Route path="/resources/blogs" element={<BlogsPage />} />
          <Route path="/resources/blogs/:slug" element={<BlogPostPage />} />

          <Route
            path="/resources/blogs/employer-branding"
            element={<EmployerBranding />}
          />

          <Route path="/resources/blogs/hr-trends" element={<HrTrends />} />
          <Route
            path="/resources/blogs/workforce-management"
            element={<WorkforceManagement />}
          />

          <Route
            path="/resources/press_rooms/industry-insights"
            element={<IndustryInsights />}
          />

          <Route path="/for_talent/operational/engineering" element={<Engineering />} />
          <Route path="/for_talent/operational/manufacturing" element={<Manufacturing_talent />} />
          <Route path="/for_talent/operational/supply_chain" element={<SupplyChain_Talent />} />

          <Route path="/for_talent/banking" element={<BankingFinanceSales />} />
          <Route path="/for_talent/finance" element={<FinanceAccounting />} />
          <Route path="/for_talent/hr" element={<HrSupport />} />
          <Route path="/for_talent/ites" element={<ItesGcc />} />
          <Route path="/for_talent/legal" element={<LegalCompliance />} />

          <Route path="/for_talent/pharma" element={<Pharma />} />
          <Route path="/for_talent/sales" element={<SalesMarketing />} />
          <Route path="/for_talent/retail" element={<Retail_App />} />
          <Route path="/for_talent/executive" element={<ExecutiveCxo />} />

          <Route path="/career_advice" element={<Career_Advice_ />} />
          <Route path="/career_advice/scams" element={<Job_Scam />} />
          <Route path="/career_advice/tests" element={<Job_Profiles_ />} />
          <Route path="/career_advice/career-tips" element={<Career_Tips_Amor />} />
          <Route path="/career_advice/career_tips" element={<Career_Tips_Amor />} />
          <Route path="/career_advice/interview" element={<Interview_Tips_ />} />
          <Route path="/career_advice/profiles" element={<Job_Profiles_ />} />
          <Route path="/career_advice/job-search" element={<Job_Search_Advice_ />} />
          <Route path="/career_advice/toolkit" element={<Job_Seeker_Toolkit_ />} />
          <Route path="/career_advice/resume" element={<Resume_Tips />} />


          <Route path="/for_employer" element={<EmployersPage />} />
          <Route path="/for_employer/submit_vacancy" element={<Callback />} />
          <Route path="/for_employer/callback" element={<Callback />} />

          <Route path="for_employer/operational/engineering" element={<Engineering />} />
          <Route path="for_employer/operational/manfacturing" element={<Manufacturing_talent />} />
          <Route path="for_employer/operational/supply_chain" element={<SupplyChain_Talent />} />

          <Route path="for_employer/banking" element={<BankingFinanceSales />} />
          <Route path="for_employer/finance" element={<FinanceAccounting />} />
          <Route path="for_employer/hr" element={<HrSupport />} />
          <Route path="for_employer/ites" element={<ItesGcc />} />
          <Route path="for_employer/legal" element={<LegalCompliance />} />
          <Route path="for_employer/pharma" element={<Pharma />} />
          <Route path="for_employer/sales" element={<SalesMarketing />} />
          <Route path="for_employer/retail" element={<Retail_App />} />
          <Route path="for_employer/executive" element={<ExecutiveCxo />} />

          <Route path="/for_employer/enterprise" element={<Enterprise />} />
          <Route path="/for_employer/our-solutions" element={<OurSolutions />} />


          <Route path="/services/executive-search" element={<Executive_Search />} />
          <Route path="/services/hire-to-retire" element={<HireToRetire />} />
          <Route path="/services/managed-services" element={<Managed_Services />} />
          <Route path="/services/payroll" element={<Payroll />} />
          <Route path="/services/perm-recruitment" element={<PermanentRecruitement />} />
          <Route path="/services/talent_export" element={<Talent_Export />} />
          <Route path="/services/talent-acquisition" element={<TalentAcquisition />} />
          <Route path="/services/temp_recruit" element={<TempRecruitment />} />
          <Route path="/services/workspace-advisory" element={<WorkforceAdvisory />} />


          <Route path="/saved_jobs" element={<SavedJobs />} />
          <Route path="/for_talent/operational" element={<Operational />} />
          <Route path="/for_talent/professional" element={<Professional />} />
          <Route path="/spineor-digital" element={<Digital />} />
          <Route path="/for_talent/digital" element={<Digital />} />

          <Route path="/for_employer/operational" element={<Operational />} />
          <Route path="/for_employer/professional" element={<Professional />} />
          <Route path="/for_employer/digital" element={<Digital />} />
          <Route path="/for_employer/our_services" element={<OurSolutions />} />
          <Route path="/our-services/artificial-intelligence" element={<ArtificialIntelligence />} />
          <Route path="/our-services/mobile-app-development" element={<MobileAppDevelopment />} />
          <Route path="/our-services/software-development" element={<SoftwareDevelopment />} />
          <Route path="/our-services/digital-transformation" element={<DigitalTransformation />} />
          <Route path="/our-services/data-science" element={<DataScience />} />
          <Route path="/our-services/data-analytics" element={<DataAnalytics />} />
          <Route path="/our-services/cloud-services" element={<CloudServices />} />
          <Route path="/our-services/cloud-managed-services" element={<CloudManagedServices />} />
          <Route path="/our-services/it-consulting" element={<ITConsulting />} />
          <Route path="/our-services/devops" element={<Devops />} />
          <Route path="/our-services/iot-app-development" element={<IotAppDevelopment />} />
          <Route path="/our-services/blockchain-services" element={<BlockchainServices />} />
          <Route
            path="/our-services/ideation-design-strategy"
            element={<IdeationDesignStrategy />}
          />
          <Route
            path="/our-services/data-science-analytics"
            element={<Navigate to="/our-services/data-science" replace />}
          />
          <Route path="/our-services/:slug" element={<ServicePage />} />
          <Route path="/about/our_history" element={<AboutPage />} />



          {/* Optional: 404 */}
          <Route path="*" element={<h1 className="p-6">Page Not Found</h1>} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;
