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
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Alex Muñoz"
  );
  expect(errors).toEqual([]);
});

test("el menú lleva a cada sección y marca la activa", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation");

  const names = isMobile
    ? ["Proyectos", "Experiencia"]
    : ["Proyectos", "Experiencia", "Skills", "Formación"];

  for (const name of names) {
    const link = nav.getByRole("link", { name, exact: true });
    await link.click();
    await expect(
      page.getByRole("heading", { level: 2, name: new RegExp(name) })
    ).toBeInViewport();
    await expect(link).toHaveAttribute("aria-current", "true");
  }

  await nav.getByRole("link", { name: "Contacto" }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: "Hablemos" })
  ).toBeInViewport();
});

test("en móvil, una sección sin opción propia marca la anterior", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "El menú inferior solo existe en móvil");
  await page.goto("/#formation");
  const nav = page.getByRole("navigation");
  await expect(nav.getByRole("link")).toHaveCount(4);
  await expect(nav.getByRole("link", { name: "Experiencia" })).toHaveAttribute(
    "aria-current",
    "true"
  );
});

test("la portada enlaza a la demo del proyecto destacado", async ({ page }) => {
  await page.goto("/");
  const demo = page.locator("#hero").getByRole("link", { name: "Ver demo" });
  await expect(demo).toBeVisible();
  await expect(demo).toHaveAttribute("href", /^https:/);
});

test("cada proyecto enlaza a su demo y a su código", async ({ page }) => {
  await page.goto("/#projects");
  const projects = page.locator("#projects");
  const titles = projects.getByRole("heading", { level: 3 });
  const count = await titles.count();

  expect(count).toBeGreaterThan(0);
  await expect(projects.getByRole("link", { name: "Ver demo" })).toHaveCount(
    count
  );
  await expect(projects.getByRole("link", { name: "Ver código" })).toHaveCount(
    count
  );
});

test("el botón de contacto copia el email", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const contact = page.locator("#contact");
  await contact.getByRole("button", { name: "Copiar email" }).click();
  await expect(contact.getByRole("status")).toHaveText("Email copiado");

  const copied = await page.evaluate(() => navigator.clipboard.readText());
  await expect(
    contact.getByRole("link", { name: "Escríbeme" })
  ).toHaveAttribute("href", `mailto:${copied}`);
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
