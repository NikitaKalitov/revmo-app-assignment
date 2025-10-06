import React from "react";
import clsx from "clsx";
import { LogoIcon, LogoTextIcon } from "./ui";

import cl from "./logo.module.css";

export const Logo = () => {
  return (
    <div className={clsx(cl.logo)}>
      <LogoIcon />
      <LogoTextIcon />
    </div>
  );
};
