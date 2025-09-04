import type { FC, ReactNode } from 'react';

type SuggestionItemProps = {
  icon: ReactNode;
  iconBgColor?: string;
  children: ReactNode;
};

const SuggestionItem: FC<SuggestionItemProps> = ({
  icon,
  iconBgColor = 'bg-gray-100',
  children,
}) => {
  return (
    <li className="flex items-center mb-2">
      <div
        className={`w-6 h-6 flex items-center justify-center rounded-full mr-2 ${iconBgColor}`}
      >
        {icon}
      </div>
      <span className="truncate">{children}</span>
    </li>
  );
};

export default SuggestionItem;
