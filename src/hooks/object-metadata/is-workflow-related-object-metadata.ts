import { CoreObjectNameSingular } from '@/types/graphql';
import { isWorkflowSubObjectMetadata } from './is-workflow-sub-object-metadata';

export const isWorkflowRelatedObjectMetadata = (objectNameSingular: string) => {
  return (
    objectNameSingular === CoreObjectNameSingular.Workflow
    || isWorkflowSubObjectMetadata(objectNameSingular)
  );
};
