import React from "react";
import clsx from "clsx";

import cl from "./round-button.module.css";

interface Props extends React.HTMLAttributes<HTMLButtonElement> {
  variant: "white" | "black" | "transparent";
  disabled?: boolean;
}

export const RoundButton = ({
  variant,
  children,
  className,
  disabled = false,
  ...props
}: Props) => {
  return (
    <button
      className={clsx(
        cl.wrapper,
        variant === "white" && cl.white,
        variant === "transparent" && cl.transparent,
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
