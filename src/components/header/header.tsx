import React from "react";
import { getNavigationData } from "@/api/api";
import { LargeMenu, MobileMenu } from "./ui";

export const Header = async () => {
  const res = await getNavigationData();
  return (
    <>
      <header>
        <MobileMenu menu={res.menu} />
        <LargeMenu />
      </header>
    </>
  );
};
