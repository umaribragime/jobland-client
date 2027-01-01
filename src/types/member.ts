import type { Background } from "./background";
import type { CategoryType, Country } from "./enums/common.enum";
import type { MemberFeatured, MemberStatus, MemberType } from "./enums/member.enum";

export interface Member {
  id: string;
  memberNick: string;
  memberPhone: string;
  memberType: MemberType;
  memberAge: number;
  memberViews: number;
  memberStatus: MemberStatus;
  memberEmail?: string;
  memberImage?: string;
  memberWebsite?: string;
  memberTeamSize?: string;
  memberCountry?: Country;
  memberCity?: string;
  memberDescription?: string;
  memberSalary?: number;
  memberExperience?: string;
  memberLanguage?: string;
  memberHourRate?: number;
  memberCategory?: CategoryType;
  memberFeatured: MemberFeatured;
  createdAt: Date;

  activeJobs: number;
  memberBackground?: Background[];
}
