'use client';
import type { OrganizationUnit, OrganizationUnitFilters } from '@/hooks/organization-unit/use-organization-units';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';

import { Paper, PaperHeading } from '@/components/ui/paper';
import { columnTableOrganizationUnits } from '@/configs/columns/organization-unit';
import { routerPath } from '@/configs/router-path';
import { OrganizationUnitTypeEnum } from '@/generated/graphql';
import { useOrganizationUnits } from '@/hooks/organization-unit/use-organization-units';
import { GET_ORGANIZATION_UNITS } from '@/services/graphql/organization-unit/queries/find-many-organization-units';
import { useQuery } from '@apollo/client';
import { IconPlus } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';

const OrganizationUnitsPage = () => {
  const router = useRouter();
  const t = useTranslations('organization');
  const tCommon = useTranslations('common');
  const [filters, setFilters] = useState<OrganizationUnitFilters>({});

  const { data: allOrgsData } = useQuery(GET_ORGANIZATION_UNITS, {
    variables: { page: 1, limit: 1000 },
  });

  const parentFilterOptions = useMemo(() => {
    const units = allOrgsData?.organizationUnitsList?.organizationUnits || [];
    const options = units.map((unit: OrganizationUnit) => ({
      label: unit.name,
      value: unit.id,
    }));
    return [{ label: tCommon('all'), value: '' }, ...options];
  }, [allOrgsData, tCommon]);

  const cleanedFilters = useMemo(() => {
    const clean: Record<string, string | boolean> = {};
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        clean[key] = value;
      }
    });
    return clean;
  }, [filters]);

  const {
    organizationUnits,
    total,
    loading,
    page,
    limit,
    setPage,
    setLimit,
  } = useOrganizationUnits(cleanedFilters);

  const handleFilterChange = (key: keyof OrganizationUnitFilters, value: string | boolean | undefined) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const statusOptions: { label: string; value: boolean | string }[] = [
    { label: tCommon('all'), value: '' },
    { label: t('status.active'), value: true },
    { label: t('status.inactive'), value: false },
  ];

  const typeOptions = [
    { label: tCommon('all'), value: '' },
    ...Object.values(OrganizationUnitTypeEnum).map(type => ({
      label: t(`type.${type}`),
      value: type,
    })),
  ];

  return (
    <Paper>
      <PaperHeading
        title={t('management.title')}
        endContentTitle={(
          <Button
            onClick={() => router.push(routerPath.organizationCreate)}
            className="flex items-center gap-2"
          >
            <IconPlus size={16} />
            {t('management.create_new')}
          </Button>
        )}
      />

      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <InputFilter
            placeholder={t('management.search_placeholder')}
            onChangeValue={value => handleFilterChange('name', value)}
            classWapper="!w-60"
          />
          <div className="w-48">
            <SelectField
              options={typeOptions}
              placeholder={t('form.type')}
              onChangeSelected={value => handleFilterChange('type', value as string)}
            />
          </div>
          <div className="w-48">
            <SelectField
              options={statusOptions}
              placeholder={t('table.header.status')}
              onChangeSelected={value => handleFilterChange('isActive', value as boolean)}
            />
          </div>
          <div className="w-48">
            <SelectField
              options={parentFilterOptions}
              placeholder={t('form.parent_id')}
              onChangeSelected={value => handleFilterChange('parentId', value as string)}
            />
          </div>
        </div>
      </div>

      <ReactTableGridCustom
        columns={columnTableOrganizationUnits(t)}
        data={organizationUnits}
        total={total}
        page={page}
        limit={limit}
        onChange={setPage}
        setConfigPagination={(config) => {
          if (typeof config !== 'function') {
            setPage(config.page || 1);
            setLimit(config.limit || 50);
          }
        }}
        fetching={loading}
        classNameWapperTable="border border-gray-200 rounded-lg"
      />
    </Paper>
  );
};

export default OrganizationUnitsPage;
