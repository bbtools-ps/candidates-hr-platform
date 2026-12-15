import i18next from "i18next";
import { useEffect, useId } from "react";
import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "sr", name: "Srpski" },
];

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const selectId = useId();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    void i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="flex flex-col items-start">
      <label
        htmlFor={selectId}
        className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        {t("Language_Label")}
      </label>
      <select
        id={selectId}
        className="bg-transparent p-2 dark:text-white"
        defaultValue={i18next.resolvedLanguage}
        key={i18next.resolvedLanguage}
        onChange={handleChange}
      >
        {LANGUAGES.map(({ code, name }) => (
          <option
            key={code}
            value={code}
            className="dark:bg-slate-900 dark:text-white"
          >
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
