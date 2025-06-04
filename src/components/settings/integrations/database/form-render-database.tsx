import type { FC } from 'react';
import { IntegrationDatabase } from '@/types/settings/Integration/integration-databases';
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

type FormRenderDatabaseProps = {
  type?: string;
};

const FormRenderDatabase: FC<FormRenderDatabaseProps> = ({ type }) => {
  const Component = useMemo((): any => {
    if (type === IntegrationDatabase.PostgreSQL) {
      return dynamic(() => import('./form-postgresql'));
    } else if (type === IntegrationDatabase.Stripe) {
      return dynamic(() => import('./form-stripe'));
    }
    return null;
  }, [type]);

  return (
    <>
      {Component && <Component />}
    </>
  );
};

export default FormRenderDatabase;
