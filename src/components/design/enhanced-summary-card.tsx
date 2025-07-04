import { FiArrowUpRight } from 'react-icons/fi';
import IconWapper from './icon-wapper';

const EnhancedSummaryCards = () => {
  return (
    <div className="bg-gradient-to-br from-white to-blue-50/50 p-5 rounded-xl shadow-md border border-blue-100/50 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-md"></div>
          <span className="text-xs text-gray-600 font-bold tracking-wide uppercase">Doanh thu hiện tại</span>
        </div>
        <IconWapper
          icon="IconTrendingUp"
          rounded="full"
          className="p-1.5"
          iconProps={{
            className: 'w-3 h-3',
          }}
        />
      </div>
      <div className="flex items-baseline space-x-2">
        <span className="text-[#151D48] text-[24px] font-semibold">{(1000000000).toLocaleString('vi-VN')}</span>
      </div>
      <div className="flex items-center space-x-1 mt-1">
        <FiArrowUpRight className="w-3 h-3 text-green-600" />
        <span className="text-sm font-semibold text-green-600">
          +
          {0}
          %
        </span>
        <span className="text-xs text-gray-500">so với kỳ trước</span>
      </div>
    </div>
  );
};

export default EnhancedSummaryCards;
