import { ParticipantUser } from "services/gatheringService";

export function getInitials(firstName: string, lastName: string) {
    const first = firstName?.trim().charAt(0);
    const last = lastName?.trim().charAt(0);
    return `${first}${last}`.toUpperCase() || "?";
}

export function getUserDisplayName(user: ParticipantUser) {
    if (!user) return ""
    return `${user?.first_name} ${user?.last_name}`.trim() || user?.username;
}
