# Praneeth Aravelli | Engineering and research

This is a static portfolio built for GitHub Pages. Publish the repository root on main. No package install, external font service or build step is required. To preview, serve this directory over HTTP.

## Editing the site

- The homepage is in `index.html`. The default build image is a retouched cutout in `assets/thundernoodle.webp`. Only the isolated rocket belongs in the repository. Preserve the shared canvas sizes of the three CAD layers in the exploded view.
- `work.html` lists six current projects. Rebound remains accessible as an earlier proposal. Project stories are in `projects/`. The research index and study notes live at `research.html` and `research/`.
- Each HTML file includes its navigation and footer. Shared styles, interaction code and local fonts are in `assets/`.
- The painted model rocket is based on a workshop photograph. The exploded rocket, satellite, chassis and DropGuard graphics illustrate concepts.
- ECHOLOCK is an ongoing research project. The two transcripts and decorative waveforms are examples. The schedule describes planned runs, and no study recordings or internal notes are included.
- The project desk uses the original `praneeth.desk.v2` localStorage key and version 2 import/export format. Its tasks remain in the current browser and origin. Export a backup before clearing browser data.
- The font licenses are in `assets/fonts/licenses.txt`.

## FlameX plot

The plot uses the [project data snapshot](https://github.com/aeropraneethcodes/flamex-intelligence/blob/ffaa495c786286a3548bb60fb22f3c0b5c30aa71/FlameX_Intelligence/data/flame_intelligence_master.csv). Of 274 records, 258 contain both initial oxygen fraction and burning rate. The two fits are ordinary least squares with intercept, using oxygen as a fraction. Residual variance is the sum of squared residuals divided by n − 2 in each group. For the sensitivity check, exclude Cook’s distances above 4/258 in the fuel-by-oxygen interaction model and refit both lines. Rate units in the supplied CSV are ambiguous.

Both the static `assets/flex.svg` thumbnail and the interactive SVG in `projects/flamex.html` show the full dataset used for the comparison. Update both plots and the counts in `assets/site.js` when changing the dataset.

## Updating shared assets

HTML references the CSS and JavaScript copies with the first ten hex digits of each file’s SHA-256 in its filename. When editing site.css, site.js or desk.js, copy the updated file to its new hashed name alongside the original, then update the corresponding references across all HTML pages in the same commit. This keeps older cached pages working during a deployment.
