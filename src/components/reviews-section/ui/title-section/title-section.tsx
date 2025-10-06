import React, { HTMLAttributes } from "react";

import cl from "./title-section.module.css";
import clsx from "clsx";
import { ShadowEllipsis } from "@/shared/ui";

interface Props extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
}

export const TitleSection = ({
  title,
  description,
  className,
  ...props
}: Props) => {
  return (
    <div className={clsx(cl.section, className)} {...props}>
      <h1>{title}</h1>
      <h2>{description}</h2>
      <ShadowEllipsis className={cl.shadow} />
    </div>
  );
};
