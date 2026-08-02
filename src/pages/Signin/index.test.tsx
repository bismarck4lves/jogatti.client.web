import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "i18n";
import Signin from "./index";
import { signInWithGoogle } from "services/authService";

vi.mock("services/authService", () => ({
  signInWithGoogle: vi.fn(),
  signInWithApple: vi.fn(),
  signInWithFacebook: vi.fn(),
}));

const mockedSignInWithGoogle = vi.mocked(signInWithGoogle);

function renderSignin(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<Signin />} />
        <Route path="/home" element={<div>Home</div>} />
        <Route path="/group/:groupId/gathering/:gatheringId" element={<div>Detalhes do evento</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Signin - redirect after sign-in", () => {
  it("redirects to home when there is no next param", async () => {
    mockedSignInWithGoogle.mockResolvedValue({ access: "a", refresh: "r" });

    renderSignin("/login");

    await userEvent.click(screen.getByText("Continuar com Google"));

    expect(await screen.findByText("Home")).toBeInTheDocument();
  });

  it("redirects to the next param after sign-in", async () => {
    mockedSignInWithGoogle.mockResolvedValue({ access: "a", refresh: "r" });

    renderSignin(`/login?next=${encodeURIComponent("/group/1/gathering/2")}`);

    await userEvent.click(screen.getByText("Continuar com Google"));

    expect(await screen.findByText("Detalhes do evento")).toBeInTheDocument();
  });

  it("ignores a protocol-relative next param and falls back to home", async () => {
    mockedSignInWithGoogle.mockResolvedValue({ access: "a", refresh: "r" });

    renderSignin(`/login?next=${encodeURIComponent("//evil.com")}`);

    await userEvent.click(screen.getByText("Continuar com Google"));

    expect(await screen.findByText("Home")).toBeInTheDocument();
  });
});
