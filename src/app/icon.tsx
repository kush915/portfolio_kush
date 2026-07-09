import { ImageResponse } from "next/og";

// Route segment config
export const runtime = "edge";

// Image metadata
export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      // ImageResponse JSX element
      <div
        style={{
          fontSize: 14,
          background: "#111111",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F4B400",
          borderRadius: "50%",
          border: "2px solid #F4B400",
          fontWeight: 900,
          fontFamily: "sans-serif",
        }}
      >
        KP
      </div>
    ),
    // ImageResponse options
    {
      ...size,
    }
  );
}
