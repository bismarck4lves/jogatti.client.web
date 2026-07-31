import api from "./api";

export interface GatheringLocation {
  name: string;
  address?: string;
  map_url?: string;
}

export interface CreateGatheringPayload {
  scheduled_at: string;
  duration_minutes: number;
  location: GatheringLocation;
  court?: string;
  max_players?: number;
  min_players?: number;
  has_waitlist: boolean;
  pay_after_confirmation: boolean;
  pix_key: string;
  pix_key_type: string;
  price_per_hour: string;
  cancel_until?: string;
  pay_until?: string;
  gathering_group: number;
  is_deleted: boolean;
}

export interface GatheringGroupSummary {
  id: number;
  name: string;
}

export interface ParticipantUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface ParticipantUserProfile {
  id: number;
  signup_provider: string;
  picture_url: string | null;
}

export interface CoreGathering extends Omit<CreateGatheringPayload, "gathering_group"> {
  id: number;
  gathering_group: GatheringGroupSummary;
  me: ParticipantUser | null;
}

export interface GatheringParticipant {
  id: number;
  participant: ParticipantUser;
  userprofile: ParticipantUserProfile | null;
  is_primary: boolean;
  is_confirmed: boolean;
  joined_at: string;
  spot_number: number;
  is_deleted: boolean;
  gathering: number;
}

const gatheringService = {
  list: (groupId: string): Promise<CoreGathering[]> =>
    api.get<CoreGathering[]>(`clients/gathering-groups/${groupId}/gatherings/`).then((res) => res.data),
  next: (groupId: string): Promise<CoreGathering | null> =>
    api
      .get<CoreGathering>(`clients/gathering-groups/${groupId}/gatherings/next/`)
      .then((res) => res.data)
      .catch((err) => {
        if (err.response?.status === 404) return null;
        throw err;
      }),
  last: (groupId: string): Promise<CoreGathering | null> =>
    api
      .get<CoreGathering>(`clients/gathering-groups/${groupId}/gatherings/last/`)
      .then((res) => res.data)
      .catch((err) => {
        if (err.response?.status === 404) return null;
        throw err;
      }),
  retrieve: (groupId: string, gatheringId: string): Promise<CoreGathering> =>
    api
      .get<CoreGathering>(`clients/gathering-groups/${groupId}/gatherings/${gatheringId}/`)
      .then((res) => res.data),
  participants: (groupId: string, gatheringId: string): Promise<GatheringParticipant[]> =>
    api
      .get<GatheringParticipant[]>(`clients/gathering-groups/${groupId}/gatherings/${gatheringId}/participants/`)
      .then((res) => res.data),
  join: (groupId: string, gatheringId: string): Promise<GatheringParticipant> =>
    api
      .post<GatheringParticipant>(`clients/gathering-groups/${groupId}/gatherings/${gatheringId}/participants/`)
      .then((res) => res.data),
  leave: (groupId: string, gatheringId: string): Promise<void> =>
    api.delete(`clients/gathering-groups/${groupId}/gatherings/${gatheringId}/participants/leave/`),
  create: (groupId: string, payload: CreateGatheringPayload): Promise<CoreGathering> =>
    api.post<CoreGathering>(`clients/gathering-groups/${groupId}/gatherings/`, payload).then((res) => res.data),
  update: (
    groupId: string,
    gatheringId: string,
    payload: Omit<CreateGatheringPayload, "gathering_group">
  ): Promise<CoreGathering> =>
    api
      .patch<CoreGathering>(`clients/gathering-groups/${groupId}/gatherings/${gatheringId}/`, payload)
      .then((res) => res.data),
  delete: (groupId: string, gatheringId: string): Promise<void> =>
    api.delete(`clients/gathering-groups/${groupId}/gatherings/${gatheringId}/`),
};

export default gatheringService;
