/**
 * Frontend relation types (used in config)
 */
export enum FrontendRelationType {
  HAS_MANY = 'has_many',
  BELONGS_TO_ONE = 'belongs_to_one',
  ONE_TO_ONE = 'one_to_one',
}

/**
 * Backend relation types (used in GraphQL API)
 */
export enum BackendRelationMetadataType {
  MANY_TO_MANY = 'MANY_TO_MANY',
  MANY_TO_ONE = 'MANY_TO_ONE',
  ONE_TO_MANY = 'ONE_TO_MANY',
  ONE_TO_ONE = 'ONE_TO_ONE',
}

/**
 * Maps frontend relation types to backend relation types
 */
export const mapFrontendToBackendRelationType = (
  frontendType: string | undefined,
): BackendRelationMetadataType => {
  switch (frontendType) {
    case FrontendRelationType.HAS_MANY:
      return BackendRelationMetadataType.ONE_TO_MANY;
    case FrontendRelationType.BELONGS_TO_ONE:
      return BackendRelationMetadataType.MANY_TO_ONE;
    case FrontendRelationType.ONE_TO_ONE:
      return BackendRelationMetadataType.ONE_TO_ONE;
    default:
      // Default to ONE_TO_MANY if unknown
      console.warn(
        `Unknown relation type: ${frontendType}, defaulting to ONE_TO_MANY`,
      );
      return BackendRelationMetadataType.ONE_TO_MANY;
  }
};
