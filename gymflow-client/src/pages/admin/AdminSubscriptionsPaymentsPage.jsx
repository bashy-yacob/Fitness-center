import React, { useState } from 'react';
import { Box } from '@chakra-ui/react';
import { PageShell } from '../../components/ui/Page';
import SegmentedTabs from '../../components/ui/SegmentedTabs';
import PackagesPanel from '../../components/admin/PackagesPanel';
import PaymentsPanel from '../../components/admin/PaymentsPanel';

const TABS = [
  { value: 'subscriptions', label: 'סוגי מנויים' },
  { value: 'payments', label: 'תשלומים' },
];

export default function AdminSubscriptionsPaymentsPage() {
  const [tab, setTab] = useState('subscriptions');

  return (
    <PageShell title="ניהול מנויים ותשלומים">
      <Box mb={5}>
        <SegmentedTabs label="בחירת תצוגה" options={TABS} value={tab} onChange={setTab} />
      </Box>
      {tab === 'subscriptions' ? <PackagesPanel /> : <PaymentsPanel />}
    </PageShell>
  );
}
