// Raster icons from app/icon.svg: logo-512 (JSON-LD logo), apple-icon, manifest icons.
import sharp from "sharp";
import { readFile } from "node:fs/promises";
const svg = await readFile("app/icon.svg");
await sharp(svg, { density: 900 }).resize(512, 512).png().toFile("public/images/logo-512.png");
await sharp(svg, { density: 900 }).resize(192, 192).png().toFile("public/images/icon-192.png");
await sharp(svg, { density: 900 }).resize(180, 180).png().toFile("app/apple-icon.png");
console.log("icons written");
