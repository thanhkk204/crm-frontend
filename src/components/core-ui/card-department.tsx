// src/components/core-ui/card-department.tsx
import BadgeStatus from '@/components/ui/badge-status';
import { DollarSign, Eye, Pencil, User, Users } from 'lucide-react';

export type DepartmentRow = {
  name: string;
  description: string;
  members: number;
  leader: string;
  budget: string;
  status: { label: string; color: string };
  createdAt: string;
};

export const CardDepartment = ({
  name,
  description,
  members,
  leader,
  budget,
  status,
  createdAt,
}: DepartmentRow) => (
  <div className="bg-white rounded-xl p-5 shadow flex flex-col gap-2 min-w-[320px] relative">
    <div className="flex items-center justify-between">
      <span className="font-bold text-lg">{name}</span>
      <BadgeStatus color={status.color as any}>{status.label}</BadgeStatus>
    </div>
    <div className="text-sm text-muted-foreground">{description}</div>
    <div className="flex flex-col gap-1 text-sm mt-2">
      <div className="flex items-center gap-2">
        <Users size={16} />
        {' '}
        {members}
        {' '}
        nhân viên
      </div>
      <div className="flex items-center gap-2">
        <User size={16} />
        {' '}
        Trưởng phòng:
        {' '}
        {leader}
      </div>
      <div className="flex items-center gap-2">
        <DollarSign size={16} />
        {' '}
        Ngân sách:
        {' '}
        {budget}
      </div>
    </div>
    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
      <span>
        Tạo:
        {' '}
        {createdAt}
      </span>
      <div className="flex gap-2">
        <Eye size={16} className="cursor-pointer" />
        <Pencil size={16} className="cursor-pointer" />
      </div>
    </div>
  </div>
);
