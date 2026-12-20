import React, { useEffect, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';
import { Box, SimpleGrid, Text } from '@chakra-ui/react';
import { useAuth } from '../hooks/useAuth';
import apiService from '../api/apiService';
import { PageShell, LoadingState, EmptyState, ErrorState, Panel, PanelTitle } from '../components/ui/Page';
import DataTable from '../components/ui/DataTable';

const gridColor = '#2f3739';

const TrainerStats = () => {
  const [attendanceSummary, setAttendanceSummary] = useState(null);
  const [statsPerTrainee, setStatsPerTrainee] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const trainerId = user?.id;

  useEffect(() => {
    if (!trainerId) return;
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [attendanceRes, traineeRes] = await Promise.all([
          apiService.get(`/trainer/${trainerId}/stats/attendance-summary`),
          apiService.get(`/trainer/${trainerId}/stats/by-trainee`),
        ]);
        setAttendanceSummary(attendanceRes);
        setStatsPerTrainee(traineeRes);
      } catch {
        setError('שגיאה בטעינת הסטטיסטיקות');
      }
      setLoading(false);
    };
    fetchStats();
  }, [trainerId]);

  if (loading) {
    return <PageShell><LoadingState /></PageShell>;
  }

  if (error) {
    return <PageShell title="סטטיסטיקות מאמן"><ErrorState>{error}</ErrorState></PageShell>;
  }

  if (!attendanceSummary || !statsPerTrainee) {
    return <PageShell title="סטטיסטיקות מאמן"><Panel><EmptyState>לא נמצאו נתונים</EmptyState></Panel></PageShell>;
  }

  const barData = {
    labels: attendanceSummary?.classes,
    datasets: [
      {
        label: 'מספר משתתפים',
        data: attendanceSummary?.counts,
        backgroundColor: '#22db47',
        borderRadius: 10,
        maxBarThickness: 56,
      },
    ],
  };

  const pieData = {
    labels: ['נוכחות', 'היעדרות'],
    datasets: [
      {
        data: attendanceSummary?.attendancePie,
        backgroundColor: ['#22db47', '#3b4547'],
        borderColor: '#22282a',
        borderWidth: 4,
      },
    ],
  };

  const barOptions = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#c4cbc8' } },
      y: { grid: { color: gridColor }, border: { display: false }, ticks: { color: '#8a9591', precision: 0 } },
    },
  };

  const pieOptions = {
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: { legend: { position: 'bottom', labels: { color: '#c4cbc8', usePointStyle: true, padding: 20 } } },
  };

  const trainees = statsPerTrainee?.trainees || [];
  const hasAttendance = (attendanceSummary?.attendancePie || []).some((n) => Number(n) > 0);
  const columns = [
    { key: 'name', label: 'שם מתאמן', render: (t) => <Text as="span" color="gf.text" fontWeight="700">{t.name}</Text> },
    { key: 'total', label: 'מספר חוגים' },
    { key: 'present', label: 'נוכח', render: (t) => <Text as="span" color="brand.400" fontWeight="700">{t.present}</Text> },
    { key: 'absent', label: 'היעדר' },
  ];

  return (
    <PageShell title="סטטיסטיקות מאמן">
      <SimpleGrid columns={{ base: 1, lg: 2 }} gap={5} mb={10}>
        <Panel>
          <PanelTitle>משתתפים לפי חוג</PanelTitle>
          <Box h="300px">
            <Bar data={barData} options={barOptions} role="img" aria-label="גרף עמודות של מספר המשתתפים בכל חוג" />
          </Box>
        </Panel>
        <Panel>
          <PanelTitle>נוכחות/היעדרות</PanelTitle>
          {hasAttendance ? (
            <Box h="300px">
              <Doughnut data={pieData} options={pieOptions} role="img" aria-label="גרף טבעת של נוכחות מול היעדרות" />
            </Box>
          ) : (
            <Box h="300px" display="flex" alignItems="center" justifyContent="center">
              <EmptyState>עדיין לא סומנה נוכחות בחוגים.</EmptyState>
            </Box>
          )}
        </Panel>
      </SimpleGrid>

      <Text as="h2" fontSize="xl" fontWeight="800" color="gf.text" mb={4}>טבלת נוכחות לפי מתאמן</Text>
      <DataTable columns={columns} rows={trainees} rowKey="name" caption="נוכחות לפי מתאמן" emptyText="אין נתוני נוכחות עדיין." />
    </PageShell>
  );
};

export default TrainerStats;
