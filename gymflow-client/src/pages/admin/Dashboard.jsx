import React, { useEffect, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend } from 'chart.js';
import { useNavigate } from 'react-router-dom';
import apiService from '../../api/apiService';
import { Box, SimpleGrid, Flex, Spinner, Text } from '@chakra-ui/react';
import { LuUsers, LuWallet, LuCalendarDays, LuLayers, LuCreditCard, LuArrowLeft } from 'react-icons/lu';
import PageHeader from '../../components/ui/PageHeader';
import { formatToday } from '../../utils/formatDate';

ChartJS.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

// הגדרות משותפות לגרפים בצבעי המערכת
ChartJS.defaults.font.family = "'Heebo', Arial, sans-serif";
ChartJS.defaults.color = '#a9b2ae';

const chartColors = ['#22db47', '#5ad472', '#3b4547'];

const cardStyle = {
  bg: 'dark.card',
  border: '1px solid #343b3d',
  borderRadius: '20px',
};

function StatCard({ icon, label, value }) {
  const iconEl = React.createElement(icon, { 'aria-hidden': true });
  return (
    <Flex {...cardStyle} p={6} align="center" gap={4}>
      <Flex w="52px" h="52px" flexShrink={0} borderRadius="14px" bg="#1d3324" color="brand.400" align="center" justify="center" fontSize="24px">
        {iconEl}
      </Flex>
      <Box>
        <Text fontSize="sm" color="#98a29e">{label}</Text>
        <Text fontSize="30px" fontWeight="800" lineHeight="1.2" color="#f3f5f4">{value}</Text>
      </Box>
    </Flex>
  );
}

function ChartCard({ title, children }) {
  return (
    <Box {...cardStyle} p={6}>
      <Text as="h2" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize="lg" fontWeight="700" color="#f3f5f4" m={0} mb={5}>
        {title}
      </Text>
      <Box h="280px" position="relative">{children}</Box>
    </Box>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    apiService.get('/admin/reports/summary')
      .then(data => {
        setStats(data);
      })
      .catch(() => {
        setError('שגיאה בטעינת נתוני דשבורד');
      });
  }, []);

  if (error) {
    return (
      <Flex justify="center" mt={10}>
        <Text color="red.300">{error}</Text>
      </Flex>
    );
  }

  if (!stats) {
    return (
      <Flex justify="center" align="center" minH="50vh" gap={4}>
        <Spinner size="xl" color="brand.500" />
        <Text color="#c4cbc8">טוען נתונים...</Text>
      </Flex>
    );
  }

  const revenue = Number(stats.monthlyRevenue) || 0;

  const barData = {
    labels: ['משתמשים', 'הכנסות (₪)', 'חוגים פעילים'],
    datasets: [
      {
        label: 'סטטיסטיקות כלליות',
        data: [stats.userCount, revenue, stats.activeClassesCount],
        backgroundColor: chartColors,
        borderRadius: 10,
        maxBarThickness: 64,
      },
    ],
  };

  const pieData = {
    labels: ['משתמשים', 'חוגים פעילים'],
    datasets: [
      {
        data: [stats.userCount, stats.activeClassesCount],
        backgroundColor: ['#22db47', '#3b4547'],
        borderColor: '#22282a',
        borderWidth: 4,
      },
    ],
  };

  const gridColor = '#2f3739';
  const barOptions = {
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#c4cbc8' } },
      y: { grid: { color: gridColor }, border: { display: false }, ticks: { color: '#8a9591' } },
    },
  };
  const pieOptions = {
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: { legend: { position: 'bottom', labels: { color: '#c4cbc8', usePointStyle: true, padding: 20 } } },
  };

  const quickLinks = [
    { to: '/admin/users', label: 'ניהול משתמשים', icon: LuUsers },
    { to: '/admin/classes', label: 'ניהול חוגים', icon: LuCalendarDays },
    { to: '/admin/packages', label: 'ניהול סוגי מנויים', icon: LuLayers },
    { to: '/admin/payments', label: 'ניהול תשלומים', icon: LuCreditCard },
  ];

  return (
    <Box bg="dark.bg" minH="100vh" py={{ base: 8, md: 12 }}>
      <Box maxW="1200px" mx="auto" px={{ base: 5, md: 10 }}>
        <PageHeader
          title="דשבורד מנהל"
          aside={<Text color="#8a9591" fontSize="sm">{formatToday()}</Text>}
        />

        <SimpleGrid columns={{ base: 1, md: 3 }} gap={5} mb={6}>
          <StatCard icon={LuUsers} label="משתמשים" value={stats.userCount} />
          <StatCard icon={LuWallet} label="הכנסות (₪)" value={`₪${revenue.toLocaleString('he-IL')}`} />
          <StatCard icon={LuCalendarDays} label="חוגים פעילים" value={stats.activeClassesCount} />
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, lg: 2 }} gap={5} mb={6}>
          <ChartCard title="סטטיסטיקות כלליות">
            <Bar data={barData} options={barOptions} aria-label="גרף עמודות של משתמשים, הכנסות וחוגים פעילים" role="img" />
          </ChartCard>
          <ChartCard title="משתמשים וחוגים פעילים">
            <Doughnut data={pieData} options={pieOptions} aria-label="גרף טבעת של משתמשים וחוגים פעילים" role="img" />
          </ChartCard>
        </SimpleGrid>

        <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
          {quickLinks.map((link) => (
            <Box
              as="button"
              type="button"
              key={link.to}
              onClick={() => navigate(link.to)}
              {...cardStyle}
              display="flex"
              alignItems="center"
              gap={3}
              p={5}
              h="auto"
              color="#f3f5f4"
              fontSize="md"
              fontWeight="700"
              letterSpacing="normal"
              boxShadow="none"
              textAlign="start"
              cursor="pointer"
              transition="border-color 0.2s, transform 0.2s"
              _hover={{ borderColor: 'brand.400', bg: 'dark.card', color: '#f3f5f4', transform: 'translateY(-2px)' }}
              _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
            >
              <Flex w="40px" h="40px" flexShrink={0} borderRadius="12px" bg="#1d3324" color="brand.400" align="center" justify="center" fontSize="20px">
                <link.icon aria-hidden="true" />
              </Flex>
              <Box as="span" flex="1" color="#f3f5f4" fontWeight="700">{link.label}</Box>
              <Box as="span" color="brand.400" aria-hidden="true"><LuArrowLeft /></Box>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
