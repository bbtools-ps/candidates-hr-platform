import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import ThemeSwitcher from "./ThemeSwitcher";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("<ThemeSwitcher/>", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove("dark");

    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }))
    );

    const colorSchemeMeta = document.createElement("meta");
    colorSchemeMeta.name = "color-scheme";
    colorSchemeMeta.content = "light dark";
    document.head.append(colorSchemeMeta);
  });

  afterEach(() => {
    document.head
      .querySelectorAll('meta[name="color-scheme"]')
      .forEach((element) => element.remove());
    vi.unstubAllGlobals();
  });

  it("allows light, dark, and system preferences", async () => {
    const user = userEvent.setup();
    render(<ThemeSwitcher />);

    const themeSelect = screen.getByRole("combobox", { name: "Theme_Label" });

    expect(themeSelect).toHaveValue("system");
    expect(
      screen.getByRole("option", { name: "SystemTheme_Label" })
    ).toBeInTheDocument();

    await user.selectOptions(themeSelect, "dark");

    expect(localStorage.getItem("theme")).toBe("dark");
    expect(themeSelect).toHaveValue("dark");
    expect(document.documentElement).toHaveClass("dark");
    expect(
      document.head.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
    ).toHaveProperty("content", "dark");

    await user.selectOptions(themeSelect, "light");

    expect(localStorage.getItem("theme")).toBe("light");
    expect(themeSelect).toHaveValue("light");
    expect(document.documentElement).not.toHaveClass("dark");
    expect(
      document.head.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
    ).toHaveProperty("content", "light");

    await user.selectOptions(themeSelect, "system");

    expect(localStorage.getItem("theme")).toBeNull();
    expect(themeSelect).toHaveValue("system");
    expect(
      document.head.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
    ).toHaveProperty("content", "light dark");
  });

  it("keeps multiple switchers synchronized", async () => {
    const user = userEvent.setup();
    render(
      <>
        <ThemeSwitcher />
        <ThemeSwitcher />
      </>
    );

    const selects = screen.getAllByRole("combobox", { name: "Theme_Label" });
    await user.selectOptions(selects[0], "dark");

    selects.forEach((select) => {
      expect(select).toHaveValue("dark");
    });
  });
});
