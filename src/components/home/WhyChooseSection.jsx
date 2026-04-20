export default function WhyChooseSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <span className="text-xs text-primary font-semibold uppercase tracking-widest">
          Why Choose Us
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mt-4">
          Why Businesses <span className="text-primary">Trust Us</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mt-12 text-left">
          <div>✔ Customized solutions tailored to your business needs</div>
          <div>✔ Experienced and dedicated technical team</div>
          <div>✔ Affordable pricing suitable for startups and SMEs</div>
          <div>✔ On-time delivery with quality assurance</div>
          <div>✔ End-to-end support from planning to deployment</div>
          <div>✔ Long-term technology partnership approach</div>
        </div>
      </div>
    </section>
  );
}