import InputGroup from '@/components/custom-fields/text-field/input-group';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { columnTableBlockListAccounts } from '@/configs/columns/accounts';
import { useBlockListAccounts } from '@/services/client/accounts/use-block-list-accounts';
import { useCreateBlockListAccounts } from '@/services/client/accounts/use-create-blocklist-acounts';
import { useDeleteBlocklistAccounts } from '@/services/client/accounts/use-delete-blocklist-accounts';
import { useFormik } from 'formik';
import { useCallback, useMemo } from 'react';

const SettingsAccountsBlockListSection = () => {
  const {
    data: dataBlockList,
    totalCount = 0,
    refetch,
  } = useBlockListAccounts();
  const { handleCreateBlockList, loading } = useCreateBlockListAccounts();
  const { handleOneRecord, loading: loadingBlocklist }
    = useDeleteBlocklistAccounts();

  const handleDeleteBlockList = useCallback(
    (id: string) => {
      handleOneRecord(id, () => refetch());
    },
    [handleOneRecord, refetch],
  );

  const newColumnBlockList = useMemo(() => {
    return columnTableBlockListAccounts({
      handleDeleteBlockList,
      loadingBlocklist,
    });
  }, [handleDeleteBlockList, loadingBlocklist]);

  const formik = useFormik({
    initialValues: {
      handle: '',
    },
    onSubmit: (values, { resetForm }) => {
      handleCreateBlockList(
        {
          ...values,
        },
        () => {
          resetForm();
          refetch();
        },
      );
    },
  });

  return (
    <HeadingForm
      title="Blocklist"
      description="Exclude the following people and domains from my email sync. Internal conversations will not be imported"
      classNameContent="space-y-5"
    >
      <form onSubmit={formik.handleSubmit}>
        <InputGroup
          formik={formik}
          name="handle"
          placeholder="eddy@gmail.com, @apple.com"
        >
          <Button variant="outline" type="submit" disabled={loading}>
            Add to blocklist
          </Button>
        </InputGroup>
      </form>

      {totalCount > 0 && (
        <ReactTableGridCustom
          hiddenSTT
          hiddenPagination
          data={dataBlockList?.blocklists?.edges ?? []}
          columns={newColumnBlockList}
          total={totalCount}
        />
      )}
    </HeadingForm>
  );
};

export default SettingsAccountsBlockListSection;
