import { describe, it, expect, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useSearchParams } from "react-router-dom";
import RequireAuth from "./RequireAuth";

function LoginStub() {
  const [searchParams] = useSearchParams();
  return <div>Login next={searchParams.get("next")}</div>;
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<LoginStub />} />
        <Route element={<RequireAuth />}>
          <Route path="/group/:groupId" element={<div>Página do grupo</div>} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

describe("RequireAuth", () => {
  afterEach(() => {
    localStorage.removeItem("token");
  });

  it("renders the protected route when the user is authenticated", () => {
    localStorage.setItem("token", "some-token");

    renderAt("/group/1?tab=info");

    expect(screen.getByText("Página do grupo")).toBeInTheDocument();
  });

  it("redirects to login carrying the attempted route as `next` when unauthenticated", () => {
    renderAt("/group/1?tab=info");

    expect(screen.getByText("Login next=/group/1?tab=info")).toBeInTheDocument();
  });
});
