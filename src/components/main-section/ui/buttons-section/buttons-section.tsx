import React from "react";
import clsx from "clsx";
import { Apple, Google, ImportCurve } from "iconsax-reactjs";

import { RoundButton, Text14pt } from "@/shared/ui";
import { ButtonInfo } from "@/types/data-types";

import cl from "./buttons-section.module.css";

interface Props {
  buttons: {
    ios: ButtonInfo;
    android: ButtonInfo;
    apk: ButtonInfo;
  };
}

export const ButtonsSection = ({ buttons }: Props) => {
  return (
    <>
      <RoundButton
        variant="black"
        className={clsx(cl.fullWidth, cl.animated)}
        disabled={!buttons.ios.enabled}
      >
        <div className={clsx(cl.wrapper, cl.filled)}>
          <Apple
            size={"24"}
            color="var(--white)"
            variant="Bold"
            className={cl.noHoverIcon}
          />
          <Text14pt variant="white" className={cl.text}>
            {buttons.ios.label}
          </Text14pt>
          <ImportCurve
            size={"24"}
            color="var(--white)"
            variant="Linear"
            className={cl.onHoverIcon}
          />
        </div>
      </RoundButton>
      <RoundButton
        variant="black"
        className={clsx(cl.fullWidth, cl.animated)}
        disabled={!buttons.android.enabled}
      >
        <div className={clsx(cl.wrapper, cl.filled)}>
          <Google
            size={"24"}
            color="var(--white)"
            variant="Bold"
            className={cl.noHoverIcon}
          />
          <Text14pt variant="white" className={cl.text}>
            {buttons.android.label}
          </Text14pt>
          <ImportCurve
            size={"24"}
            color="var(--white)"
            variant="Linear"
            className={cl.onHoverIcon}
          />
        </div>
      </RoundButton>
      <RoundButton
        variant={"transparent"}
        className={clsx(cl.fullWidth, cl.transparent)}
        disabled={!buttons.apk.enabled}
      >
        <div className={clsx(cl.wrapper)}>
          <Text14pt variant="black" className={cl.text}>
            {buttons.apk.label}
          </Text14pt>
          <ImportCurve size={"24"} color="var(--black)" variant="Linear" />
        </div>
      </RoundButton>
    </>
  );
};
