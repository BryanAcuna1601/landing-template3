function ServiceCard({ icon: Icon, title, description }) {
  return (
    <article className="h-full bg-navy hover:bg-navy-soft p-8 transition-colors duration-300">
      <Icon aria-hidden="true" strokeWidth={1.5} className="h-8 w-8 text-teal-light" />
      <h3 className="mt-6 font-display text-2xl font-medium text-white">{title}</h3>
      <p className="mt-3 text-white/70">{description}</p>
    </article>
  );
}

export default ServiceCard;
