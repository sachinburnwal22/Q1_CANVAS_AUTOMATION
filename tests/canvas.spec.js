const { test, expect } = require("@playwright/test");

test("Canvas pixel-state automation with rapid chained action and corruption validation", async ({
  page,
}) => {
  await page.goto("http://localhost:4000");

  const canvas = page.locator("#marketCanvas");

  const target = await page.evaluate(async () => {
    const canvas = document.getElementById("marketCanvas");
    const ctx = canvas.getContext("2d");

    return await new Promise((resolve) => {
      function scan() {
        const image = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

        for (let y = 0; y < canvas.height; y += 5) {
          for (let x = 0; x < canvas.width; x += 5) {
            const index = (y * canvas.width + x) * 4;
            const r = image[index];
            const g = image[index + 1];
            const b = image[index + 2];

            if (r < 20 && g > 240 && b < 20) {
              resolve({ x, y });
              return;
            }
          }
        }

        requestAnimationFrame(scan);
      }

      requestAnimationFrame(scan);
    });
  });

  const box = await canvas.boundingBox();

  const finalX = box.x + target.x + 20;
  const finalY = box.y + target.y + 20;

  console.log("Detected active canvas pixel at:", target);

  await page.mouse.move(finalX, finalY);
  await page.mouse.down();
  await page.mouse.move(finalX + 15, finalY);
  await page.mouse.up();
  await page.mouse.click(finalX, finalY);

  await expect(page.locator("#status")).toContainText("Clicked active cell");

  await expect(page.locator("#errorBoundary")).toContainText(
    "STRUCTURED_EXCEPTION_BOUNDARY",
  );
});
