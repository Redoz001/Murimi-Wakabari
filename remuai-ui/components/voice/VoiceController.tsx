"use client";

import { useEffect, useRef } from "react";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import Speech from "speak-tts";

import { askRemuAI } from "@/lib/openjarvis";

export default function VoiceController() {
  const speech = useRef<Speech | null>(null);

  const {
    transcript,
    resetTranscript,
    browserSupportsSpeechRecognition,
    listening,
  } = useSpeechRecognition();

  useEffect(() => {
    if (typeof window === "undefined") return;

    async function init() {
      speech.current = new Speech();

      await speech.current.init({
        volume: 1,
        lang: "en-US",
        rate: 1,
        pitch: 1,
      });

      await speech.current.speak({
        text: "Remu AI is online.",
      });

      console.log("Speech initialized");

      await SpeechRecognition.startListening({
        continuous: true,
        language: "en-US",
      });

      console.log("Listening started");
    }

    init();
  }, []);

  useEffect(() => {
    console.log("Listening:", listening);
  }, [listening]);

  useEffect(() => {
    console.log("Transcript:", transcript);

    if (!transcript.trim()) return;

    const timer = setTimeout(async () => {
      try {
        SpeechRecognition.stopListening();

        console.log("Sending:", transcript);

        const reply = await askRemuAI(transcript);

        console.log("Reply:", reply);

        if (speech.current) {
          await speech.current.speak({
            text: reply,
          });
        }

        resetTranscript();

        SpeechRecognition.startListening({
          continuous: true,
          language: "en-US",
        });

      } catch (err) {
        console.error(err);

        SpeechRecognition.startListening({
          continuous: true,
          language: "en-US",
        });
      }
    }, 1500);

    return () => clearTimeout(timer);

  }, [transcript]);

  if (!browserSupportsSpeechRecognition) {
    return null;
  }

  return null;
}