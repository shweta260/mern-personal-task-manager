import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

try {
  await page.goto("http://localhost:5173", { waitUntil: "networkidle" });

  await page.getByLabel("Task title").fill("Browser workflow task");
  await page.getByLabel("Description").fill("Created by the UI smoke test");
  await page.getByLabel("Priority").selectOption("high");
  await page.getByRole("button", { name: "Add task" }).click();
  await page.getByText("Browser workflow task").waitFor();

  await page.getByRole("button", { name: "Edit" }).first().click();
  await page.getByLabel("Task title").fill("Browser workflow task - updated");
  await page.getByRole("button", { name: "Save changes" }).click();
  await page.getByText("Browser workflow task - updated").waitFor();

  await page
    .getByRole("button", {
      name: "Mark Browser workflow task - updated complete",
    })
    .click();

  await page.getByRole("button", { name: /^completed/i }).click();
  await page.getByText("Browser workflow task - updated").waitFor();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Delete" }).first().click();
  await page.getByText("Browser workflow task - updated").waitFor({
    state: "detached",
  });

  console.log("UI workflow passed: create, edit, complete, filter, delete");
} finally {
  await browser.close();
}
