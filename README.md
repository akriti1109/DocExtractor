# DOCX Value Extractor (TypeScript + Node.js)

This project reads a `.docx` Word file and extracts `Key: Value` style fields into a JSON file.

## What this project does

- Accepts a Word document (`.docx`) as input.
- Scans document text for lines in this format:
  - `Name: Alex`
  - `Email: alex@example.com`
  - `Skill: Node.js`
- Converts keys into machine-friendly names (for example `Phone Number` -> `phone_number`).
- If a key appears multiple times, values are stored as an array.
- Writes output JSON to `output/extracted.json` by default.

## Tech stack

- Node.js
- TypeScript
- [`mammoth`](https://www.npmjs.com/package/mammoth) for reading `.docx`

## Project structure

```text
.
├── src/
│   ├── extractor.ts           # Parsing and merge logic
│   ├── index.ts               # CLI entrypoint
│   └── tests/
│       └── extractor.test.ts  # Unit tests
├── examples/
│   └── sample-content.txt     # Example text to copy into a Word doc
├── output/                    # Generated JSON output (runtime)
├── package.json
├── tsconfig.json
└── README.md
```

## VS Code setup (step-by-step)

1. Open VS Code.
2. Select **File -> Open Folder...**.
3. Open this project folder: `DocExtractor`.
4. Open VS Code terminal (**Terminal -> New Terminal**).
5. Install dependencies:

   ```bash
   npm install
   ```

6. Build TypeScript:

   ```bash
   npm run build
   ```

7. (Optional) Run tests:

   ```bash
   npm test
   ```

## How to prepare an input Word file

1. Create a new document in Microsoft Word.
2. Add lines using `Key: Value` format, for example:

   ```text
   Name: Alex Doe
   Email: alex@example.com
   Phone: +1 555 123 4567
   Department: Product Engineering
   Skill: TypeScript
   Skill: Node.js
   ```

3. Save the file as `input.docx` inside this project folder.

## How to run the extractor

### Option A: Run directly from TypeScript (dev mode)

```bash
npm run extract -- input.docx
```

### Option B: Build then run compiled JS

```bash
npm run build
npm start -- input.docx
```

## Custom output path

You can choose output path:

```bash
npm run extract -- input.docx output/my-result.json
```

## Output example

`output/extracted.json`

```json
{
  "source": "/absolute/path/to/input.docx",
  "extracted": {
    "name": "Alex Doe",
    "email": "alex@example.com",
    "phone": "+1 555 123 4567",
    "department": "Product Engineering",
    "skill": [
      "TypeScript",
      "Node.js"
    ]
  },
  "extractedCount": 5,
  "createdAt": "2026-01-01T10:00:00.000Z"
}
```

## Create ZIP file

From project root, run:

```bash
zip -r DocExtractor.zip . -x "node_modules/*" "dist/*" "output/*" ".git/*"
```

This creates `DocExtractor.zip` that you can share.

## Notes

- Input must be `.docx` (not `.doc`).
- The parser is optimized for `Key: Value` extraction.
- If your document uses a different format, update `src/extractor.ts` with custom rules.
