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

export function combineDateTimeToIso(date?: string, time?: string): string | undefined {
    if (!date || !time) return undefined;
    return new Date(`${date}T${time}`).toISOString();
}

export function isPastDateTime(date?: string, time?: string): boolean {
    if (!date || !time) return false;
    return new Date(`${date}T${time}`).getTime() < Date.now();
}

export function formatDurationHours(totalHours: number): string {
    const hours = Math.floor(totalHours);
    const minutes = Math.round((totalHours - hours) * 60);
    if (hours > 0 && minutes > 0) return `${hours}h${minutes}min`;
    if (hours > 0) return `${hours}h`;
    return `${minutes}min`;
}

export function formatFriendlyDateTime(iso: string) {
    const d = new Date(iso);
    const day = d.getDate();
    const month = d.toLocaleDateString("pt-BR", { month: "long" });
    const hours = String(d.getHours()).padStart(2, "0");
    const minutes = String(d.getMinutes()).padStart(2, "0");
    return `${day} de ${month} às ${hours}:${minutes}`;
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