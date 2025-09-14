import type { IConfigTableDefault } from './default';
import type { LeadAssignmentRuleDto } from '@/generated/graphql';

export type TColumnTableAssignmentRule = {

} & IConfigTableDefault<LeadAssignmentRuleDto | undefined>;
