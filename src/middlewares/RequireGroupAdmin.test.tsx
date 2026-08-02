import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import RequireGroupAdmin from "./RequireGroupAdmin";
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
          <Route path="/group/:groupId" element={<div>Página do grupo</div>} />
          <Route element={<RequireGroupAdmin />}>
            <Route path="/group/:groupId/gathering/new" element={<div>Novo evento (página)</div>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("RequireGroupAdmin", () => {
  it("renders the protected route when the user is the group admin", async () => {
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: true, is_admin: true });

    renderAt("/group/1/gathering/new");

    expect(await screen.findByText("Novo evento (página)")).toBeInTheDocument();
  });

  it("redirects to the group page when the user is not the group admin", async () => {
    mockedGroupService.memberCheck.mockResolvedValue({ is_member: true, is_admin: false });

    renderAt("/group/1/gathering/new");

    expect(await screen.findByText("Página do grupo")).toBeInTheDocument();
    expect(screen.queryByText("Novo evento (página)")).not.toBeInTheDocument();
  });
});
