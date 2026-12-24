"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";
import MarioGif from "@/public/chill-mario.gif";
import Image from "next/image";

export default function About() {
  const { ref } = useSectionInView("About", { amount: 0.5 });

  return (
    <motion.section
      ref={ref}
      className="mb-28 mt-20 max-w-[45rem] scroll-mt-28 px-4 leading-7"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>

      <p className="mb-3">
        I'm a .NET full-stack developer at Visionet Data International. I turn
        business requirements into working features and provide L3 production
        support, tracing critical bugs to their root cause with Grafana and
        ArgoCD.
      </p>

      <p className="mb-3">
        Before a release, I validate pipelines and containerized apps locally
        with GitLab, Docker, and Kubernetes (Kind) to catch issues early. I hold
        a bachelor's degree in Informatics Engineering from the University of
        Pamulang.
      </p>

      <p className="mb-3">
        Outside work, I follow Formula 1 and football, and I enjoy reading about
        military technology, religion, and philosophy.
      </p>

      <figure className="mt-8">
        <Image src={MarioGif} alt="mario-chill gif" className="mb-3" />
        <figcaption className="text-center text-xs text-blue-600 hover:cursor-pointer">
          <a href="https://www.behance.net/pixeljeff">
            Chill Mario by Pixel Jeff
          </a>
        </figcaption>
      </figure>
    </motion.section>
  );
}
