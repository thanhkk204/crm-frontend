type LoadingStateProps = {
  message?: string;
};

export const LoadingState = ({
  message = 'Đang tải dữ liệu...',
}: LoadingStateProps) => {
  return (
    <div className="mt-5 space-y-5">
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">{message}</span>
      </div>
    </div>
  );
};
