import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../../api/apiService.js';
import { useAuth } from '../../hooks/useAuth.js';
import { Box, Heading, Text, SimpleGrid, Flex } from '@chakra-ui/react';
import { LuCalendarDays, LuDumbbell, LuMessageSquare, LuIdCard, LuTrophy } from 'react-icons/lu';
import { PageShell, LoadingState, ErrorState, EmptyState, Panel, PanelTitle, StatCard, ActionCard } from '../../components/ui/Page';
import { formatToday } from '../../utils/formatDate';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const traineeId = user?.id;

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!traineeId) {
        setError("לא זוהה משתמש.");
        setLoading(false);
        return;
      }

      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No token found');
        }

        const response = await apiService.get(`/trainees/dashboard/${traineeId}`);
        const serverData = response.data;

        const formattedData = {
          subscriptionStatus: serverData.active_subscription ? 'פעיל' : 'לא פעיל',
          subscriptionEndDate: serverData.active_subscription ? new Date(serverData.active_subscription.end_date).toLocaleDateString('he-IL') : '—',
          completedClasses: serverData.attended_classes,
        };
        setDashboardData(formattedData);

      } catch {
        setError("אירעה שגיאה בטעינת הנתונים. אנא נסה/י שוב מאוחר יותר.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [traineeId]);

  if (loading) {
    return <PageShell><LoadingState /></PageShell>;
  }

  if (error) {
    return <PageShell title="לוח בקרה"><ErrorState>שגיאה: {error}</ErrorState></PageShell>;
  }

  if (!dashboardData) {
    return <PageShell title="לוח בקרה"><EmptyState>לא נמצא מידע עבור לוח הבקרה.</EmptyState></PageShell>;
  }

  const isActive = dashboardData.subscriptionStatus === 'פעיל';

  return (
    <PageShell
      title="לוח בקרה"
      subtitle={user?.first_name ? `שלום, ${user.first_name}` : undefined}
      aside={<Text color="gf.subtle" fontSize="sm">{formatToday()}</Text>}
    >
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={5} mb={10}>
        <Panel>
          <PanelTitle aside={
            <Text as="span" fontSize="sm" fontWeight="700" px={3} py={1} borderRadius="full" bg={isActive ? 'gf.mint' : '#3b2a2a'} color={isActive ? 'brand.400' : 'red.300'}>
              {dashboardData.subscriptionStatus}
            </Text>
          }>
            סטטוס המנוי
          </PanelTitle>
          <Flex align="center" gap={4}>
            <Flex w="52px" h="52px" borderRadius="14px" bg="gf.mint" color="brand.400" align="center" justify="center" fontSize="24px">
              <LuIdCard aria-hidden="true" />
            </Flex>
            <Box>
              <Text color="gf.subtle" fontSize="sm">תוקף עד:</Text>
              <Text color="gf.text" fontSize="28px" fontWeight="800" lineHeight="1.2">{dashboardData.subscriptionEndDate}</Text>
            </Box>
          </Flex>
        </Panel>

        <StatCard icon={LuTrophy} label="חוגים שהושלמו" value={dashboardData.completedClasses} />
      </SimpleGrid>

      <Heading as="h2" fontSize="xl" fontWeight="800" color="gf.text" mb={4}>פעולות מהירות</Heading>
      <SimpleGrid columns={{ base: 1, md: 3 }} gap={4}>
        <ActionCard icon={LuCalendarDays} label="הרשמה לחוג" onClick={() => navigate('/trainee/classes')} />
        <ActionCard icon={LuDumbbell} label="צפייה בתוכנית האימון" onClick={() => navigate('/trainee/training-program')} />
        <ActionCard icon={LuMessageSquare} label="שליחת הודעה למאמן" onClick={() => navigate('/trainee/messages')} />
      </SimpleGrid>
    </PageShell>
  );
};

export default Dashboard;