import { ParticipantUser } from "services/gatheringService";

export interface Group {
  id: string;
  name: string;
  code: string;
  is_public_group: boolean;
  members_count: number;
  isActive: boolean;
  isDeleted: boolean;
  members: GroupMember[];
  rules: GroupRule[];

}

export interface GroupByCode {
  id: number;
  name: string;
  code: string;
  members_count: number;
  is_public_group: boolean;
}

export interface GroupMember {
  id: number;
  member: ParticipantUser;
  is_group_manager: boolean;
  is_deleted: boolean;
  gathering_group: number;
}

export interface GroupRule {
  id: string;
  gatheringGroupId: string;
  description: string;
  gatheringGroup: null;
}

export interface Gathering {
  id: string;
  eventId: string;
  title: string;
  when: string;
}
