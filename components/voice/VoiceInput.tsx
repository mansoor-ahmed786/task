"use client";

import { Mic, Square } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionEvent = {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
    length: number;
  };
};

type WindowWithSpeech = Window & {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
};

type VoiceInputProps = {
  onResult: (transcript: string) => void | Promise<void>;
  disabled?: boolean;
};

export function VoiceInput({ onResult, disabled }: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const transcriptRef = useRef("");

  function startListening() {
    const SpeechRecognition =
      (window as WindowWithSpeech).SpeechRecognition || (window as WindowWithSpeech).webkitSpeechRecognition;

    if (!SpeechRecognition || disabled) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const value = Array.from({ length: event.results.length })
        .map((_, index) => event.results[index][0].transcript)
        .join(" ");
      transcriptRef.current = value;
      setTranscript(value);
    };
    recognition.onend = () => {
      setIsListening(false);
      const cleanTranscript = transcriptRef.current.trim();
      if (cleanTranscript) onResult(cleanTranscript);
    };

    recognitionRef.current = recognition;
    transcriptRef.current = "";
    setTranscript("");
    setIsListening(true);
    recognition.start();
  }

  function stopListening() {
    recognitionRef.current?.stop();
  }

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={isListening ? stopListening : startListening}
        disabled={disabled}
        className={cn(
          "grid h-14 w-14 shrink-0 place-items-center rounded-full text-white shadow-soft transition active:scale-95 disabled:opacity-50",
          isListening ? "bg-rose-500" : "bg-ink"
        )}
        aria-label={isListening ? "Stop recording" : "Start recording"}
      >
        {isListening ? <Square className="h-5 w-5 fill-current" /> : <Mic className="h-5 w-5" />}
      </button>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{isListening ? "Listening" : "Voice to task"}</p>
        <p className="truncate text-sm text-black/44">
          {transcript || "Tap the mic and say what needs doing"}
        </p>
      </div>
    </div>
  );
}
