import { useColorScheme } from "@/hooks/useColorScheme";
import { useTranslation } from "react-i18next";
import { useId } from "react";

export default function ThemeSwitcher() {
  const { t } = useTranslation();
  const selectId = useId();
  const { preference, setPreference } = useColorScheme();

  return (
    <div className="flex flex-col items-start">
      <label
        htmlFor={selectId}
        className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        {t("Theme_Label")}
      </label>
      <select
        id={selectId}
        value={preference}
        onChange={(event) => {
          const nextPreference = event.target.value;
          if (
            nextPreference === "system" ||
            nextPreference === "light" ||
            nextPreference === "dark"
          ) {
            setPreference(nextPreference);
          }
        }}
        className="bg-transparent p-2 dark:text-white"
      >
        <option value="system" className="dark:bg-slate-900 dark:text-white">
          {t("SystemTheme_Label")}
        </option>
        <option value="light" className="dark:bg-slate-900 dark:text-white">
          {t("LightTheme_Label")}
        </option>
        <option value="dark" className="dark:bg-slate-900 dark:text-white">
          {t("DarkTheme_Label")}
        </option>
      </select>
    </div>
  );
}
