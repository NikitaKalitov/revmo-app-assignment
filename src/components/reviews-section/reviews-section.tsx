import React from "react";
import { TitleSection } from "./ui";
import { getSliderData } from "@/api/api";
import { Slider } from "./ui/slider/slider";

import cl from "./reviews-section.module.css";

export const ReviewsSection = async () => {
  const res = await getSliderData();
  return (
    <section className={cl.section}>
      <TitleSection title={res.title} description={res.description} />
      <Slider reviews={res.data} />
    </section>
  );
};
