"use client";
import React, { HTMLAttributes, useEffect, useRef } from "react";
import { Review } from "@/types/data-types";
import { Text16pt } from "@/shared/ui";
import cl from "./slider.module.css";
import { UserInfo } from "../user-info/user-info";

interface Props extends HTMLAttributes<HTMLDivElement> {
  reviews: Review[];
}

export const Slider = ({ reviews }: Props) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const viewport = viewportRef.current!;
    const bar = barRef.current!;
    const thumb = thumbRef.current!;

    bar.classList.add(cl.barVisible);
    viewport.classList.add(cl.hideNativeScrollbar);

    const isRTL = getComputedStyle(viewport).direction === "rtl";
    const getMax = () =>
      Math.max(0, viewport.scrollWidth - viewport.clientWidth);

    const getNormScrollLeft = () => {
      const max = getMax();
      const scrollLeft = viewport.scrollLeft;
      if (!isRTL) return Math.min(max, Math.max(0, scrollLeft));
      if (scrollLeft < 0) return Math.min(max, Math.max(0, max + scrollLeft));
      return Math.min(max, Math.max(0, max - scrollLeft));
    };

    const update = () => {
      const max = getMax();
      const norm = getNormScrollLeft();
      const progress = max ? norm / max : 0;

      const barWidth = bar.clientWidth;
      const minThumb = 24;
      const thumbWidth = Math.max(
        minThumb,
        (viewport.clientWidth / viewport.scrollWidth) * barWidth
      );
      const travel = Math.max(0, barWidth - thumbWidth);
      const x = travel * progress;

      thumb.style.width = `${thumbWidth}px`;
      thumb.style.transform = `translateX(${x}px)`;
    };

    update();
    viewport.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(viewport);
    ro.observe(bar);

    return () => {
      bar.classList.remove(cl.barVisible);
      viewport.classList.remove(cl.hideNativeScrollbar);
      viewport.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  return (
    <nav className={cl.carousel} aria-label="Лента карточек">
      <div className={cl.viewport} ref={viewportRef}>
        <ul className={cl.track} role="list">
          {reviews.map((review) => (
            <li className={cl.card} key={review.id}>
              <UserInfo
                name={review.name}
                date={review.date}
                photo={review.photo}
              />
              <div className={cl.content}>
                <Text16pt variant={"black"}>{review.text}</Text16pt>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={cl.bar} aria-hidden="true" ref={barRef}>
        <div className={cl.thumb} ref={thumbRef} />
      </div>
    </nav>
  );
};
