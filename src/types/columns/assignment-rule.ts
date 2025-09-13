import type { LeadAssignmentRuleDto } from '@/generated/graphql';
import type { IConfigTableDefault } from './default';

export type TColumnTableAssignmentRule = {

} & IConfigTableDefault<LeadAssignmentRuleDto | undefined>;
