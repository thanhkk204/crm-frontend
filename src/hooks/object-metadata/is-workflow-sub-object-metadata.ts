import { CoreObjectNameSingular } from '@/types/graphql';

export const isWorkflowSubObjectMetadata = (
  objectMetadataNameSingular?: string,
) =>
  objectMetadataNameSingular === CoreObjectNameSingular.WorkflowVersion
  || objectMetadataNameSingular === CoreObjectNameSingular.WorkflowRun;
