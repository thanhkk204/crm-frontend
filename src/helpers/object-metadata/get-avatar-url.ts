import type { Company } from '@/generated/graphql';
import type { FieldMetadataItem, ObjectRecord } from '@/types/graphql';
import { isNonEmptyString } from '@sniptt/guards';
import { CoreObjectNameSingular } from '@/types/graphql';
import { getImageAbsoluteURI } from '@/utils/clients/get-image-absolute-url';
import { getLogoUrlFromDomainName } from '@/utils/clients/get-logo-url-from-domain-name';
import { isDefined } from '@/utils/isDefined';
import { getCompanyDomainName } from './get-company-domain-name';
import { getImageIdentifierFieldValue } from './get-image-identifier-field-value';

export const getAvatarUrl = (
  objectNameSingular: string,
  record: ObjectRecord,
  imageIdentifierFieldMetadataItem: FieldMetadataItem | undefined,
) => {
  if (objectNameSingular === CoreObjectNameSingular.WorkspaceMember) {
    return record.avatarUrl ?? undefined;
  }

  if (objectNameSingular === CoreObjectNameSingular.Company) {
    return getLogoUrlFromDomainName(
      getCompanyDomainName(record as Company) ?? '',
    );
  }
  if (objectNameSingular === CoreObjectNameSingular.Person) {
    return isDefined(record.avatarUrl) && isNonEmptyString(record.avatarUrl)
      ? getImageAbsoluteURI({
          imageUrl: record.avatarUrl,
          baseUrl: '',
        })
      : '';
  }

  const imageIdentifierFieldValue = getImageIdentifierFieldValue(
    record,
    imageIdentifierFieldMetadataItem,
  );

  if (isDefined(imageIdentifierFieldValue)) {
    return imageIdentifierFieldValue;
  }

  return '';
};
