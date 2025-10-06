import React from "react";
import { getNavigationData } from "@/api/api";
import { DownloadCornerButton, LargeMenu, MobileMenu } from "./ui";
import { Logo } from "@/shared/ui";

export const Header = async () => {
  const res = await getNavigationData();
  return (
    <>
      <DownloadCornerButton />
      {/* <Logo /> */}
      <header>
        <MobileMenu menu={res.menu} />
        <LargeMenu />
      </header>
    </>
  );
};
