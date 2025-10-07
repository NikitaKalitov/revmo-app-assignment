import React, { HTMLAttributes } from "react";
import clsx from "clsx";
import { LogoIcon, LogoTextIcon } from "./ui";

import cl from "./logo.module.css";

type Props = HTMLAttributes<HTMLDivElement>;

export const Logo = ({ className, ...props }: Props) => {
  return (
    <div className={clsx(cl.logo, className)} {...props}>
      <LogoIcon />
      <LogoTextIcon />
    </div>
  );
};
