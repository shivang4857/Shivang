'use client';

// The one marquee on the page: it shows breadth (tools I use) where each item does not need individual attention.
const TOOLS = [
  ['Python', 'python'], ['TypeScript', 'typescript'], ['Go', 'go'], ['Node.js', 'nodedotjs'], ['Next.js', 'nextdotjs'], ['GraphQL', 'graphql'],
  ['Docker', 'docker'], ['Kubernetes', 'kubernetes'], ['Terraform', 'terraform'], ['Kafka', 'apachekafka'], ['PostgreSQL', 'postgresql'],
  ['MongoDB', 'mongodb'], ['Redis', 'redis'], ['Qdrant', 'qdrant'], ['LangChain', 'langchain'], ['Grafana', 'grafana'], ['Prometheus', 'prometheus'],
] as const;

export default function ToolsMarquee() {
  const row = TOOLS.map(([name, slug]) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img key={slug} src={`https://cdn.simpleicons.org/${slug}/8a8a85`} alt={name} title={name} width={28} height={28} loading="lazy" className="marquee-logo" />
  ));
  return (
    <div className="marquee" role="presentation">
      <div className="marquee-track">
        <div className="marquee-row">{row}</div>
        <div className="marquee-row" aria-hidden>{row}</div>
      </div>
    </div>
  );
}
