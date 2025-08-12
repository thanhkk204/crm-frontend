'use client';

import { Button } from '@/components/shadcn-ui/button';
import { useState } from 'react';
import AutoAssignLeadsModal from './auto-assign-leads-modal';

const DemoAutoAssign = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Demo Phân Leads Tự Động</h1>
      <Button
        onClick={() => setIsModalOpen(true)}
        className="bg-purple-600 hover:bg-purple-700"
      >
        Mở Modal Phân Leads
      </Button>

      <AutoAssignLeadsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default DemoAutoAssign;
