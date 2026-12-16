import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { siteInfo } from "../data/siteData";

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you contact us through our website enquiry form, email, phone, or WhatsApp, we may collect your name, email address, phone number, business name, and project details that you voluntarily provide.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use the information you share solely to respond to your enquiries, prepare digital marketing or website proposals, deliver contracted services, and communicate project updates.",
  },
  {
    title: "3. Enquiry Form & WhatsApp Redirect",
    body: "Submitting our contact form prepares a pre-filled message that opens directly in WhatsApp. We do not store form submissions in a public database on this website.",
  },
  {
    title: "4. Third-Party Platforms & Cookies",
    body: "Our website may use essential technical storage and links to third-party platforms such as WhatsApp, Instagram, Facebook, YouTube, and Google. When you interact with those platforms, their respective privacy policies apply.",
  },
  {
    title: "5. Data Security & Retention",
    body: "We take reasonable administrative and technical measures to protect your contact and business information from unauthorized access, and we retain it only as long as necessary to serve you or meet legal obligations.",
  },
  {
    title: "6. Your Rights & Contact",
    body: `You may request access to, correction of, or deletion of your personal contact details at any time by emailing ${siteInfo.email} or calling ${siteInfo.phone}.`,
  },
];

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Privacy Policy | SIRI Digital Marketing Agency</title>
        <meta
          name="description"
          content="Privacy Policy for SIRI Digital Marketing Agency in Coimbatore."
        />
      </Helmet>

      <section className="mx-auto max-w-[1520px] px-4 py-10 sm:px-6 lg:py-14">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#EFE4D6] bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-5">
            <button
              type="button"
              onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/"))}
              className="inline-flex items-center gap-2 rounded-full border border-[#E7D8C6] bg-[#FDF8F2] px-4 py-2 text-xs font-semibold text-[#1C1917] transition hover:border-[#6D1221] hover:text-[#6D1221]"
            >
              <ArrowLeft size={14} /> Back
            </button>
          </div>

          <h1 className="font-display text-3xl font-extrabold text-[#1C1917] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs font-medium text-[#78716C]">
            Last updated: December 2026 · {siteInfo.name}
          </p>

          <p className="mt-5 text-sm leading-7 text-[#44403C]">
            At {siteInfo.name}, we respect your privacy and are committed to
            protecting the personal and business information you share with us.
          </p>

          <div className="mt-8 space-y-6 border-t border-[#EFE4D6] pt-6">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-lg font-bold text-[#6D1221]">
                  {section.title}
                </h2>
                <p className="mt-1.5 text-sm leading-7 text-[#57534E]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#EFE4D6] bg-[#FDF8F2] p-5 text-xs leading-6 text-[#57534E]">
            <p className="font-bold text-[#1C1917]">{siteInfo.name}</p>
            <p>{siteInfo.address}</p>
            <p>
              Email: {siteInfo.email} · Phone: {siteInfo.phone}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
