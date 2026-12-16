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
  phone: "+91 99943 30989",
  phoneLink: "+919994330989",
  whatsapp: "919994330989",
  address:
    "No.247, 1st Floor, 6th St, Opp. Shree Devi Textile, Cross Cut Road, Gandhipuram, Coimbatore - 641 012",
  city: "Coimbatore, Tamil Nadu",
};

export const navigation = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Catalog", path: "/catalog" },
  { label: "Contact", path: "/contact" },
];

export const services = [
  {
    id: "instagram-ads",
    number: "01",
    title: "Instagram Ads",
    shortTitle: "Instagram",
    category: "Social media advertising",
    description:
      "Reach the right audience, build a community and turn attention into meaningful business enquiries.",
    icon: Instagram,
    gradient: "from-pink-500 to-orange-400",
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
    category: "Social media advertising",
    description:
      "Promote your products and services with targeted campaigns designed to connect with potential customers.",
    icon: Facebook,
    gradient: "from-blue-500 to-indigo-500",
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
    category: "Video advertising",
    description:
      "Introduce your brand to viewers through engaging video advertising and audience targeting.",
    icon: Youtube,
    gradient: "from-red-500 to-rose-600",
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
    category: "Search advertising",
    description:
      "Connect with people actively searching for products and services like yours on Google.",
    icon: Search,
    gradient: "from-cyan-400 to-blue-500",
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
    category: "Website development",
    description:
      "Build a professional online presence with a responsive website that introduces your business clearly.",
    icon: Globe2,
    gradient: "from-violet-500 to-fuchsia-500",
    details: [
      "Responsive website design",
      "Business information pages",
      "Mobile-friendly experience",
      "Contact and enquiry integration",
    ],
  },
];
