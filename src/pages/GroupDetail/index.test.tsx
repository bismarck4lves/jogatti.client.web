import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "i18n";
import GroupDetail from "./index";
import groupService from "services/groupService";

vi.mock("services/groupService");
vi.mock("./components/GroupRules", () => ({ default: () => null }));
vi.mock("./components/GroupGatherings", () => ({ default: () => null }));
vi.mock("./components/Gathear", () => ({ default: () => null }));

const mockedGroupService = vi.mocked(groupService);

function renderGroupDetail() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={["/group/1"]}>
        <Routes>
          <Route path="/group/:groupId" element={<GroupDetail />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

const group = {
  id: "1",
  name: "Grupo Teste",
  code: "ABC123",
  is_public_group: true,
  members_count: 5,
  isActive: true,
  isDeleted: false,
  members: [],
  rules: [],
} as any;

describe("GroupDetail - visibility of 'Novo evento' by admin status", () => {
  it("shows 'Novo evento' when the user is the group admin", async () => {
    mockedGroupService.retrieve.mockResolvedValue(group);
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: true, is_admin: true });

    renderGroupDetail();

    expect(await screen.findByText("Novo evento")).toBeInTheDocument();
  });

  it("hides 'Novo evento' when the user is not the group admin", async () => {
    mockedGroupService.retrieve.mockResolvedValue(group);
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: true, is_admin: false });

    renderGroupDetail();

    // Wait for the group to render before asserting the button is absent.
    expect(await screen.findByText("Grupo Teste")).toBeInTheDocument();
    expect(screen.queryByText("Novo evento")).not.toBeInTheDocument();
  });
});
