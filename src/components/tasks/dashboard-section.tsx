type Stat = { label: string; value: React.ReactNode; icon?: React.ReactNode };
type ListItem = {
  left: React.ReactNode;
  center: React.ReactNode;
  right?: React.ReactNode;
};

type DashboardSectionProps = {
  stats?: Stat[];
  leftListTitle: string;
  leftList: ListItem[];
  rightListTitle: string;
  rightList: ListItem[];
};

export const DashboardSection = ({
  leftListTitle,
  leftList,
  rightListTitle,
  rightList,
}: DashboardSectionProps) => (
  <div>
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white rounded-lg p-4 flex-1">
        <div className="font-semibold mb-4">{leftListTitle}</div>
        <ul>
          {leftList.map((item, idx) => {
            const key = `${idx}`;
            return (
              <li key={key} className="flex items-center gap-3 mb-3">
                {item.left}
                <div className="flex-1">{item.center}</div>
                {item.right}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="bg-white rounded-lg p-4 flex-1">
        <div className="font-semibold mb-4">{rightListTitle}</div>
        <ul>
          {rightList.map((item, idx) => {
            const key = `${idx}`;
            return (
              <li key={key} className="flex justify-between items-center mb-3">
                {item.left}
                <div className="flex-1">{item.center}</div>
                {item.right}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </div>
);
