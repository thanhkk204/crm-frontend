// Helper function to get tier color
export const getTierColor = (tier?: string): string => {
  switch (tier?.toLowerCase()) {
    case 'kim cương':
    case 'diamond':
      return 'bg-cyan-100 text-cyan-800';
    case 'vàng':
    case 'gold':
      return 'bg-yellow-100 text-yellow-800';
    case 'bạc':
    case 'silver':
      return 'bg-gray-100 text-gray-800';
    case 'đồng':
    case 'bronze':
      return 'bg-orange-100 text-orange-800';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

// Helper function to get behavior color
// export const getBehaviorColor = (behaviorType?: CustomerBehaviorType): string => {
//   switch (behaviorType) {
//     case CustomerBehaviorType.NEW_CUSTOMER:
//       return 'bg-blue-100 text-blue-800';
//     case CustomerBehaviorType.RETAINED_CUSTOMER:
//       return 'bg-green-100 text-green-800';
//     case CustomerBehaviorType.GROWING_CUSTOMER:
//       return 'bg-purple-100 text-purple-800';
//     case CustomerBehaviorType.RETURNING_CUSTOMER:
//       return 'bg-indigo-100 text-indigo-800';
//     case CustomerBehaviorType.CHURNED_CUSTOMER:
//       return 'bg-red-100 text-red-800';
//     default:
//       return 'bg-gray-100 text-gray-600';
//   }
// };

// Helper function to get status color
export const getStatusColor = (isActive?: boolean): string => {
  return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
};

// Format currency helper
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Generate initials from name
export const generateInitials = (fullName?: string): string => {
  return (
    fullName
      ?.split(' ')
      .map((n: string) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'N/A'
  );
};

// Format date
export const formatDateVN = (date?: string | Date): string => {
  if (!date) {
    return 'N/A';
  }
  return new Date(date).toLocaleDateString('vi-VN');
};
