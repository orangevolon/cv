# CV

One-page, ATS-friendly CV. Edit `cv.json` to update the content. The HTML renderer uses `index.html` and `styles.css` for the preview and PDF export.

## Usage

```sh
npm install
npm run dev   # live-reload preview in the browser
npm run pdf   # export the PDF to out/Amir-Alami-CV.pdf
```

`npm run pdf` needs Google Chrome installed in `/Applications` (macOS). To render just the HTML, run `mkdir -p out` and `npm run --silent html > out/index.html`.

Other projects can import `cv.json` directly. The `experience` array contains role titles, employers where applicable, dates, locations, and a one-sentence `brief` for each role. Highlights are arrays of text and `{ "strong": "…" }` spans so consumers can render emphasis or read them as plain text.
