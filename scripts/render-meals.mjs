// Regenerate the 3D model posters without shipping a renderer on first load.
import { chromium } from "@playwright/test";
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
try {
  const page = await browser.newPage();
  await page.route("http://render.local/**", (route) => {
    const key = new URL(route.request().url()).pathname;
    if (key === "/")
      return route.fulfill({
        contentType: "text/html",
        body: '<script type="importmap">{"imports":{"three":"/three.module.js","three/addons/":"/addons/"}}</script>',
      });
    const path =
      key === "/model"
        ? "src/components/meal-scene.mjs"
        : key.startsWith("/addons/")
          ? "node_modules/three/examples/jsm/" + key.slice(8)
          : "node_modules/three/build" + key;
    return route.fulfill({ path, contentType: "text/javascript" });
  });
  await page.goto("http://render.local");
  for (const name of [
    "box",
    "three",
    "caniac",
    "sauce",
    "fries",
    "toast",
    "finger",
    "slaw",
    "drink",
    "sandwich",
  ]) {
    const url = await page.evaluate(async (name) => {
      const { mealScene } = await import("/model");
      const canvas = document.createElement("canvas");
      const scene = mealScene(
        canvas,
        name,
        name === "box" ? 1800 : 640,
        name === "box" ? 1080 : 480,
      );
      scene.render();
      const result = canvas.toDataURL();
      scene.dispose();
      return result;
    }, name);
    const source = Buffer.from(url.split(",")[1], "base64");
    const output = await sharp(source)
      .resize(name === "box" ? 1200 : 300)
      .webp({ quality: 90 })
      .toBuffer();
    await writeFile("public/food/" + name + ".webp", output);
    console.log(name, output.length);
  }
} finally {
  await browser.close();
}
