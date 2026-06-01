import type { ArticleBlock } from "@/data/news";

export function ArticleContent({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="article-prose mx-auto max-w-3xl">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p
                key={index}
                className="mt-5 text-base leading-relaxed text-white/75 first:mt-0"
              >
                {block.text}
              </p>
            );
          case "h2":
            return (
              <h2
                key={index}
                className="mt-12 font-display text-2xl font-semibold tracking-tight text-white first:mt-0 sm:text-3xl"
              >
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3
                key={index}
                className="mt-8 font-display text-xl font-semibold text-white"
              >
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={index} className="mt-4 space-y-2.5 pl-1">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-base leading-relaxed text-white/75"
                  >
                    <span
                      aria-hidden
                      className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol
                key={index}
                className="mt-4 list-decimal space-y-2.5 pl-5 text-base leading-relaxed text-white/75 marker:text-white/40"
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div
                key={index}
                className="mt-6 -mx-1 overflow-x-auto rounded-xl border border-white/10"
              >
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.04]">
                      {block.headers.map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/50"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className="border-b border-white/5 last:border-0"
                      >
                        {row.map((cell, cellIndex) => (
                          <td
                            key={cellIndex}
                            className={`px-4 py-3 align-top ${
                              cellIndex === 0
                                ? "font-medium text-white/90"
                                : "text-white/70"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
