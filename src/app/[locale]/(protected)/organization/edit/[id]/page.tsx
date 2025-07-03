'use client';
import OrganizationUnitForm from '@/components/organization-unit/organization-unit-form';
import { routerPath } from '@/configs/router-path';
import { useOrganizationUnitDetailsQuery, useUpdateOrganizationUnitRecordMutation } from '@/generated/graphql';
import { OrganizationUnitTypeEnum } from '@/validations/organization-unit-form-schema';
import { useParams, useRouter } from 'next/navigation';

export default function EditOrganizationUnitPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const { data, loading, error } = useOrganizationUnitDetailsQuery({
    variables: { organizationUnitDetailsId: id },
    skip: !id,
  });
  const [updateOrganizationUnitRecordMutation] = useUpdateOrganizationUnitRecordMutation();

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error || !data?.organizationUnitDetails) {
    return <div>Không tìm thấy dữ liệu hoặc có lỗi!</div>;
  }

  return (
    <OrganizationUnitForm
      initialValues={{
        ...data.organizationUnitDetails,
        type: data.organizationUnitDetails.type && Object.values(OrganizationUnitTypeEnum).includes(data.organizationUnitDetails.type as OrganizationUnitTypeEnum)
          ? data.organizationUnitDetails.type as OrganizationUnitTypeEnum
          : undefined,
        establishedAt: data.organizationUnitDetails.establishedAt
          ? new Date(data.organizationUnitDetails.establishedAt)
          : undefined,
        parentId: data.organizationUnitDetails.parentId ?? undefined,
        isActive: data.organizationUnitDetails.isActive ?? undefined,
        code: data.organizationUnitDetails.code ?? undefined,
        description: data.organizationUnitDetails.description ?? undefined,
        email: data.organizationUnitDetails.email ?? undefined,
        website: data.organizationUnitDetails.website ?? undefined,
        phone: data.organizationUnitDetails.phone ?? undefined,
        headCount: data.organizationUnitDetails.headCount ?? undefined,
        budget: data.organizationUnitDetails.budget ?? undefined,
        position: data.organizationUnitDetails.position ?? undefined,
        phoneCountryCode: (data.organizationUnitDetails as any)?.phoneCountryCode ?? undefined,
        phoneCallingCode: (data.organizationUnitDetails as any)?.phoneCallingCode ?? undefined,
      }}
      onSubmit={async (values, { setSubmitting }) => {
        try {
          const input = {
            ...values,
            establishedAt: values.establishedAt
              ? new Date(values.establishedAt).toISOString().split('T')[0]
              : undefined,
          };
          // Remove forbidden fields
          delete (input as any).__typename;
          delete (input as any).id;
          delete (input as any).createdAt;
          delete (input as any).updatedAt;
          await updateOrganizationUnitRecordMutation({
            variables: {
              updateOrganizationUnitRecordId: id,
              input,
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
