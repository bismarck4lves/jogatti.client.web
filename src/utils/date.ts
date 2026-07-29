export function toDateInputValue(iso: string) {
    const d = new Date(iso);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function toTimeInputValue(iso: string) {
    const d = new Date(iso);
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
}

export function formatTargetDate(iso: string) {
    const d = new Date(iso);
    const weekday = d.toLocaleDateString("pt-BR", { weekday: "short" }).toUpperCase().replace(".", "");
    const day = String(d.getDate()).padStart(2, "0");
    const month = d.toLocaleDateString("pt-BR", { month: "short" }).toUpperCase().replace(".", "");
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    return { date: `${weekday} ${day} ${month}`, time: `${hours}h${minutes}` };
}