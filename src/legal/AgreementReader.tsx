import { Fragment, useId, useState } from "react";

import { Button } from "@plumara/ui";

/** Only the document vocabulary we publish: headings, paragraphs, lists,
 * block quotes, and strong emphasis. Everything else remains escaped text.
 * No HTML, remote resources, or link execution. The original is always available.
 */
function emphasis(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : <Fragment key={index}>{part}</Fragment>,
  );
}

function renderBlock(block: string, id: string) {
  const rows = block.split("\n");
  if (rows.length > 1 && rows[0]?.startsWith("|") && /^\|[\s:|-]+\|$/.test(rows[1] ?? "")) {
    const cells = (row: string) => row.replace(/^\||\|$/g, "").split("|").map(cell => cell.trim());
    return <div className="plumara-legal__table"><table>
      <thead><tr>{cells(rows[0]).map((cell, index) => <th scope="col" key={index}>{emphasis(cell)}</th>)}</tr></thead>
      <tbody>{rows.slice(2).map((row, index) => <tr key={index}>
        {cells(row).map((cell, column) => <td key={column}>{emphasis(cell)}</td>)}
      </tr>)}</tbody>
    </table></div>;
  }
  if (block.startsWith("# ")) return <h3 id={id} tabIndex={-1}>{emphasis(block.slice(2))}</h3>;
  if (block.startsWith("## ")) return <h4 id={id} tabIndex={-1}>{emphasis(block.slice(3))}</h4>;
  if (block.startsWith(">")) {
    const paragraphs = block.replace(/^> ?/gm, "").split(/\n\s*\n/);
    return <blockquote>{paragraphs.map((text, index) => <p key={index}>{emphasis(text)}</p>)}</blockquote>;
  }
  if (/^(?:- |\d+\. )/.test(block)) {
    const ordered = /^\d+\./.test(block);
    const items = block.split(/\n(?=(?:- |\d+\. ))/);
    const List = ordered ? "ol" : "ul";
    return <List>{items.map((item, index) => (
      <li key={index} value={ordered ? Number(item.match(/^\d+/)?.[0]) : undefined}>
        {emphasis(item.replace(/^(?:- |\d+\. )/, ""))}
      </li>
    ))}</List>;
  }
  return <p>{emphasis(block)}</p>;
}

export function AgreementReader({ body, filename, downloadPdf }: {
  body: string;
  filename: string;
  downloadPdf?: () => Promise<Blob>;
}) {
  const readerId = useId();
  const [original, setOriginal] = useState(false);
  const [pdfState, setPdfState] = useState<"idle" | "working" | "failed">("idle");
  const blocks = body.trim().split(/\n\s*\n/);
  const sections = blocks.flatMap((block, index) => block.startsWith("## ")
    ? [{ title: block.slice(3), id: `${readerId}-section-${String(index)}` }]
    : []);

  function download() {
    // The unmodified API body, never text reconstructed from the rendered DOM.
    const url = URL.createObjectURL(new Blob([body], { type: "text/markdown;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    window.setTimeout(() => { URL.revokeObjectURL(url); }, 1000);
  }

  async function savePdf() {
    if (!downloadPdf || pdfState === "working") return;
    setPdfState("working");
    try {
      const url = URL.createObjectURL(await downloadPdf());
      const link = document.createElement("a");
      link.href = url;
      link.download = filename.replace(/\.md$/, ".pdf");
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => { URL.revokeObjectURL(url); }, 1000);
      setPdfState("idle");
    } catch {
      setPdfState("failed");
    }
  }

  return (
    <div className="plumara-legal__reader">
      <div className="plumara-legal__tools">
        {downloadPdf ? <Button disabled={pdfState === "working"} onClick={() => void savePdf()}>
          {pdfState === "working" ? "Preparing PDF…" : "Download PDF"}
        </Button> : null}
        <Button variant="secondary" onClick={download}>Download source text</Button>
        <Button variant="ghost" aria-pressed={original} onClick={() => { setOriginal(!original); }}>
          {original ? "Show reading view" : "Show original text"}
        </Button>
      </div>
      {pdfState === "failed" ? <p role="alert">The agreement PDF could not be downloaded. Please try again.</p> : null}
      {original ? (
        <pre className="plumara-legal__source" aria-label="Original agreement text">{body}</pre>
      ) : (
        <>
          {sections.length > 0 ? (
            <nav className="plumara-legal__contents" aria-label="In this agreement">
              <p>In this agreement</p>
              <ul>{sections.map((section) => (
                <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>
              ))}</ul>
            </nav>
          ) : null}
          <div className="plumara-legal__body">
            {blocks.map((block, index) => (
              <Fragment key={index}>{renderBlock(block, `${readerId}-section-${String(index)}`)}</Fragment>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
