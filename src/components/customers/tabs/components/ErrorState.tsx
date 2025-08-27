type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

export const ErrorState = ({
  title = 'Có lỗi xảy ra khi tải dữ liệu',
  message = 'Vui lòng thử lại sau',
  onRetry,
}: ErrorStateProps) => {
  return (
    <div className="mt-5 space-y-5">
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="text-red-600 mb-2">
            ❌
            {title}
          </div>
          <div className="text-gray-600 text-sm">{message}</div>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Thử lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
