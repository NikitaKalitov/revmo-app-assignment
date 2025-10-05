import clsx from "clsx";
import React from "react";

import { getMainData } from "@/api/api";
import { InfoCard, QRCodeCard, VideoCard, WatchVideoCard } from "./ui/cards";

import cl from "./main-section.module.css";

export const MainSection = async () => {
  const { buttons, subtitle, title, videoUrl, sidebar } = await getMainData();

  return (
    <main className={clsx(cl.main)}>
      <InfoCard buttons={buttons} subtitle={subtitle} title={title} />
      <VideoCard videoUrl={videoUrl} />
      <WatchVideoCard data={sidebar.watch_video} />
      <QRCodeCard data={sidebar.qr_code} />
    </main>
  );
};
