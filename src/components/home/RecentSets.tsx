"use client";

import { useTranslation } from "react-i18next";

export default function RecentSets() {
  const { t } = useTranslation();

  return (
    <div className="px-5 mb-5">
      <p className="text-sm font-semibold text-[#26215C] dark:text-[#E8E6FF] mb-3">
        {t("home.recentSets")}
      </p>
      <div
        className="bg-white dark:bg-[#1C1A2E] rounded-2xl p-5 flex flex-col items-center justify-center min-h-[100px]"
        style={{ boxShadow: "0 4px 16px rgba(74,63,160,0.08)" }}
      >
        <p className="text-gray-300 dark:text-[#4A4860] text-sm">
          {t("home.noCards")}
        </p>
        <p className="text-gray-300 dark:text-[#4A4860] text-xs mt-1">
          {t("home.startHint")}
        </p>
      </div>
    </div>
  );
}
