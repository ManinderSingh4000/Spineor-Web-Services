export const ourServicesColumns = [
  [
    {
      label: "Artificial Intelligence",
      path: "/our-services/artificial-intelligence",
      icon: "ai",
    },
    {
      label: "Software Development",
      path: "/our-services/software-development",
      icon: "software",
    },
    {
      label: "Cloud Services",
      path: "/our-services/cloud-services",
      icon: "cloud",
    },
    {
      label: "IT Consulting",
      path: "/our-services/it-consulting",
      icon: "consulting",
    },
    {
      label: "Cloud Managed Services",
      path: "/our-services/cloud-managed-services",
      icon: "cloudManaged",
    },
  ],
  [
    {
      label: "Digital Transformation",
      path: "/our-services/digital-transformation",
      icon: "digitalTransformation",
    },
    {
      label: "Blockchain Services",
      path: "/our-services/blockchain-services",
      icon: "blockchain",
    },
    {
      label: "Devops",
      path: "/our-services/devops",
      icon: "devops",
    },
  ],
  [
    {
      label: "Mobile App Development",
      path: "/our-services/mobile-app-development",
      icon: "mobile",
    },
    {
      label: "Data Science",
      path: "/our-services/data-science",
      icon: "dataScience",
    },
    {
      label: "Data Analytics",
      path: "/our-services/data-analytics",
      icon: "dataScience",
    },
    {
      label: "Ideation and Design Strategy",
      path: "/our-services/ideation-design-strategy",
      icon: "ideation",
    },
    {
      label: "IoT App Development",
      path: "/our-services/iot-app-development",
      icon: "iot",
    },
  ],
];

export const ourServicesMenuItems = ourServicesColumns.flat();

export const ourServicesMeta = Object.fromEntries(
  ourServicesMenuItems.map((item) => [
    item.path.replace("/our-services/", ""),
    item,
  ]),
);
