'use client';
// import { useGetLoginDilogUrlLazyQuery } from '@/generated/graphql';
// import { useCallback } from 'react';
import { Button } from '../shadcn-ui/button';

const ButtonActionConnectFacebook = () => {
  // const [getLoginDilogUrl, { loading }] = useGetLoginDilogUrlLazyQuery();

  // const handleConnect = useCallback(async () => {
  //   if (loading) {
  //     return;
  //   }
  //   const { data } = await getLoginDilogUrl();
  //   const url = data?.getLoginDilogUrl?.url;
  //   url && (window.open(url, '_blank'));
  // }, [getLoginDilogUrl, loading]);

  return (
    <Button
    // onClick={() => handleConnect()}
    // disabled={loading}
    >
      Kết nối tài khoản
    </Button>
  );
};

export default ButtonActionConnectFacebook;
