import React, { useState } from 'react';
import { PageShell } from '../../components/ui/Page';
import PackagesPanel from '../../components/admin/PackagesPanel';

export default function AdminPackagesPage() {
  const [count, setCount] = useState(0);
  return (
    <PageShell title="ניהול סוגי מנויים" subtitle={`${count} סוגי מנויים`}>
      <PackagesPanel onCountChange={setCount} />
    </PageShell>
  );
}
