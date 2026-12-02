// Project-level PostCSS config (overrides the theme's config/postcss.config.js).
//
// Hugo runs PostCSS under Node's permission model, which only allows reads
// inside the project directory. Two workarounds for Windows:
//
// 1. browserslist (used by autoprefixer) walks up parent directories looking
//    for config/stats files; stop it at the project root.
// 2. Tailwind 3 runs file paths through url.parse(), which lowercases the
//    drive letter ("F:" -> "f:"). Node's permission check is case-sensitive,
//    so stat'ing tracked files is denied. Passing the config as an object
//    instead of a path, and clearing the input path ("<cwd>\stdin", Hugo pipes
//    the CSS in), avoids that file-tracking code path. Hugo does its own
//    change tracking, so nothing is lost.
const path = require("path");

process.env.BROWSERSLIST_ROOT_PATH = path.resolve(__dirname, "..");

const tailwindConfig = require("../themes/enchanted-lowkey/config/tailwind.config.js");

// Minification is done by Hugo's `minify` in head/styles.html.
module.exports = {
  plugins: [
    { postcssPlugin: "clear-stdin-path", Once(root, { result }) { result.opts.from = undefined; } },
    require("tailwindcss")(tailwindConfig),
    require("autoprefixer"),
  ],
};
