import { describe, expect, it } from "vitest";
import {
  markdownPlainText,
  parseInline,
  parseMarkdown,
} from "../../src/features/coach/markdown";

const plain = (text: string) => ({ text, bold: false, italic: false });

describe("coach markdown", () => {
  it("parses bold, italic and code spans without markers", () => {
    expect(parseInline("**Verdict :** reste *calme* avec `VFC`")).toEqual([
      { text: "Verdict :", bold: true, italic: false },
      plain(" reste "),
      { text: "calme", bold: false, italic: true },
      plain(" avec "),
      plain("VFC"),
    ]);
    expect(parseInline("2 * 3 * 4")).toEqual([plain("2 * 3 * 4")]);
  });

  it("splits paragraphs on blank lines and keeps line breaks", () => {
    expect(parseMarkdown("Salut\nJules\n\nDeuxième")).toEqual([
      { type: "paragraph", lines: [[plain("Salut")], [plain("Jules")]] },
      { type: "paragraph", lines: [[plain("Deuxième")]] },
    ]);
  });

  it("renders headings as their own line", () => {
    expect(parseMarkdown("## Plan de la semaine ##\nTexte")).toEqual([
      { type: "heading", spans: [plain("Plan de la semaine")] },
      { type: "paragraph", lines: [[plain("Texte")]] },
    ]);
  });

  it("parses unordered and ordered lists with one nesting level", () => {
    const [list, ordered] = parseMarkdown(
      "- Lundi\n  - repos\n  - étirements\n- Mardi\n\n1. Un\n2. Deux",
    );
    expect(list).toEqual({
      type: "list",
      ordered: false,
      items: [
        {
          spans: [plain("Lundi")],
          children: {
            ordered: false,
            items: [
              { spans: [plain("repos")], children: null },
              { spans: [plain("étirements")], children: null },
            ],
          },
        },
        { spans: [plain("Mardi")], children: null },
      ],
    });
    expect(ordered).toMatchObject({
      type: "list",
      ordered: true,
      items: [{ spans: [plain("Un")] }, { spans: [plain("Deux")] }],
    });
  });

  it("never keeps raw HTML as markup", () => {
    expect(markdownPlainText("<b>salut</b>")).toBe("<b>salut</b>");
  });

  it("strips markers for the list preview", () => {
    expect(
      markdownPlainText(
        "**Verdict :** prudence.\n\n- *descentes* limitées\n- 1. ok",
      ),
    ).toBe("Verdict : prudence. descentes limitées 1. ok");
  });

  it("parses a table with a header, alignment markers and body rows", () => {
    expect(
      parseMarkdown(
        "Voici :\n| Semaine | Nouveau plan | Ancien plan |\n|---|:---:|--:|\n| 23/11 | **4 h** | 4 h 15 |\n| 30/11 | 4 h 30 | 4 h 20 |",
      ),
    ).toEqual([
      { type: "paragraph", lines: [[plain("Voici :")]] },
      {
        type: "table",
        header: [
          [plain("Semaine")],
          [plain("Nouveau plan")],
          [plain("Ancien plan")],
        ],
        rows: [
          [
            [plain("23/11")],
            [{ text: "4 h", bold: true, italic: false }],
            [plain("4 h 15")],
          ],
          [[plain("30/11")], [plain("4 h 30")], [plain("4 h 20")]],
        ],
      },
    ]);
  });

  it("keeps pipe lines without a delimiter row as a paragraph", () => {
    expect(parseMarkdown("| Semaine | Volume |\n| 23/11 | 4 h |")).toEqual([
      {
        type: "paragraph",
        lines: [[plain("| Semaine | Volume |")], [plain("| 23/11 | 4 h |")]],
      },
    ]);
    expect(
      parseMarkdown("| Semaine | Volume |\n|---|---|---|\n| 23/11 | 4 h |"),
    ).toEqual([
      {
        type: "paragraph",
        lines: [
          [plain("| Semaine | Volume |")],
          [plain("|---|---|---|")],
          [plain("| 23/11 | 4 h |")],
        ],
      },
    ]);
  });

  it("pads short rows and drops extra cells of ragged rows", () => {
    expect(
      parseMarkdown("Semaine | Volume\n--- | ---\n23/11 |\n30/11 | 4 h | trop"),
    ).toEqual([
      {
        type: "table",
        header: [[plain("Semaine")], [plain("Volume")]],
        rows: [
          [[plain("23/11")], []],
          [[plain("30/11")], [plain("4 h")]],
        ],
      },
    ]);
  });

  it("ends a table at the first line without a pipe", () => {
    expect(
      parseMarkdown("| A | B |\n|---|---|\n| 1 | 2 |\nSuite du texte"),
    ).toEqual([
      {
        type: "table",
        header: [[plain("A")], [plain("B")]],
        rows: [[[plain("1")], [plain("2")]]],
      },
      { type: "paragraph", lines: [[plain("Suite du texte")]] },
    ]);
  });

  it("keeps table cells in the plain text preview", () => {
    expect(
      markdownPlainText("| Semaine | Volume |\n|---|---|\n| 23/11 | **4 h** |"),
    ).toBe("Semaine Volume 23/11 4 h");
  });
});
