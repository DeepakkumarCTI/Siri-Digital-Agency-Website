import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Helmet><title>Page Not Found | SIRI Digital Agency</title></Helmet>
      <section className="grid min-h-[65vh] place-items-center px-5 py-24 text-center">
        <div>
          <p className="font-display text-8xl font-bold tracking-[-.08em] text-[#c5ff4a] sm:text-9xl">404</p>
          <h1 className="mt-5 font-display text-3xl font-bold">This page went off the grid.</h1>
          <p className="mx-auto mt-4 max-w-md leading-7 text-white/55">The page you’re looking for may have moved or no longer exists.</p>
          <Link to="/" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#c5ff4a] px-7 py-4 text-sm font-extrabold text-[#101a3e]"><ArrowLeft size={17}/> Back to home</Link>
        </div>
      </section>
    </>
  );
}
