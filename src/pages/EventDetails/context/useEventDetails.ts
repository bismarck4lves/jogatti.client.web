import { useContext } from "react";
import { EventDetailsContext } from "./EventDetailsContext";

export function useEventDetails() {
  const ctx = useContext(EventDetailsContext);
  if (!ctx) {
    throw new Error("useEventDetails deve ser usado dentro de <EventDetailsProvider>");
  }
  return ctx;
}
