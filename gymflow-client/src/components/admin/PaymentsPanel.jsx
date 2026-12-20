import React, { useEffect, useMemo, useState } from 'react';
import { Box, SimpleGrid, Text } from '@chakra-ui/react';
import { LuWallet, LuReceipt, LuClock } from 'react-icons/lu';
import { fetchAllPayments } from '../../api/paymentService.js';
import { LoadingState, StatCard } from '../ui/Page';
import DataTable, { StatusBadge } from '../ui/DataTable';

const STATUS = {
  completed: { label: 'שולם', tone: 'success' },
  pending: { label: 'ממתין', tone: 'warning' },
  failed: { label: 'נכשל', tone: 'danger' },
  refunded: { label: 'הוחזר', tone: 'neutral' },
};

const formatMoney = (value) => `₪${Number(value || 0).toLocaleString('he-IL', { maximumFractionDigits: 2 })}`;

// רשימת התשלומים וסיכום קצר (משמש גם בעמוד "תשלומים" וגם בעמוד המשולב)
export default function PaymentsPanel() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllPayments()
      .then(setPayments)
      .catch(() => setPayments([]))
      .finally(() => setLoading(false));
  }, []);

  const summary = useMemo(() => {
    const list = Array.isArray(payments) ? payments : [];
    const paid = list.filter(p => p.status === 'completed');
    return {
      total: paid.reduce((sum, p) => sum + Number(p.amount || 0), 0),
      count: list.length,
      pending: list.filter(p => p.status === 'pending').length,
    };
  }, [payments]);

  const columns = [
    {
      key: 'trainee',
      label: 'מתאמן',
      render: (p) => (
        <Box>
          <Text color="gf.text" fontWeight="700">{p.first_name} {p.last_name}</Text>
          {p.email && <Text fontSize="sm" color="gf.subtle" dir="ltr" textAlign="right">{p.email}</Text>}
        </Box>
      ),
    },
    { key: 'amount', label: 'סכום', render: (p) => <Text as="span" fontWeight="800" color="gf.text">{formatMoney(p.amount)}</Text> },
    { key: 'payment_date', label: 'תאריך', render: (p) => new Date(p.payment_date).toLocaleDateString('he-IL') },
    {
      key: 'status',
      label: 'סטטוס',
      render: (p) => {
        const s = STATUS[p.status];
        return <StatusBadge tone={s?.tone}>{s?.label || p.status}</StatusBadge>;
      },
    },
  ];

  if (loading) return <LoadingState text="טוען..." />;

  return (
    <Box>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={4} mb={6}>
        <StatCard icon={LuWallet} label="סך הכנסות" value={formatMoney(summary.total)} note="תשלומים ששולמו" />
        <StatCard icon={LuReceipt} label="מספר תשלומים" value={summary.count} />
        <StatCard icon={LuClock} label="ממתינים" value={summary.pending} />
      </SimpleGrid>
      <DataTable columns={columns} rows={payments} caption="רשימת תשלומים" emptyText="עדיין אין תשלומים." />
    </Box>
  );
}
