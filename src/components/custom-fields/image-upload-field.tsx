'use client';
import { useAuth } from '@/contexts/auth-provider';
import { joinImageApi } from '@/utils/functions';
import { IconTrash, IconUpload } from '@tabler/icons-react';
import Image from 'next/image';
import { Button } from '../shadcn-ui/button';

const ImageUploadField = () => {
  const { workspaceMember } = useAuth();
  return (
    <div className="flex gap-4">
      <div className="rounded-sm overflow-hidden size-[66px]">
        <Image src={joinImageApi(workspaceMember?.avatarUrl ?? '')} quality={100} priority alt="naa" width={66} height={66} />
      </div>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <IconUpload />
            Upload
          </Button>
          <Button variant="outline" size="sm">
            <IconTrash />
            Remove
          </Button>
        </div>

        <p className="text-xs text-gray-500">We support your square PNGs, JPEGs and GIFs under 10MB</p>
      </div>
    </div>
  );
};

export default ImageUploadField;
