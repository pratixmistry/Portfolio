import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { readFile } from "node:fs/promises";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { DATA } from "@/data/resume";

// Per-post OG cards, generated at build time: dark card, dot grid, post
// title, tags, and site footer. No runtime JS, no binary assets in git.
export const getStaticPaths = (async () => {
  const posts = await getCollection("blog", ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}) satisfies GetStaticPaths;

const font = (weight: number) =>
  readFile(
    new URL(
      `../../../node_modules/@fontsource/geist-sans/files/geist-sans-latin-${weight}-normal.woff`,
      import.meta.url,
    ),
  );

export const GET: APIRoute = async ({ props }) => {
  const { title, tags } = props.post.data;
  const [regular, semibold] = await Promise.all([font(400), font(600)]);

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.35) 2px, transparent 1.5px)",
          backgroundSize: "26px 26px",
          padding: "56px 80px",
          fontFamily: "Geist",
          color: "#fafafa",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontSize: "28px",
                color: "#a3a3a3",
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      width: "14px",
                      height: "14px",
                      borderRadius: "999px",
                      backgroundColor: "#22c55e",
                    },
                  },
                },
                `${DATA.name} · pratixmistry.xyz`,
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "28px",
                marginTop: "auto",
                marginBottom: "8px",
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      fontSize: title.length > 60 ? "48px" : "56px",
                      maxWidth: "1020px",
                      fontWeight: 600,
                      lineHeight: 1.15,
                      letterSpacing: "-1.5px",
                    },
                    children: title,
                  },
                },
                {
                  type: "div",
                  props: {
                    style: { display: "flex", gap: "12px" },
                    children: tags.map((tag: string) => ({
                      type: "div",
                      props: {
                        style: {
                          border: "1px solid rgba(255,255,255,0.25)",
                          borderRadius: "999px",
                          padding: "8px 20px",
                          fontSize: "24px",
                          color: "#d4d4d4",
                        },
                        children: tag,
                      },
                    })),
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
