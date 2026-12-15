import { Heading } from "@/components/ui";
import { cn } from "@/lib/cn";

import { indexStyle } from "../lib/index-style";

export const portfolioTitleId = "portfolio-title";

/** Portfolio name as the page `<h1>`: each word rises in, and the last one gets the accent band. */
export function PortfolioTitle({ name, className }: { name: string; className?: string }) {
  const words = name.split(" ");

  return (
    <Heading
      as="h1"
      size="display"
      id={portfolioTitleId}
      className={cn("text-5xl leading-[1.05] sm:text-6xl lg:text-7xl", className)}
    >
      {words.map((word, index) => {
        const isAccent = index === words.length - 1;
        return (
          <span key={`${word}-${index}`}>
            {index > 0 && " "}
            <span className="inline-block overflow-clip pb-1 align-bottom">
              <span className="pkg-word inline-block" style={indexStyle(index)}>
                <span
                  className={cn(
                    isAccent &&
                      "rounded-2xl bg-(--pkg-accent) [box-decoration-break:clone] px-3 text-(--pkg-ink)",
                  )}
                >
                  {word}
                </span>
              </span>
            </span>
          </span>
        );
      })}
    </Heading>
  );
}
