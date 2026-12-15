import katex from "katex";
import { Fragment } from "react";

// LaTeX math with KaTeX. The math is turned into HTML when the site is built,
// so visitors' browsers run no extra code.
//
// <Equation tex="Z = \frac{f B}{d}" />          inline math
// <Equation tex="..." display />                math on its own centred line
// <MathText text="Depth is $Z = fB/d$." />  plain text with math mixed in:
//   $...$ is inline math, $$...$$ is display math, and \$ is a dollar sign.
//
// In the project data, write strings that contain LaTeX with String.raw so the
// backslashes stay as typed: String.raw`Depth comes from $Z = \frac{fB}{d}$.`

export function Equation({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true, // a typo in the LaTeX fails the build instead of shipping broken math
    output: "htmlAndMathml", // MathML copy for screen readers
  });
  return <span className={display ? "math math-display" : "math"} dangerouslySetInnerHTML={{ __html: html }} />;
}

// $$...$$, or $...$ that does not start or end with a space (so "$5 and $10" stays text).
const MATH_PATTERN = /\$\$([\s\S]+?)\$\$|(?<!\\)\$(?!\s)((?:\\\$|[^$\n])+?)(?<![\s\\])\$/g;

export function MathText({ text }: { text: string }) {
  if (!text.includes("$")) return <>{text}</>;
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(MATH_PATTERN)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(text.slice(last, start).replaceAll("\\$", "$"));
    const display = match[1] !== undefined;
    parts.push(<Equation tex={(display ? match[1] : match[2]).trim()} display={display} />);
    last = start + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last).replaceAll("\\$", "$"));
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{part}</Fragment>
      ))}
    </>
  );
}
