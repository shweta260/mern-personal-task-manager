import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

try {
  await page.goto("http://localhost:5173", { waitUntil: "networkidle" });

  const tasks = [
    ["Prepare project submission", "Complete the README and final checks", "high"],
    ["Review API tests", "Confirm all CRUD responses and errors", "medium"],
    ["Plan next week", "List priorities for the upcoming week", "low"],
  ];

  for (const [title, description, priority] of tasks) {
    await page.getByLabel("Task title").fill(title);
    await page.getByLabel("Description").fill(description);
    await page.getByLabel("Priority").selectOption(priority);
    await page.getByRole("button", { name: "Add task" }).click();
    await page.getByText(title).waitFor();
  }

  await page
    .getByRole("button", {
      name: "Mark Prepare project submission complete",
    })
    .click();

  await page.screenshot({
    path: "../docs/screenshots/task-manager.png",
    fullPage: true,
  });
} finally {
  await browser.close();
}
