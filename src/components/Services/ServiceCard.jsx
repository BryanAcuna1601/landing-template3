function ServiceCard({ icon: Icon, title, description }) {
  return (
    <article>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
        <Icon aria-hidden="true" strokeWidth={1.75} className="h-6 w-6 text-teal-light" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-medium text-white">{title}</h3>
      <p className="mt-2 text-white/75">{description}</p>
    </article>
  );
}

export default ServiceCard;
