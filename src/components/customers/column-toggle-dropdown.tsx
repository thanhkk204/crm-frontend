/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
'use client';
import { Button } from '@/components/shadcn-ui/button';
import { Checkbox } from '@/components/shadcn-ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import { Settings2 } from 'lucide-react';
import { useState } from 'react';

export type ColumnToggleProps = {
  columns: Array<{
    id: string;
    label: string;
    visible: boolean;
  }>;
  onToggleColumn: (columnId: string, visible: boolean) => void;
};

export const ColumnToggleDropdown = ({ columns, onToggleColumn }: ColumnToggleProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 border-dashed">
          <Settings2 className="h-4 w-4 mr-2" />
          Cột hiển thị
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-sm font-medium">
          Tùy chỉnh cột hiển thị
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="px-2 py-1 max-h-64 overflow-y-auto">
          {columns.map(column => (
            <div
              key={column.id}
              className="flex items-center space-x-2 py-2 px-1 hover:bg-gray-50 rounded cursor-pointer"
              onClick={() => {
                onToggleColumn(column.id, !column.visible);
              }}
            >
              <Checkbox
                id={column.id}
                checked={column.visible}
                className="h-4 w-4 pointer-events-none"
              />
              <label
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer flex-1 pointer-events-none"
              >
                {column.label}
              </label>
            </div>
          ))}
        </div>
        <DropdownMenuSeparator />
        <div className="px-2 py-2">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-xs"
            onClick={() => {
              // Hiện tất cả cột
              columns.forEach((column) => {
                if (!column.visible) {
                  onToggleColumn(column.id, true);
                }
              });
            }}
          >
            Hiện tất cả
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
