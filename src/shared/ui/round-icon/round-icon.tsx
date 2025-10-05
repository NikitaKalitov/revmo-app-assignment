import clsx from "clsx";
import React, { HTMLAttributes } from "react";

import cl from "./round-icon.module.css";

interface Props extends HTMLAttributes<HTMLDivElement> {
  variant: "white" | "black" | "violet" | "green";
}

export const RoundIcon = ({
  variant,
  children,
  className,
  ...props
}: Props) => {
  return (
    <div
      className={clsx(
        cl.wrapper,
        variant === "black" && cl.black,
        variant === "violet" && cl.violet,
        variant === "green" && cl.green,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
