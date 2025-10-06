import { getMainData } from "@/api/api";
import React from "react";
import { Logo, RoundButton } from "@/shared/ui";
import { VKIcon, TGIcon, DzenIcon, YTIcon } from "./ui";

import cl from "./footer.module.css";
import Link from "next/link";

export const Footer = async () => {
  const res = await getMainData();

  return (
    <footer className={cl.footer}>
      <div className={cl.content}>
        <Logo />
        <div className={cl.socials}>
          <Link href={res.socials.vk.url ?? "/"}>
            <RoundButton variant={"white"}>
              <VKIcon />
            </RoundButton>
          </Link>
          <Link href={res.socials.telegram.url ?? "/"}>
            <RoundButton variant={"white"}>
              <TGIcon />
            </RoundButton>
          </Link>
          <Link href={res.socials.dzen.url ?? "/"}>
            <RoundButton variant={"white"}>
              <DzenIcon />
            </RoundButton>
          </Link>
          <Link href={res.socials.vkVideo.url ?? "/"}>
            <RoundButton variant={"white"}>
              <YTIcon />
            </RoundButton>
          </Link>
        </div>
      </div>
    </footer>
  );
};
