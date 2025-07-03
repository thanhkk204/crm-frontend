import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlOperationSignatureFactory } from '@/types/graphql/object-record/record-gql-operation-signature-factory';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { generateDepthOneRecordGqlFields } from '@/utils/graphql/generate-depth-one-record-gql-fields';

export const findAllFavoritesOperationSignatureFactory: RecordGqlOperationSignatureFactory
  = ({ objectMetadataItem }: { objectMetadataItem: ObjectMetadataItem }) => ({
    objectNameSingular: CoreObjectNameSingular.Favorite,
    variables: {},
    fields: {
      ...generateDepthOneRecordGqlFields({
        objectMetadataItem,
      }),
    },
  });
