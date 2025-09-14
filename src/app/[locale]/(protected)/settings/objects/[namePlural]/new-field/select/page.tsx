'use client';

import type { FieldType } from '@/types/fields/fields-config';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { FcGrid, FcSearch } from 'react-icons/fc';
import { Badge } from '@/components/shadcn-ui/badge';
import { Card, CardContent } from '@/components/shadcn-ui/card';
import { Input } from '@/components/shadcn-ui/input';
import { routerPath } from '@/configs/router-path';
import { EXCLUDED_TYPES, FIELD_TYPES } from '@/types/fields/fields-type';

export default function SelectFieldTypePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();
  const params = useParams();
  // Ensure params.namePlural is a string
  const namePlural = Array.isArray(params.namePlural)
    ? params.namePlural[0]
    : params.namePlural || '';

  const filteredFieldTypes = FIELD_TYPES.filter(
    fieldType =>
      !EXCLUDED_TYPES.includes(fieldType.id)
      && (fieldType.name.toLowerCase().includes(searchTerm.toLowerCase())
        || fieldType.description.toLowerCase().includes(searchTerm.toLowerCase())),
  );

  const groupedFieldTypes = filteredFieldTypes.reduce(
    (acc, fieldType) => {
      const category = fieldType.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(fieldType);
      return acc;
    },
    {} as Record<string, FieldType[]>,
  );
  const handleFieldTypeSelect = (fieldType: string) => {
    if (!namePlural) {
      console.error('Object name is missing');
      return;
    }
    router.push(
      `${routerPath.settingObjects}/${namePlural}${routerPath.configureFieldObject}?fieldType=${fieldType}`,
    );
  };
  if (!namePlural) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-2">Error</h1>
          <p className="text-muted-foreground">
            Object name is missing from the URL
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-2">1. Select a field type</h1>
        {' '}
        <p className="text-muted-foreground">
          Choose the type of field you want to add to your
          {' '}
          {namePlural}
          {' '}
          object
        </p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <FcSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search field types..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="space-y-8">
        {Object.entries(groupedFieldTypes).map(([category, fieldTypes]) => (
          <div key={category}>
            <div className="flex items-center gap-2 mb-4">
              <h2 className="text-lg font-semibold">{category}</h2>
              <Badge variant="secondary">{fieldTypes.length}</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {fieldTypes.map((fieldType) => {
                const IconComponent = fieldType.icon;
                return (
                  <Card
                    key={fieldType.id}
                    className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-primary/20"
                    onClick={() => handleFieldTypeSelect(fieldType.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <IconComponent className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-sm mb-1">
                            {fieldType.name}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {fieldType.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filteredFieldTypes.length === 0 && (
        <div className="text-center py-12">
          <FcGrid className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">No field types found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search terms
          </p>
        </div>
      )}
    </div>
  );
}
