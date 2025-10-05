import React from "react";
import { getNavigationData } from "@/api/api";
import { LogoButton } from "../logo-button/logo-button";
import { DownloadCornerButton } from "../download-corner-button/download-corner-button";
import { LargeMenu, MobileMenu } from "./ui";

export const Header = async () => {
  const res = await getNavigationData();
  return (
    <>
      <DownloadCornerButton />
      <LogoButton />
      <header>
        <MobileMenu menu={res.menu} />
        <LargeMenu />
      </header>
    </>
  );
};
