import { readFile } from "node:fs/promises";
import type { APIRoute } from "astro";

// Only publish the reviewed media and run records, never the study pages.
export function getStaticPaths() {
  return ["wide", "phone", "chat"]
    .flatMap((name) =>
      [".mp4", ".png", "-opening.png"].map((ext) => name + ext),
    )
    .concat("receipt-results.json")
    .map((asset) => ({ params: { asset } }));
}
export const GET: APIRoute = async ({ params }) => {
  const asset = params.asset!;
  const type = asset.endsWith(".json")
    ? "application/json"
    : asset.endsWith(".mp4")
      ? "video/mp4"
      : "image/png";
  const file = type === "application/json" ? asset : "acme/" + asset;
  return new Response(new Uint8Array(await readFile("mockups/" + file)), {
    headers: { "Content-Type": type },
  });
};
