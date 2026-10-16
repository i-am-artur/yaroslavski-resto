'use client';
import ClientPage from './_components/ClientPage';
import { Suspense } from 'react';

export default function Redirect() {
  return (
    <Suspense>
      <ClientPage />
    </Suspense>
  );
}
