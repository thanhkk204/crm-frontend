import type { IOptionSelect } from '@/types/fields';
import { LeadAssignmentRuleAssignmentTypeEnum } from '@/generated/graphql';

export const objectLeadAssignmentType: Record<LeadAssignmentRuleAssignmentTypeEnum, string> = {
  [LeadAssignmentRuleAssignmentTypeEnum.AI_OPTIMIZED]: 'Tối ưu bằng AI',
  [LeadAssignmentRuleAssignmentTypeEnum.LOAD_BALANCED]: 'Cân bằng tải',
  [LeadAssignmentRuleAssignmentTypeEnum.MANUAL_OVERRIDE]: 'Gán thủ công',
  // [LeadAssignmentRuleAssignmentTypeEnum.PERFORMANCE_BASED]: 'Dựa trên hiệu suất',
  [LeadAssignmentRuleAssignmentTypeEnum.PRODUCT_BASED]: 'Dựa trên sản phẩm',
  [LeadAssignmentRuleAssignmentTypeEnum.REGION_BASED]: 'Dựa trên khu vực',
  [LeadAssignmentRuleAssignmentTypeEnum.ROUND_ROBIN]: 'Vòng tròn luân phiên',
  [LeadAssignmentRuleAssignmentTypeEnum.SCORE_BASED]: 'Dựa trên điểm số',
  [LeadAssignmentRuleAssignmentTypeEnum.SKILL_BASED]: 'Dựa trên kỹ năng',
  [LeadAssignmentRuleAssignmentTypeEnum.SOURCE_BASED]: 'Dựa trên nguồn',
  [LeadAssignmentRuleAssignmentTypeEnum.TIME_BASED]: 'Dựa trên thời gian',
};

export const optionsLeadAssignmentType: IOptionSelect[] = Object.values(LeadAssignmentRuleAssignmentTypeEnum).flatMap((item) => {
  const label = objectLeadAssignmentType[item];
  return {
    label,
    value: item,
  };
});
