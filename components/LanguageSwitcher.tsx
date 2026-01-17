"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Icon } from "@iconify/react";

const languages = [
  {
    code: "id",
    label: "Bahasa Indonesia",
    flag: "twemoji:flag-indonesia",
  },
  {
    code: "en",
    label: "English",
    flag: "twemoji:flag-united-states",
  },
];

export function LanguageSwitcher() {
  const currentLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  const currentLanguage = languages.find((lang) => lang.code === currentLocale);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-10 w-10" aria-label="Switch language">
          <Icon icon="lucide:languages" className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {languages.map((language) => (
          <DropdownMenuItem key={language.code} onClick={() => handleLocaleChange(language.code)} className={`flex items-center gap-3 cursor-pointer ${currentLocale === language.code ? "bg-muted" : ""}`}>
            <Icon icon={language.flag} className="h-5 w-5" />
            <span className="flex-1">{language.label}</span>
            {currentLocale === language.code && <Icon icon="lucide:check" className="h-4 w-4 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
