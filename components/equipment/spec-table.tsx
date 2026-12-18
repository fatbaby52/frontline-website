interface SpecTableProps {
  specifications: Record<string, string>;
  sources?: { label: string; url: string }[];
}

export function SpecTable({ specifications, sources }: SpecTableProps) {
  return (
    <div>
    <div className="overflow-hidden border border-border">
      <table className="w-full">
        <tbody>
          {Object.entries(specifications).map(([key, value], index) => (
            <tr
              key={key}
              className={index % 2 === 0 ? "bg-card" : "bg-muted/50"}
            >
              <td className="px-4 py-3 text-sm font-medium text-muted-foreground sm:px-6">
                {key}
              </td>
              <td className="px-4 py-3 text-sm text-foreground sm:px-6">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {sources && sources.length > 0 && (
      <p className="mt-3 text-sm text-muted-foreground">
        Manufacturer figures from{" "}
        {sources.map((source, index) => (
          <span key={source.url}>
            {index > 0 && " and "}
            <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
              {source.label}
            </a>
          </span>
        ))}
        .
      </p>
    )}
    </div>
  );
}
