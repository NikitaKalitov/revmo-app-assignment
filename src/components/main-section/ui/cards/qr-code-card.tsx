import clsx from "clsx";
import React from "react";
import { ButtonInfo } from "@/types/data-types";

import cl from "./card.module.css";
import { RoundIcon, Text18pt } from "@/shared/ui";
import { ScanBarcode } from "iconsax-reactjs";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  data: ButtonInfo;
}

export const QRCodeCard = ({ data, className }: Props) => {
  return (
    <div className={clsx(cl.card, cl.smallerGap, cl.qrCode, className)}>
      <RoundIcon variant="green">
        <ScanBarcode size="24" color="var(--white)" />
      </RoundIcon>
      <Text18pt variant={"black"}>{data.label}</Text18pt>
      <img src={data.url ?? ""} alt={"qr-code"} className={cl.image} />
    </div>
  );
};
