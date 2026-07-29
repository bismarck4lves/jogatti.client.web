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
    cancelUntilDate: gathering.cancel_until ? toDateInputValue(gathering.cancel_until) : undefined,
    cancelUntilTime: gathering.cancel_until ? toTimeInputValue(gathering.cancel_until) : undefined,
    payUntilDate: gathering.pay_until ? toDateInputValue(gathering.pay_until) : undefined,
    payUntilTime: gathering.pay_until ? toTimeInputValue(gathering.pay_until) : undefined,
  };
}
