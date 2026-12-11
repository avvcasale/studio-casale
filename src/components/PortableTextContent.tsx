import { PortableText } from "@portabletext/react";

export default function PortableTextContent({ value }: { value: unknown }) {
  if (typeof value === "string") {
    return <p className="whitespace-pre-wrap">{value}</p>;
  }
  if (Array.isArray(value)) {
    return (
      <PortableText
        value={value}
        components={{
          block: {
            h2: ({ children }) => (
              <h2 className="pt-6 font-serif text-2xl font-light tracking-tight text-[#121010] md:text-3xl">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="pt-4 font-serif text-xl font-light tracking-tight text-[#121010] md:text-2xl">
                {children}
              </h3>
            ),
            normal: ({ children }) => (
              <p className="whitespace-pre-wrap leading-relaxed text-neutral-700">
                {children}
              </p>
            ),
          },
        }}
      />
    );
  }
  return (
    <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-sm border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs text-neutral-600">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}
