import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("carga sin errores y con cabeceras de seguridad", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  expect(response?.headers()["content-security-policy"]).toContain(
    "default-src 'self'"
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Alex Muñoz"
  );
  expect(errors).toEqual([]);
});

test("el menú lleva a cada sección y marca la activa", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation");

  for (const name of ["Experiencia", "Skills", "Formación", "Proyectos"]) {
    const link = nav.getByRole("link", { name, exact: true });
    await link.click();
    await expect(
      page.getByRole("heading", { level: 2, name: new RegExp(name) })
    ).toBeInViewport();
    await expect(link).toHaveAttribute("aria-current", "true");
  }

  await nav.getByRole("link", { name: "Contacto" }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Contacto" })
  ).toBeInViewport();
});

test("cada proyecto enlaza a su demo y a su código", async ({ page }) => {
  await page.goto("/#projects");
  const projects = page.locator("#projects");
  const titles = projects.getByRole("heading", { level: 3 });
  const count = await titles.count();

  expect(count).toBeGreaterThan(0);
  await expect(titles.getByRole("link")).toHaveCount(count);
  await expect(projects.getByRole("link", { name: "Ver código" })).toHaveCount(
    count
  );
});

test("no tiene desbordamiento horizontal", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("los metadatos no apuntan a localhost", async ({ page }) => {
  await page.goto("/");
  const urls = await page
    .locator(
      'link[rel="canonical"], meta[property="og:url"], meta[property="og:image"]'
    )
    .evaluateAll((elements) =>
      elements.map(
        (element) =>
          element.getAttribute("href") ?? element.getAttribute("content")
      )
    );

  expect(urls).toHaveLength(3);
  for (const url of urls) {
    expect(url).toMatch(/^https:\/\//);
    expect(url).not.toContain("localhost");
  }
});

test("la página 404 permite volver al inicio", async ({ page }) => {
  const response = await page.goto("/no-existe");
  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL("/");
});

for (const path of ["/", "/no-existe"]) {
  test(`accesibilidad sin infracciones en ${path}`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    expect(violations).toEqual([]);
  });
}
