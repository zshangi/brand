import Blog from "../components/Blog";
import ScrollUp from "../components/Common/ScrollUp";
import Main from "../components/Main";
import Hero from "../components/Hero";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Matrixz Dashboard ",
  description: "We help you manage the best to become the greatest",
  // other metadata
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Main />
      <Blog />
    </>
  );
}
