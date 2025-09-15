import { ArrowLeftSidebar } from '@/components/icons';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { FaEye } from 'react-icons/fa6';
import { FiSave } from 'react-icons/fi';

type FieldConfigHeaderProps = {
  fieldTypeName: string;
  isLoading: boolean;
  onBack: () => void;
  onSave: () => void;
};

export const FieldConfigHeader = ({
  fieldTypeName,
  isLoading,
  onBack,
  onSave,
}: FieldConfigHeaderProps) => {
  return (
    <div className="mb-6">
      <Button variant="ghost" onClick={onBack} className="mb-4">
        <ArrowLeftSidebar className="h-4 w-4 mr-2" />
        Back to field types
      </Button>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold mb-2">2. Configure field</h1>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Field type:</span>
            <Badge variant="secondary">{fieldTypeName}</Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            <FaEye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button onClick={onSave} disabled={isLoading}>
            <FiSave className="h-4 w-4 mr-2" />
            {isLoading ? 'Saving...' : 'Save Field'}
          </Button>
        </div>
      </div>
    </div>
  );
};
