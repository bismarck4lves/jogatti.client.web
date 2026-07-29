import { JoinRequest } from "interfaces/joinRequest";
import api from "./api";

const joinRequestService = {
  me: (groupId: number): Promise<JoinRequest | null> =>
    api
      .get<JoinRequest | null>(`clients/gathering-groups/${groupId}/join-requests/me/`)
      .then((res) => res.data || null),
  create: (groupId: number): Promise<JoinRequest> =>
    api.post<JoinRequest>(`clients/gathering-groups/${groupId}/join-requests/`, {}).then((res) => res.data),
  list: (groupId: string | number): Promise<JoinRequest[]> =>
    api.get<JoinRequest[]>(`clients/gathering-groups/${groupId}/join-requests/`).then((res) => res.data),
  decide: (
    groupId: string | number,
    requestId: number,
    payload: { approved: boolean; rejection_reason?: string }
  ): Promise<JoinRequest> =>
    api
      .post<JoinRequest>(`clients/gathering-groups/${groupId}/join-requests/${requestId}/decision/`, payload)
      .then((res) => res.data),
};

export default joinRequestService;
