import HeadingForm from '@/components/ui/heading-form';

const AccountsNewPage = () => {
  return (
    <>
      <HeadingForm
        title="New account"
        description="Connect a new account to your workspace"
      >
        <div className="border rounded-md overflow-hidden">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 p-2 pl-3 min-h-6">
              <span className="text-sm font-medium text-666666">
                Choose your provider
              </span>
            </div>
          </div>

          <div className="p-4 border-t bg-luminous-white"></div>
        </div>
      </HeadingForm>
    </>
  );
};

export default AccountsNewPage;
