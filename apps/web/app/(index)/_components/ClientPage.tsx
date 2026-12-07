'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import tables from '../../../public/assets/tables.json';
import { useAppContextDispatch } from '../../../src/app/context/AppContext';
import { lsGetLanguage } from '../../../src/localStorage/language';
import { defaultLanguage } from '../../../src/languages/data';

export default function ClientPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const appCtxDispatch = useAppContextDispatch();

  useEffect(() => {
    const tableId = parseInt(searchParams.get('tableId') ?? '');
    const table = tables.find((t: any) => t.id === tableId);

    // A known table wins over the delivery flag: a QR at a table is the stronger signal.
    if (table) {
      appCtxDispatch?.setMode('eat-in');
      appCtxDispatch?.startTableSession({ id: table.id, name: table.name });
    } else if (searchParams.get('isDelivery') === '1') {
      appCtxDispatch?.setMode('delivery');
      appCtxDispatch?.endTableSession();
    } else {
      appCtxDispatch?.setMode('eat-in');
      appCtxDispatch?.endTableSession();
    }

    router.replace(`/${lsGetLanguage() ?? defaultLanguage}/categories`);
  }, []);

  return <p></p>;
}
