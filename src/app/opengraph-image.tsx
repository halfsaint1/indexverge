import { ImageResponse } from "next/og";

export const alt = "IndexVerge | Get Recommended When Shoppers Ask AI";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          backgroundImage:
            "radial-gradient(#D4D4D8 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
          padding: "56px 68px",
          color: "#0A0A0C",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Brand Mark + IndexVerge Wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                x="1"
                y="1"
                width="34"
                height="34"
                rx="7"
                fill="#0A0A0C"
              />
              <rect x="9.5" y="9.5" width="3" height="17" fill="#FFFFFF" />
              <path
                d="M16.5 10L26 18L16.5 26"
                stroke="#FACC15"
                strokeWidth="3.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#0A0A0C",
              }}
            >
              IndexVerge
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#0A0A0C",
              color: "#FACC15",
              padding: "10px 18px",
              borderRadius: "6px",
              fontSize: "18px",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            AI VISIBILITY &amp; ECOMMERCE SEO
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "66px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#0A0A0C",
            }}
          >
            Get your products recommended when shoppers ask AI.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#52525B",
            }}
          >
            Daily SKU, feed, and schema fixes verified by a human for ChatGPT,
            Perplexity, Gemini, Claude, and Google AI Mode.
          </div>
        </div>

        {/* Bottom Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E5E7EB",
            paddingTop: "24px",
            fontSize: "22px",
            fontWeight: 600,
            color: "#0A0A0C",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
            <span
              style={{
                backgroundColor: "#FACC15",
                padding: "8px 16px",
                borderRadius: "6px",
              }}
            >
              $500 AI Commerce Diagnostic
            </span>
            <span style={{ color: "#52525B", fontWeight: 500 }}>
              $2,500/mo Founding Brand
            </span>
          </div>
          <span style={{ color: "#52525B", fontWeight: 500 }}>
            indexverge.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
