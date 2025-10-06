import clsx from "clsx";
import React, { HTMLAttributes } from "react";
import { Text14pt, Text16pt } from "@/shared/ui";
import { Calendar } from "iconsax-reactjs";

import cl from "./user-info.module.css";

interface Props extends HTMLAttributes<HTMLDivElement> {
  name: string;
  date: string;
  photo: string;
}

export const UserInfo = ({ name, date, photo, className, ...props }: Props) => {
  return (
    <div className={clsx(cl.wrapper, className)} {...props}>
      <img src={photo} alt="profile-pic" className={cl.img} />
      <Text16pt variant={"black"} className={clsx(cl.text, cl.center)}>
        {name}
      </Text16pt>
      <Text14pt variant="black" className={clsx(cl.center)}>
        {date}
      </Text14pt>
      <Calendar color="var(--blue-brand)" />
    </div>
  );
};
