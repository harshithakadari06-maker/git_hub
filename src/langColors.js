export const LANG_COLORS = {
  JavaScript:  "#f1e05a",
  TypeScript:  "#3178c6",
  Python:      "#3572A5",
  Java:        "#b07219",
  "C++":       "#f34b7d",
  C:           "#555555",
  "C#":        "#178600",
  Go:          "#00ADD8",
  Rust:        "#dea584",
  Swift:       "#F05138",
  Kotlin:      "#A97BFF",
  Ruby:        "#701516",
  PHP:         "#4F5D95",
  HTML:        "#e34c26",
  CSS:         "#563d7c",
  Shell:       "#89e051",
  Dart:        "#00B4AB",
  Scala:       "#c22d40",
  Haskell:     "#5e5086",
  Lua:         "#000080",
  R:           "#198CE7",
  MATLAB:      "#e16737",
  Vue:         "#41b883",
  Svelte:      "#ff3e00",
  Elixir:      "#6e4a7e",
  Clojure:     "#db5855",
  Jupyter:     "#DA5B0B",
};

export function getLangColor(lang) {
  return LANG_COLORS[lang] || "#8b949e";
}
