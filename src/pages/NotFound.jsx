import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | SIRI Digital Marketing Agency</title>
      </Helmet>
      <section className="grid min-h-[65vh] place-items-center px-5 py-24 text-center">
        <div>
          <p className="font-display text-8xl font-extrabold tracking-tight text-[#6D1221] sm:text-9xl">
            404
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold text-[#1C1917]">
            This page went off the grid.
          </h1>
          <p className="mx-auto mt-3 max-w-md leading-7 text-[#57534E]">
            The page you’re looking for may have moved or no longer exists.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#6D1221] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#530D19]"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </section>
    </>
  );
}
