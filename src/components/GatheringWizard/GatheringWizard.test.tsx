import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "i18n";
import GatheringWizard from "./index";

async function goNext() {
  await userEvent.click(screen.getByRole("button", { name: "Próximo" }));
}

describe("GatheringWizard navigation", () => {
  it("only creates the gathering when Confirmar is clicked on the Review step, never while advancing through earlier steps", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<GatheringWizard onSubmit={onSubmit} />);

    // When
    fireEventChange("Data", "2099-01-01");
    fireEventChange("Hora", "10:00");
    fireEventChange("Quantidade", "2");
    await goNext();

    // Where
    fireEventChange("Nome do local", "Quadra Central");
    await goNext();

    // Slots — every field optional, nothing to fill
    await goNext();

    // Payment
    fireEventChange("Chave Pix", "jogador@example.com");
    fireEventChange("Valor por hora (R$)", "50");
    await goNext();

    // Cancellation — every field optional, nothing to fill
    await goNext();

    // Must land on Review, and must NOT have submitted anything yet.
    expect(await screen.findByText("Confira antes de finalizar")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();

    // Only the explicit confirm click on Review should submit.
    await userEvent.click(screen.getByRole("button", { name: "Criar evento" }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("Voltar returns to the previous step by id", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<GatheringWizard onSubmit={onSubmit} />);

    fireEventChange("Data", "2099-01-01");
    fireEventChange("Hora", "10:00");
    fireEventChange("Quantidade", "2");
    await goNext();

    expect(screen.getByText("Onde vai ser o encontro?")).toBeInTheDocument();

    await userEvent.click(screen.getByText("Voltar"));

    expect(screen.getByText("Quando vai acontecer o evento?")).toBeInTheDocument();
  });
});

function fireEventChange(label: string, value: string) {
  const input = screen.getByLabelText(label) as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")!.set!;
  setter.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}
