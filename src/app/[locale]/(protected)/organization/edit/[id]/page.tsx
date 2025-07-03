'use client';
import OrganizationUnitForm from '@/components/organization-unit/organization-unit-form';
import { routerPath } from '@/configs/router-path';
import { UPDATE_ORGANIZATION_UNIT } from '@/services/graphql/organization-unit/mutations/update-organization-unit';
import { GET_ONE_ORGANIZATION_UNIT } from '@/services/graphql/organization-unit/queries/find-one-organization-unit';
import { useMutation, useQuery } from '@apollo/client';
import { useParams, useRouter } from 'next/navigation';

export default function EditOrganizationUnitPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { data, loading, error } = useQuery(GET_ONE_ORGANIZATION_UNIT, {
    variables: { organizationUnitDetailsId: id },
    skip: !id,
  });
  const [updateOrganizationUnit] = useMutation(UPDATE_ORGANIZATION_UNIT);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error || !data?.organizationUnitDetails) {
    return <div>Không tìm thấy dữ liệu hoặc có lỗi!</div>;
  }

  return (
    <OrganizationUnitForm
      initialValues={data.organizationUnitDetails}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          await updateOrganizationUnit({
            variables: {
              updateOrganizationUnitRecordId: id,
              input: values,
            },
          });
          router.push(routerPath.organization);
        } catch {
          // handle error
        } finally {
          setSubmitting(false);
        }
      }}
    />
  );
}
