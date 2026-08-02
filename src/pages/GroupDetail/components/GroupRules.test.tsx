import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "i18n";
import GroupRules from "./GroupRules";
import groupRuleService from "services/groupRuleService";
import groupService from "services/groupService";
import { ConfirmActionProvider } from "components/Shared/ConfirmAction";

vi.mock("services/groupRuleService");
vi.mock("services/groupService");

const mockedGroupRuleService = vi.mocked(groupRuleService);
const mockedGroupService = vi.mocked(groupService);

const rules = [
  { id: "1", gatheringGroupId: "1", description: "Chegar no horário", gatheringGroup: null },
];

function renderGroupRules() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/group/1"]}>
        <ConfirmActionProvider>
          <Routes>
            <Route path="/group/:groupId" element={<GroupRules open onClose={() => {}} />} />
          </Routes>
        </ConfirmActionProvider>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("GroupRules - permissions by admin status", () => {
  it("shows add/edit/delete actions when the user is the group admin", async () => {
    mockedGroupRuleService.list.mockResolvedValue(rules);
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: true, is_admin: true });

    renderGroupRules();

    expect(await screen.findByText("Chegar no horário")).toBeInTheDocument();
    expect(screen.getAllByRole("button").length).toBeGreaterThan(0);
    expect(document.querySelector('[data-testid="AddIcon"]')).toBeInTheDocument();
    expect(document.querySelector('[data-testid="EditIcon"]')).toBeInTheDocument();
    expect(document.querySelector('[data-testid="DeleteOutlineIcon"]')).toBeInTheDocument();
  });

  it("hides add/edit/delete actions when the user is not the group admin (read-only)", async () => {
    mockedGroupRuleService.list.mockResolvedValue(rules);
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: true, is_admin: false });

    renderGroupRules();

    expect(await screen.findByText("Chegar no horário")).toBeInTheDocument();
    expect(document.querySelector('[data-testid="AddIcon"]')).not.toBeInTheDocument();
    expect(document.querySelector('[data-testid="EditIcon"]')).not.toBeInTheDocument();
    expect(document.querySelector('[data-testid="DeleteOutlineIcon"]')).not.toBeInTheDocument();
  });
});
