"use client";

import { useRouter, usePathname } from "next/navigation";
import { TabBar } from "antd-mobile";
import {
  AppOutline,
  UnorderedListOutline,
  UserOutline,
  FillinOutline,
} from "antd-mobile-icons";

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="relative bg-white dark:bg-[#1C1A2E] border-t border-gray-100 dark:border-[#2A2840]">
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
          <div
            className="w-15 h-15 rounded-full bg-violet-600 flex items-center justify-center cursor-pointer 
                  shadow-[0_8px_20px_-4px_rgba(124,58,237,0.4),0_4px_10px_-2px_rgba(124,58,237,0.2)] 
                  transition-shadow duration-300 hover:shadow-[0_12px_24px_-4px_rgba(124,58,237,0.5)]"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
        </div>
        <TabBar
          activeKey={pathname}
          onChange={(key) => router.push(key)}
          style={{ paddingBottom: "8px", paddingTop: "8px" }}
        >
          <TabBar.Item key="/" icon={<AppOutline />} title="Главная" />
          <TabBar.Item key="/learn" icon={<FillinOutline />} title="Учить" />
          <TabBar.Item
            key="/scan"
            icon={<span style={{ width: 56 }} />}
            title=""
          />
          <TabBar.Item
            key="/cards"
            icon={<UnorderedListOutline />}
            title="Карточки"
          />
          <TabBar.Item key="/profile" icon={<UserOutline />} title="Профиль" />
        </TabBar>
      </div>
    </div>
  );
}
