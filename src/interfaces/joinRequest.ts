import { ParticipantUser } from "services/gatheringService";

export type JoinRequestStatus = "pending" | "approved" | "rejected";

export interface JoinRequest {
  id: number;
  gathering_group: number;
  candidate: ParticipantUser;
  requested_at: string;
  is_public_group: boolean;
  status: JoinRequestStatus;
  decided_at: string | null;
  approved_by: ParticipantUser | null;
  rejected_by: ParticipantUser | null;
  rejection_reason: string | null;
}
