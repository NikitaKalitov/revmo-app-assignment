import clsx from "clsx";
import Link from "next/link";
import { Menu } from "iconsax-reactjs";
import React, { HTMLAttributes } from "react";
import { RoundIcon, Text14pt } from "@/shared/ui";
import { MenuItem } from "@/types/data-types";

import cl from "./styles.module.css";

interface Props extends HTMLAttributes<HTMLDivElement> {
  menu: MenuItem[];
}

export const MobileMenu = ({ menu }: Props) => {
  return (
    <div className={clsx(cl.mobileMenu)}>
      <input className={cl.input} type="checkbox" id="modal-1" hidden />
      <label htmlFor="modal-1" className={clsx(cl.floatingButton)}>
        <RoundIcon variant={"black"}>
          <Menu color="var(--white)" />
        </RoundIcon>
      </label>
      <div className={cl.modal}>
        <label htmlFor="modal-1" className={cl.overlay} />
        <div
          className={cl.dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="m-title"
        >
          {menu.map((e) => {
            return (
              <Link key={e.id} href={e.link}>
                <Text14pt variant={"white"} className={cl.text}>
                  {e.label}
                </Text14pt>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};
