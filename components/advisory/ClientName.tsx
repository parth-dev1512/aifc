// A client's name, linked to the client's own website when we have one.
export default function ClientName({
  name,
  url,
  className = "",
}: {
  name: string;
  url?: string;
  className?: string;
}) {
  if (!url) return <>{name}</>;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`underline decoration-1 underline-offset-4 hover:decoration-2 ${className}`}
    >
      {name}
    </a>
  );
}
