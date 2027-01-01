import { ImageResponse } from "next/og";

export const alt = "Oxtech Courses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#2563eb",
        color: "#ffffff",
        fontSize: 96,
      }}
    >
      Oxtech Courses
    </div>,
    size,
  );
}