import { Helmet } from "react-helmet-async";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { siteInfo } from "../data/siteData";

const sections = [
  {
    title: "1. Scope of Services",
    body: "SIRI Digital Marketing Agency provides digital advertising (Instagram Ads, Facebook Ads, YouTube Ads, Google Ads) and responsive website creation services as agreed in individual project proposals or service agreements.",
  },
  {
    title: "2. Ad Spend & Platform Policies",
    body: "Paid advertising budgets are separate from agency management fees unless explicitly stated in writing. All ad campaigns are subject to the approval policies and guidelines of Meta, Google, and YouTube.",
  },
  {
    title: "3. Client Responsibilities",
    body: "Clients agree to provide accurate business details, brand assets, timely feedback, and valid access to required ad or domain accounts so campaigns and websites can be delivered on schedule.",
  },
  {
    title: "4. Payments & Revisions",
    body: "Project timelines, milestone payments, and included revision rounds are outlined prior to project kickoff. Delays in approvals or asset delivery may shift launch dates accordingly.",
  },
  {
    title: "5. Intellectual Property",
    body: "Upon full payment, final website deliverables and approved campaign creatives created specifically for your business are licensed or transferred as agreed. Third-party fonts, stock assets, or software remain subject to their respective licenses.",
  },
  {
    title: "6. Limitation of Liability & Governing Law",
    body: "While we apply proven strategies to maximize reach and conversions, specific ad performance depends on market conditions and platform algorithms. These terms are governed by the laws of India, with jurisdiction in Coimbatore, Tamil Nadu.",
  },
];

export default function TermsAndConditions() {
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Terms & Conditions | SIRI Digital Marketing Agency</title>
        <meta
          name="description"
          content="Terms and Conditions for SIRI Digital Marketing Agency in Coimbatore."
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
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-xs font-medium text-[#78716C]">
            Last updated: December 2026 · {siteInfo.name}
          </p>

          <p className="mt-5 text-sm leading-7 text-[#44403C]">
            By accessing this website or engaging {siteInfo.name} for digital
            marketing or website development services, you agree to the
            following terms and conditions.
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
