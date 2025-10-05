import clsx from "clsx";
import React from "react";

import cl from "./texts.module.css";

interface Props extends React.HTMLAttributes<HTMLParagraphElement> {
  variant: "white" | "black";
}

export const Text14pt = ({ variant, children, className, ...props }: Props) => {
  return (
    <p
      className={clsx(cl.text14pt, variant === "black" && cl.black, className)}
      {...props}
    >
      {children}
    </p>
  );
};

export const Text16pt = ({ variant, children, className, ...props }: Props) => {
  return (
    <p
      className={clsx(cl.text16pt, variant === "black" && cl.black, className)}
      {...props}
    >
      {children}
    </p>
  );
};

export const Text18pt = ({ variant, children, className, ...props }: Props) => {
  return (
    <p
      className={clsx(cl.text18pt, variant === "black" && cl.black, className)}
      {...props}
    >
      {children}
    </p>
  );
};
