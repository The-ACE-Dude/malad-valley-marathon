import { j as jsxRuntimeExports } from "./index-BNvozG0_.js";
function SectionHeader({
  title,
  subtitle,
  centered = false,
  goldAccent = true,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `${centered ? "text-center" : ""} ${className}`, children: [
    goldAccent && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-12 h-1 bg-[#E8A835] rounded mb-3 ${centered ? "mx-auto" : ""}`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-3xl md:text-4xl font-bold tracking-tight text-foreground", children: title }),
    subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mt-2 max-w-2xl leading-relaxed", children: subtitle })
  ] });
}
export {
  SectionHeader as S
};
