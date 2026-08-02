import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useSearchParams } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "i18n";
import JoinGroup from "./index";
import groupService from "services/groupService";
import joinRequestService from "services/joinRequestService";

vi.mock("services/groupService");
vi.mock("services/joinRequestService");

const mockedGroupService = vi.mocked(groupService);
const mockedJoinRequestService = vi.mocked(joinRequestService);

function LoginStub() {
  const [searchParams] = useSearchParams();
  return <div>Login next={searchParams.get("next")}</div>;
}

function renderJoinGroup(path: string) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/login" element={<LoginStub />} />
          <Route path="/join-group/:code" element={<JoinGroup />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

const group = {
  id: 1,
  name: "Grupo Teste",
  picture: undefined,
} as any;

describe("JoinGroup - authentication", () => {
  afterEach(() => {
    localStorage.removeItem("token");
  });

  it("redirects to login carrying the current route as `next` when unauthenticated", () => {
    mockedGroupService.retrieveByCode.mockResolvedValue(group);

    renderJoinGroup("/join-group/ABC123");

    expect(screen.getByText("Login next=/join-group/ABC123")).toBeInTheDocument();
  });

  it("keeps the join flow when the user is authenticated", async () => {
    localStorage.setItem("token", "some-token");
    mockedGroupService.retrieveByCode.mockResolvedValue(group);
    mockedJoinRequestService.me.mockResolvedValue({ status: "pending" } as any);

    renderJoinGroup("/join-group/ABC123");

    expect(await screen.findByText("Grupo Teste")).toBeInTheDocument();
    expect(screen.queryByText(/Login next=/)).not.toBeInTheDocument();
  });
});
