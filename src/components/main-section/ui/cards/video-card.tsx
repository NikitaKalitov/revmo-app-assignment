import React, { HTMLAttributes } from "react";

import cl from "./card.module.css";

interface Props extends HTMLAttributes<HTMLDivElement> {
  videoUrl: string;
}

export const VideoCard = ({ videoUrl, ...props }: Props) => {
  return (
    <div {...props}>
      <video
        className={cl.video}
        src={videoUrl}
        autoPlay
        muted
        playsInline
        loop
        // controls
        preload="metadata"
      />
    </div>
  );
};
