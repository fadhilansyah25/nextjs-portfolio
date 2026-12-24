import React from "react";
import { useActiveSectionContext } from "@/context/active-section-context";
import { useInView } from "framer-motion";
import { SectionName } from "./types";

export function useSectionInView(sectionName: SectionName) {
  const { setActiveSection, timesOfLastClick } = useActiveSectionContext();
  const ref = React.useRef<HTMLElement>(null);
  // a section is active while it crosses a line 40% down the screen, so only one matches at a time
  const isInView = useInView(ref, { margin: "-40% 0px -60% 0px" });

  React.useEffect(() => {
    let isMount = true;

    if (isInView && isMount && Date.now() - timesOfLastClick > 1000) {
      setActiveSection(sectionName);
    }

    return () => {
      isMount = false;
    };
  }, [isInView, setActiveSection, timesOfLastClick, sectionName]);

  return {
    ref,
  } as const;
}
