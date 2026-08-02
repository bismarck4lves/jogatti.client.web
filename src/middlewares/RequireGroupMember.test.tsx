import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RequireGroupMember from "./RequireGroupMember";
import groupService from "services/groupService";

vi.mock("services/groupService");

const mockedGroupService = vi.mocked(groupService);

function renderAt(path: string) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/home" element={<div>Home</div>} />
          <Route element={<RequireGroupMember />}>
            <Route path="/group/:groupId" element={<div>Página do grupo</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("RequireGroupMember", () => {
  it("renders the protected route when the user is a member of the group", async () => {
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: true, is_admin: false });

    renderAt("/group/1");

    expect(await screen.findByText("Página do grupo")).toBeInTheDocument();
  });

  it("redirects to home when the user is not a member of the group", async () => {
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: false, is_admin: false });

    renderAt("/group/1");

    expect(await screen.findByText("Home")).toBeInTheDocument();
    expect(screen.queryByText("Página do grupo")).not.toBeInTheDocument();
  });
});
