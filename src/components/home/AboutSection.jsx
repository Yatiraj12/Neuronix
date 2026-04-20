export default function AboutSection() {
  return (
    <section className="py-24 lg:py-32 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <span className="text-xs text-primary font-semibold uppercase tracking-widest">
          Who We Are
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading mt-4">
          About <span className="text-primary">Neuronics Technologies</span>
        </h2>

        <p className="text-muted-foreground mt-6 text-base leading-relaxed">
          Neuronics Technologies is a forward-thinking IT services and solutions company helping businesses transform digitally through innovative software, modern websites, and result-driven marketing strategies.
        </p>

        <p className="text-muted-foreground mt-4 text-base leading-relaxed">
          We work closely with startups, SMEs, and growing enterprises to deliver customized solutions that improve productivity, strengthen online presence, and support long-term business growth.
        </p>
      </div>
    </section>
  );
}