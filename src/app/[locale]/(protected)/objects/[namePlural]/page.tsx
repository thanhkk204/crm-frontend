import type { IPayloadParamsProps } from '@/types/default';
import ObjectMetadataComponent from '../(components)/object-metadata-component';

const ObjPage = async ({
  params,
}: IPayloadParamsProps<object, { namePlural: string }, false>) => {
  const { namePlural } = await params;
  return <ObjectMetadataComponent namePlural={namePlural} />;
};

export default ObjPage;
