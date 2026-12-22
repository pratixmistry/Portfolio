import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

// Landing OG card, generated at build time. Minimal: logo mark,
// greeting, role. Matches the dark site and the blog OG cards.
const font = (weight: number) =>
  readFile(
    new URL(
      `../../../node_modules/@fontsource/geist-sans/files/geist-sans-latin-${weight}-normal.woff`,
      import.meta.url,
    ),
  );

const LOGO_POINTS =
  "283,970 897,681 921,666 946,643 961,622 973,596 979,572 980,542 975,515 962,485 952,470 927,445 902,429 669,315 635,303 616,299 592,297 283,297 553,428 578,443 591,453 608,470 620,486 630,505 635,519 639,539 638,573 628,604 612,630 592,651 581,660 558,675 283,806";

export const GET: APIRoute = async () => {
  const [regular, semibold] = await Promise.all([font(400), font(600)]);
  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "1200px",
          height: "630px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "44px",
          backgroundColor: "#0a0a0a",
          padding: "64px 80px",
          fontFamily: "Geist",
          color: "#fafafa",
          textAlign: "center",
        },
        children: [
          {
            type: "svg",
            props: {
              width: 110,
              height: 110,
              viewBox: "220 240 820 790",
              children: [
                { type: "polygon", props: { points: LOGO_POINTS, fill: "#ffffff" } },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "20px",
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      display: "flex",
                      fontSize: "76px",
                      letterSpacing: "-2px",
                      lineHeight: 1.1,
                    },
                    children: [
                      {
                        type: "span",
                        props: { style: { fontWeight: 400 }, children: "Hi, I am\u00a0" },
                      },
                      {
                        type: "span",
                        props: { style: { fontWeight: 600 }, children: "Pratik" },
                      },
                      {
                        type: "span",
                        props: { style: { fontWeight: 400 }, children: "." },
                      },
                    ],
                  },
                },
                {
                  type: "div",
                  props: {
                    style: { fontSize: "38px", color: "#a3a3a3" },
                    children: "Frontend & Webflow Developer",
                  },
                },
              ],
            },
          },
        ],
      },
    } as never,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: regular, weight: 400, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
  const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } })
    .render()
    .asPng();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
