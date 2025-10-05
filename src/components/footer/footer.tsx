import { getMainData } from "@/api/api";
import React from "react";

export const Footer = () => {
  const res = getMainData();

  return <footer>Footer</footer>;
};
