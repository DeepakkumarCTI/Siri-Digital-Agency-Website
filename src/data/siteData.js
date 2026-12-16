import {
  Instagram,
  Facebook,
  Youtube,
  Search,
  Globe2,
} from "lucide-react";

export const siteInfo = {
  name: "SIRI Digital Marketing Agency",
  shortName: "SIRI",
  tagline: "Digital Marketing Agency",
  phone: "+91 99943 30989",
  phoneLink: "+919994330989",
  whatsapp: "919994330989",
  email: "info@digitalpro.in",
  address:
    "No.247, 1st Floor, 6th St, OPP.Shree Devi Textile, Cross Cut Road, Gandhipuram, Coimbatore - 641 012",
  city: "Coimbatore, Tamil Nadu",
};

export const navigation = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Catalog", path: "/catalog" },
  { label: "Contact", path: "/contact" },
];

// NOTE: startingPrice and priceUnit are DEMO values.
// Replace them with your real rates later. Set startingPrice to
// null to show "Custom quote" instead of a number.
export const services = [
  {
    id: "instagram-ads",
    number: "01",
    title: "Instagram Ads",
    shortTitle: "Instagram",
    category: "Social Media Advertising",
    shortDesc: "Grow your brand on Instagram",
    description:
      "Reach the right audience, build a community and turn attention into meaningful business enquiries.",
    icon: Instagram,
    iconBg: "bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]",
    startingPrice: 15000, // DEMO
    priceUnit: "/ month", // DEMO
    details: [
      "Audience-focused campaign planning",
      "Creative ad direction",
      "Campaign setup and optimisation",
      "Enquiry and reach-focused strategy",
    ],
  },
  {
    id: "facebook-ads",
    number: "02",
    title: "Facebook Ads",
    shortTitle: "Facebook",
    category: "Social Media Advertising",
    shortDesc: "Reach the right audience",
    description:
      "Promote your products and services with targeted campaigns designed to connect with potential customers.",
    icon: Facebook,
    iconBg: "bg-[#1877F2]",
    startingPrice: 15000, // DEMO
    priceUnit: "/ month", // DEMO
    details: [
      "Campaign and audience planning",
      "Lead generation campaigns",
      "Ad creative guidance",
      "Performance monitoring",
    ],
  },
  {
    id: "youtube-ads",
    number: "03",
    title: "YouTube Ads",
    shortTitle: "YouTube",
    category: "Video Advertising",
    shortDesc: "Boost your video presence",
    description:
      "Introduce your brand to viewers through engaging video advertising and audience targeting.",
    icon: Youtube,
    iconBg: "bg-[#FF0000]",
    startingPrice: 20000, // DEMO
    priceUnit: "/ month", // DEMO
    details: [
      "Video campaign planning",
      "Audience targeting",
      "Brand awareness campaigns",
      "Campaign performance review",
    ],
  },
  {
    id: "google-ads",
    number: "04",
    title: "Google Ads",
    shortTitle: "Google",
    category: "Search Advertising",
    shortDesc: "Get more customers with Google Ads",
    description:
      "Connect with people actively searching for products and services like yours on Google.",
    icon: Search,
    iconBg: "bg-[#4285F4]",
    startingPrice: 18000, // DEMO
    priceUnit: "/ month", // DEMO
    details: [
      "Keyword and campaign planning",
      "Search advertising setup",
      "Location-focused targeting",
      "Ongoing optimisation",
    ],
  },
  {
    id: "website-creation",
    number: "05",
    title: "Website Creation",
    shortTitle: "Websites",
    category: "Website Development",
    shortDesc: "Build a professional website",
    description:
      "Build a professional online presence with a responsive website that introduces your business clearly.",
    icon: Globe2,
    iconBg: "bg-[#2563EB]",
    startingPrice: 25000, // DEMO
    priceUnit: "one-time", // DEMO
    details: [
      "Responsive website design",
      "Business information pages",
      "Mobile-friendly experience",
      "Contact and enquiry integration",
    ],
  },
];