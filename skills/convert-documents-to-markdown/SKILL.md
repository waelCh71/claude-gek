---
name: convert-documents-to-markdown
description: Convert Word (.doc, .docx), PowerPoint (.ppt, .pptx), Excel (.xls, .xlsx), OpenDocument (.odt, .ods, .odp), RTF, EPUB, and CSV files to GitHub-Flavored Markdown with the local anydoc CLI. Use when a task needs the contents of an office document, spreadsheet, presentation, or ebook you cannot read directly.
license: MIT
metadata:
  author: firecrawl
  modified: "Claude config workspace — pinned installed CLI, no hosted OCR without consent, input and model routing (see warnings/security/anydoc.md)"
---

# Convert documents to Markdown

Run the installed `anydoc` CLI (pinned version, see the gek `SETUP.md`). Do not use `npx`: it downloads an unpinned version.

```bash
anydoc <file>              # Markdown to stdout
anydoc <file> -o out.md    # write to a file
anydoc - --format csv < f  # read stdin
```

If `anydoc` is not found, stop and tell the user it must be installed from a normal terminal (`npm install -g @firecrawl/anydoc@0.2.5`). Do not install it yourself.

## Which tool for which input

| Input | Use |
|---|---|
| `.doc` `.docx` `.docm` `.ppt` `.pptx` `.xls` `.xlsx` `.xlsb` `.odt` `.ods` `.odp` `.rtf` `.epub` `.csv` | `anydoc` |
| `.pdf`, images | Your own Read tool first (it reads PDFs and images natively). Use `anydoc` for a PDF only when you need it as one Markdown file. |
| `.html` / web page | Read the file directly, or WebFetch for a URL. Not anydoc. |
| Audio / video | Not this skill. Local transcription (graphify video extra / Whisper) — ask the user. Never upload audio to a cloud service. |

## Rules

1. Supported inputs: `.doc`, `.docx`, `.docm`, `.odt`, `.rtf`, `.epub`, `.pdf`, `.ppt`, `.pps`, `.pot`, `.pptx`, `.pptm`, `.ppsx`, `.ppsm`, `.odp`, `.xls`, `.xlsx`, `.xlsm`, `.xlsb`, `.ods`, `.csv`.
2. The format is detected from the file content. Pass `--format <name>` only when detection cannot work: CSV from stdin, or a missing or wrong extension.
3. Exit codes: 0 success, 1 the document could not be converted, 2 usage error, 3 pages of a PDF need OCR. Failures print one `anydoc: <message>` line to stderr. The CLI never prompts.
4. For a large document, write to a file with `-o` and read the parts you need instead of streaming everything into context.
5. **Never use `--ocr hosted` on your own.** It uploads the whole document to Firecrawl's servers. On exit 3, tell the user which pages need OCR and ask; use `--ocr hosted` only if they explicitly agree for that file.
6. Never convert `.env*` files or other files holding secrets.

## Model routing

The conversion is mechanical: the CLI does the work. Pick the model for what happens next:

| After converting | Model |
|---|---|
| Convert only, extract a value or table, reformat | Haiku (for many files: a subagent with `model: haiku`) |
| Summarize, compare documents, answer questions on them | Sonnet |
| Judge risks or decisions in a contract, spec or report | Main model |
