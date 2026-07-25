"use client";

import { useEffect, useState } from "react";
import { Answers } from "./types";

export function useAnswers() {
  const [answers, setAnswers] = useState<Answers>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("creators.answers");
      if (raw) setAnswers(JSON.parse(raw));
    } catch {
      /* 무시 */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("creators.answers", JSON.stringify(answers));
    } catch {
      /* 무시 */
    }
  }, [answers, ready]);

  return { answers, setAnswers, ready };
}
