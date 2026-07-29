import { CoreGathering } from "services/gatheringService";
import { toDateInputValue, toTimeInputValue } from "utils/date";
import type { FormData } from "./steps";
import type { PaymentMethod } from "./steps/PaymentStep";

export function mapGatheringToFormData(gathering: CoreGathering): Partial<FormData> {
  const isHours = gathering.duration_minutes % 60 === 0;

  return {
    date: toDateInputValue(gathering.scheduled_at),
    time: toTimeInputValue(gathering.scheduled_at),
    duration: isHours ? gathering.duration_minutes / 60 : gathering.duration_minutes,
    durationUnit: isHours ? "hours" : "minutes",
    location: gathering.location,
    court: gathering.court,
    maxPlayers: gathering.max_players,
    minPlayers: gathering.min_players,
    hasWaitlist: gathering.has_waitlist,
    payAfterConfirmation: gathering.pay_after_confirmation,
    paymentMethods: gathering.payment_methods.split(",").filter(Boolean) as PaymentMethod[],
    pricePerHour: Number(gathering.price_per_hour),
    cancelUntilDate: toDateInputValue(gathering.cancel_until),
    cancelUntilTime: toTimeInputValue(gathering.cancel_until),
    payUntilDate: toDateInputValue(gathering.pay_until),
    payUntilTime: toTimeInputValue(gathering.pay_until),
  };
}
