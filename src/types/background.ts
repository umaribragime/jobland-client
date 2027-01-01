import type { BackgroundType } from "./enums/common.enum";

export interface Background {
  id: string;
  memberId: string;
  backType: BackgroundType;
  backName: string;
  backDesc: string;
  starDate: string;
  endDate: string;
  createdAt: Date;
}
