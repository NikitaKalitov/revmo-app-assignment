import clsx from "clsx";
import React from "react";
import { ButtonInfo } from "@/types/data-types";

import cl from "./card.module.css";
import { RoundIcon, Text18pt } from "@/shared/ui";
import { VideoSquare } from "iconsax-reactjs";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  data: ButtonInfo;
}

const twoPerLine = (text: string) =>
  text
    .trim()
    .split(/\s+/)
    .reduce((acc, w, i) => acc + w + (i % 2 === 1 ? "\n" : " "), "");

export const WatchVideoCard = ({ data, className }: Props) => {
  return (
    <div className={clsx(cl.card, cl.smallerGap, className)}>
      <RoundIcon variant="violet">
        <VideoSquare size="24" color="var(--white)" />
      </RoundIcon>
      <Text18pt variant={"black"} className={cl.twoPerLine}>
        {twoPerLine(data.label ?? "")}
      </Text18pt>
    </div>
  );
};
