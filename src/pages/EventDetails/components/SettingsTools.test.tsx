import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SettingsTools from "./SettingsTools";
import { EventDetailsProvider } from "../context";
import { ConfirmActionProvider } from "components/Shared/ConfirmAction";
import gatheringService, { CoreGathering } from "services/gatheringService";

vi.mock("services/gatheringService");

const mockedGatheringService = vi.mocked(gatheringService);

const baseGathering = {
  id: 1,
  gathering_group: { id: 1, name: "Grupo Teste" },
  me: null,
  duration_minutes: 60,
  location: { name: "Quadra Central" },
  has_waitlist: false,
  pay_after_confirmation: false,
  pix_key: "jogador@example.com",
  pix_key_type: "email",
  price_per_hour: "50.00",
} as unknown as CoreGathering;

function renderAt(gathering: CoreGathering) {
  mockedGatheringService.retrieve.mockResolvedValue(gathering);
  mockedGatheringService.participants.mockResolvedValue([]);

  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/group/1/gathering/1"]}>
        <ConfirmActionProvider>
          <Routes>
            <Route
              path="/group/:groupId/gathering/:gatheringId"
              element={
                <EventDetailsProvider>
                  <SettingsTools />
                </EventDetailsProvider>
              }
            />
            <Route path="/group/:groupId/gathering/:gatheringId/edit" element={<div>Wizard de edição</div>} />
            <Route path="/group/:groupId/gathering/:gatheringId/history" element={<div>Página de histórico</div>} />
          </Routes>
        </ConfirmActionProvider>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("SettingsTools - navigation target depends on whether the gathering already happened", () => {
  it("navigates to the edit wizard for a gathering that hasn't happened yet", async () => {
    const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    renderAt({ ...baseGathering, scheduled_at: futureDate });

    const tuneButton = await screen.findByTestId("TuneIcon");
    await userEvent.click(tuneButton);

    expect(await screen.findByText("Wizard de edição")).toBeInTheDocument();
  });

  it("navigates to the read-only history page for a gathering that already happened", async () => {
    const pastDate = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    renderAt({ ...baseGathering, scheduled_at: pastDate });

    const tuneButton = await screen.findByTestId("TuneIcon");
    await userEvent.click(tuneButton);

    expect(await screen.findByText("Página de histórico")).toBeInTheDocument();
  });
});
