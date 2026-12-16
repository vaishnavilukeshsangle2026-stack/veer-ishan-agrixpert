import { useApp } from "./app-context";
import { FeatureIcon } from "./icons";

export function PageTitle({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="page-title">
      <span className="eyebrow">AGRIXPERT / EXPLORE</span>
      <h1>{title}</h1>
      <p>{desc}</p>
    </div>
  );
}

export function FeatureCard({ feature }: { feature: readonly [string, string, string, string, string] }) {
  const { openFeature } = useApp();
  const [name, desc, , tag, key] = feature;
  return (
    <article
      className="feature-card"
      role="button"
      tabIndex={0}
      onClick={() => openFeature(key)}
      onKeyDown={(e) => {
        if (e.key === "Enter") openFeature(key);
      }}
    >
      <div className="feature-top">
        <div className="feature-icon">
          <FeatureIcon featureKey={key} tag={tag} />
        </div>
        <span className="tag">{tag}</span>
      </div>
      <h3>{name}</h3>
      <p>{desc}</p>
    </article>
  );
}

export function InfoCard({ item, label }: { item: readonly [string, string, string]; label: string }) {
  const [name, desc, icon] = item;
  return (
    <article className="tool-card">
      <div className="feature-icon">{icon}</div>
      <h3>{name}</h3>
      <p>{desc}</p>
      <span>{label}</span>
    </article>
  );
}
