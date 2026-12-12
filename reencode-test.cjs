const sharp = require("sharp");
const fs = require("fs");

(async () => {
  const input = "public/blog/dark-mode-color-design.webp";
  const output = "C:/Users/AHNAFS~1/AppData/Local/Temp/commandcode/D--Projects-Palettiq-v2/5e9dddc4-900f-44fe-b524-c3e3f54b8602/scratchpad/dark-hq.webp";
  await sharp(input)
    .resize(1920, 1080, { kernel: "lanczos3" })
    .webp({ quality: 92, effort: 6, smartSubsample: true })
    .toFile(output);
  const before = fs.statSync(input).size;
  const after = fs.statSync(output).size;
  console.log({ before, after, ratio: (after / before).toFixed(2) });
})();
