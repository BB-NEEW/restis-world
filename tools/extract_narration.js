// Prints every narration line of the course as JSON, for tools/generate_audio.py.
// Runs with macOS's built-in JavaScript engine, no installs needed:
//   osascript -l JavaScript tools/extract_narration.js js/content.js
ObjC.import("Foundation");

function run(argv) {
  const path = argv[0] || "js/content.js";
  const src = $.NSString.stringWithContentsOfFileEncodingError(path, $.NSUTF8StringEncoding, null);
  if (!src) throw new Error("Cannot read " + path);
  // content.js only defines data and SVG helpers, so it can be evaluated outside a browser.
  const data = new Function(ObjC.unwrap(src) + "\nreturn { STATIONS, COURSE };")();
  const out = [];
  for (const sid of Object.keys(data.COURSE).map(Number).sort((a, b) => a - b)) {
    const beats = data.COURSE[sid].beats || [];
    beats.forEach((b, n) => {
      for (const lang of ["en", "de"]) {
        if (b[lang]) out.push({ lang, station: sid, beat: n, text: b[lang] });
      }
    });
  }
  return JSON.stringify(out, null, 1);
}
