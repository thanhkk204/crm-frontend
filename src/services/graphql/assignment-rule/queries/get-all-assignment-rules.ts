import { gql } from '@apollo/client';

export const GET_ALL_ASSIGNMENT_RULES = gql`
query getAllAssignmentRules($isActive: Boolean) {
  getAssignmentRules(isActive: $isActive) {
    id
    name
    description
    assignmentType
    conditions
    targetMembers
    isActive
    priority
    maxLeadsPerDay
    maxLeadsPerWeek
    maxLeadsPerMonth
    workingHours
    scoreWeights
    fallbackRule
    excludeMembers
    requiredSkills
    aiSettings
    rotationIndex
    executionCount
    lastExecutedAt
    sendNotifications
    createFollowUpTasks
    workloadThreshold
    validFrom
    validUntil
    createdAt
    updatedAt
    deletedAt
  }
}
`;
