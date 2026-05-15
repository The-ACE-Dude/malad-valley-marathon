import { j as jsxRuntimeExports } from "./index-BNvozG0_.js";
function PlaceholderImage({
  label,
  className = "",
  minHeight = "300px"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative flex items-center justify-center bg-gradient-to-br from-[#0A1628] to-[#2D3748] overflow-hidden ${className.includes("rounded") ? "" : "rounded-lg"} ${className}`,
      style: { minHeight },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: "linear-gradient(rgba(232,168,53,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(232,168,53,0.3) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative text-center px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "64",
              height: "48",
              viewBox: "0 0 64 48",
              fill: "none",
              className: "mx-auto mb-3 opacity-50",
              role: "img",
              "aria-label": "Mountain landscape placeholder",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M0 48 L16 18 L28 34 L38 12 L64 48 Z", fill: "#4A5568" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M38 12 L44 20 L48 15 L56 28 L64 48 L28 48 Z",
                    fill: "#2D3748"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M38 12 L42 18 L44 16 L46 19 L38 12 Z",
                    fill: "#E8A835",
                    opacity: "0.6"
                  }
                )
              ]
            }
          ),
          label && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[#E8A835] text-sm italic", children: label })
        ] })
      ]
    }
  );
}
export {
  PlaceholderImage as P
};
