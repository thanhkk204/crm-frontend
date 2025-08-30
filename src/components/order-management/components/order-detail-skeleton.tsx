'use client';

// Shimmer effect component - using simple animate-pulse for better compatibility
const Shimmer = ({ className }: { className: string }) => (
  <div className={`${className} bg-gray-200 animate-pulse`}></div>
);

export const OrderDetailSkeleton = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-xl animate-in fade-in duration-200">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Shimmer className="w-8 h-8 rounded-full" />
            <div className="space-y-2">
              <Shimmer className="w-48 h-6 rounded" />
              <Shimmer className="w-32 h-4 rounded" />
            </div>
          </div>
          <Shimmer className="w-6 h-6 rounded" />
        </div>

        {/* Content Skeleton */}
        <div className="p-6 space-y-6 max-h-[calc(90vh-140px)] overflow-y-auto">
          {/* Order Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="w-24 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-full h-6 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-1/2 h-4 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="space-y-4">
              <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-full h-6 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-2/3 h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>

          {/* Customer Info Section */}
          <div className="space-y-4">
            <div className="w-40 h-5 bg-gray-200 rounded animate-pulse"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="w-16 h-3 bg-gray-200 rounded animate-pulse"></div>
                <div className="w-full h-4 bg-gray-200 rounded animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <div className="w-20 h-3 bg-gray-200 rounded animate-pulse"></div>
                <div className="w-full h-4 bg-gray-200 rounded animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-3 bg-gray-200 rounded animate-pulse"></div>
                <div className="w-full h-4 bg-gray-200 rounded animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Product Info Section */}
          <div className="space-y-4">
            <div className="w-32 h-5 bg-gray-200 rounded animate-pulse"></div>
            <div className="space-y-3">
              {[1, 2].map(i => (
                <div
                  key={i}
                  className="flex justify-between items-center p-3 border border-gray-200 rounded"
                >
                  <div className="space-y-2 flex-1">
                    <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-1/2 h-3 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                  <div className="w-20 h-4 bg-gray-200 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs Skeleton */}
          <div className="space-y-4">
            <div className="flex space-x-4 border-b border-gray-200">
              {['Tổng quan', 'Sản phẩm', 'Lịch sử', 'Tin nhắn', 'Ghi chú'].map(
                (tab, i) => (
                  <div key={tab} className="relative">
                    <div className="w-20 h-8 bg-gray-200 rounded-t animate-pulse"></div>
                    {i === 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-300 animate-pulse"></div>
                    )}
                  </div>
                ),
              )}
            </div>

            {/* Tab Content Skeleton */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex justify-between">
                      <div className="w-24 h-4 bg-gray-200 rounded animate-pulse"></div>
                      <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex justify-between">
                      <div className="w-28 h-4 bg-gray-200 rounded animate-pulse"></div>
                      <div className="w-24 h-4 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Notes/Comments Skeleton */}
              <div className="space-y-3">
                <div className="w-20 h-4 bg-gray-200 rounded animate-pulse"></div>
                <div className="space-y-2">
                  <div className="w-full h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
                  <div className="w-1/2 h-4 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Skeleton */}
        <div className="flex justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
          <div className="w-20 h-9 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-24 h-9 bg-gray-200 rounded animate-pulse"></div>
        </div>

        {/* Loading indicator */}
        <div className="absolute top-4 right-16 flex items-center space-x-2 text-gray-500">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          <span className="text-sm">Đang tải...</span>
        </div>
      </div>
    </div>
  );
};
