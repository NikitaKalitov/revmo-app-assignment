import React, { HTMLAttributes } from "react";
import clsx from "clsx";

import cl from "./download-corner-button.module.css";

type Props = HTMLAttributes<HTMLDivElement>;

export const DownloadCornerButton = ({ className, ...props }: Props) => {
  return (
    <div className={clsx(cl.downloadCornerButton, className)} {...props}>
      DownloadCornerButton
    </div>
  );
};
