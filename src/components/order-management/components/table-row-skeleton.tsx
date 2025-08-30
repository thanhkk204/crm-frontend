'use client';

type TableRowSkeletonProps = {
  columns: number;
  rows?: number;
};

export const TableRowSkeleton = ({
  columns,
  rows = 3,
}: TableRowSkeletonProps) => {
  return (
    <>
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <tr key={rowIndex} className="hover:bg-gray-50">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <td key={colIndex} className="px-6 py-4 whitespace-nowrap">
              <div className="space-y-2">
                {colIndex === 0 ? (
                  // First column - usually order number
                  <div className="w-24 h-4 bg-gray-200 rounded animate-pulse"></div>
                ) : colIndex === 1 ? (
                  // Second column - usually customer info
                  <div className="space-y-1">
                    <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-24 h-3 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                ) : colIndex === 2 ? (
                  // Third column - usually amount
                  <div className="w-20 h-4 bg-gray-200 rounded animate-pulse"></div>
                ) : colIndex === 3 ? (
                  // Fourth column - usually date/time
                  <div className="w-16 h-4 bg-gray-200 rounded animate-pulse"></div>
                ) : colIndex === 4 ? (
                  // Fifth column - usually status/badge
                  <div className="w-12 h-6 bg-gray-200 rounded-full animate-pulse"></div>
                ) : (
                  // Last column - usually actions
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
                    <div className="w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                )}
              </div>
            </td>
          ))}
        </tr>
      ))}
    </>
  );
};

type TableSkeletonProps = {
  headers: string[];
  rows?: number;
  title?: string;
  titleColor?: string;
};

export const TableSkeleton = ({
  headers,
  rows = 3,
  title = 'Đang tải dữ liệu...',
  titleColor = 'bg-gray-50',
}: TableSkeletonProps) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Table Header */}
      <div className={`px-6 py-4 border-b border-gray-200 ${titleColor}`}>
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
          <div className="w-48 h-5 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {headers.map((_, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
                >
                  <div className="w-20 h-3 bg-gray-200 rounded animate-pulse"></div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <TableRowSkeleton columns={headers.length} rows={rows} />
          </tbody>
        </table>
      </div>

      {/* Loading indicator */}
      <div className="flex items-center justify-center py-4 text-gray-500">
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
        <span className="text-sm">{title}</span>
      </div>
    </div>
  );
};
