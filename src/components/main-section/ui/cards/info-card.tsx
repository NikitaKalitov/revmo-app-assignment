import React from "react";
import { clsx } from "clsx";

import { ButtonInfo } from "@/types/data-types";

import cl from "./card.module.css";
import { ButtonsSection } from "../buttons-section/buttons-section";
import { ShadowRound } from "@/shared/ui";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle: string;
  buttons: {
    ios: ButtonInfo;
    android: ButtonInfo;
    apk: ButtonInfo;
  };
}

export const InfoCard = ({ title, subtitle, buttons, ...props }: Props) => {
  return (
    <div className={clsx(cl.card, cl.relative)} {...props}>
      <section className={cl.section}>
        <h1>{title}</h1>
        <h2>{subtitle}</h2>
      </section>
      <section className={cl.section}>
        <ButtonsSection buttons={buttons} />
      </section>
      <ShadowRound className={cl.shadow} />
    </div>
  );
};
