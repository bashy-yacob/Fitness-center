import React from 'react';
import { PageShell } from '../../components/ui/Page';
import PaymentsPanel from '../../components/admin/PaymentsPanel';

export default function AdminPaymentsPage() {
  return (
    <PageShell title="ניהול תשלומים" subtitle="כל התשלומים במערכת">
      <PaymentsPanel />
    </PageShell>
  );
}
