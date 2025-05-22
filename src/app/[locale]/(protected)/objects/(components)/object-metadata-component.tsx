'use client';
import { useRefreshObjectMetadataItems } from '@/hooks/object-metadata/use-refresh-object-metadata-item';

export default function ObjectMetadataComponent() {
  const { refreshObjectMetadataItems } = useRefreshObjectMetadataItems();
  console.warn('🚀 ~ ObjectMetadataComponent ~ refreshObjectMetadataItems:', refreshObjectMetadataItems());

  return (
    <div>
      items
    </div>
  );
}
