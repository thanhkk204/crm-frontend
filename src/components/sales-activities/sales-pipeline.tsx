import type { FC, ReactNode } from 'react';

type SalesPipelineProps = {
  children: ReactNode;
};

const SalesPipeline: FC<SalesPipelineProps> = ({ children }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm border">
      <h2 className="text-lg font-bold mb-4">Quy trình Bán hàng</h2>
      <div className="flex items-center gap-2">{children}</div>
      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-500 mb-1">
          <span>Tiến độ Pipeline</span>
          <span>11% hoàn thành</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-purple-400 to-blue-500 h-2 rounded-full"
            style={{ width: '11%' }}
          >
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesPipeline;
