import Button from "../common/Button";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#c5ff4a] py-20 text-[#101a3e]">
      <div className="pointer-events-none absolute -right-20 -top-48 h-[500px] w-[500px] rounded-full border border-[#101a3e]/15" />
      <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[.25em]">Have a business to grow?</p>
          <h2 className="font-display text-4xl font-bold leading-tight tracking-[-.05em] sm:text-5xl">
            Let’s make your next<br />move your best one.
          </h2>
        </div>
        <Button to="/contact" variant="dark">Talk to our team</Button>
      </div>
    </section>
  );
}
