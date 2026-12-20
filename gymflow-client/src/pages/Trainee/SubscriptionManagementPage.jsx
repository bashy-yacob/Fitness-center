import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import apiService from '../../api/apiService';
import { Box, Text, Button, Flex } from '@chakra-ui/react';
import { LuIdCard, LuArrowLeft } from 'react-icons/lu';
import { PageShell, LoadingState, ErrorState, EmptyState, Panel, PanelTitle } from '../../components/ui/Page';
import { primaryButton } from '../../components/ui/buttonStyles';

const formatDate = (isoString) => {
    if (!isoString) return '—';
    return new Date(isoString).toLocaleDateString('he-IL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
};

const calculateDaysLeft = (endDate) => {
    if (!endDate) return 0;
    const today = new Date();
    const end = new Date(endDate);
    today.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
};

function SubscriptionManagementPage() {
    const [subscription, setSubscription] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const fetchSubscriptionData = async () => {
            if (!user?.id) {
                setLoading(false);
                return;
            }

            setLoading(true);
            setError('');

            try {
                const activeSubscription = await apiService.get('/subscriptions/my-active-subscription');
                setSubscription(activeSubscription);
            } catch {
                setError('אירעה שגיאה בטעינת נתוני המנוי.');
            } finally {
                setLoading(false);
            }
        };

        fetchSubscriptionData();
    }, [user]);

    if (loading) {
        return <PageShell><LoadingState text="טוען מידע על המנוי..." /></PageShell>;
    }

    if (error) {
        return <PageShell title="ניהול מנוי וחיובים"><ErrorState>{error}</ErrorState></PageShell>;
    }

    const daysLeft = calculateDaysLeft(subscription?.end_date);
    const totalDays = subscription?.start_date && subscription?.end_date
        ? Math.max(1, Math.round((new Date(subscription.end_date) - new Date(subscription.start_date)) / 86400000))
        : 0;
    const progress = totalDays ? Math.min(100, Math.round((daysLeft / totalDays) * 100)) : 0;
    const isActive = daysLeft > 0;

    return (
        <PageShell title="ניהול מנוי וחיובים" maxW="900px">
            <Flex direction="column" gap={5}>
                <Panel>
                    <PanelTitle>המנוי הנוכחי שלי</PanelTitle>
                    {subscription ? (
                        <Flex direction="column" gap={5}>
                            <Box bg={isActive ? 'brand.500' : '#2f3739'} color={isActive ? '#08210f' : 'gf.text'} borderRadius="20px" p={{ base: 5, md: 7 }}>
                                <Flex justify="space-between" align="flex-start" gap={4} wrap="wrap">
                                    <Box>
                                        <Text fontSize="sm" fontWeight="500" opacity={0.85}>סוג המנוי:</Text>
                                        <Text fontSize={{ base: '24px', md: '30px' }} fontWeight="800" lineHeight="1.2">{subscription.name}</Text>
                                    </Box>
                                    <Text as="span" fontSize="sm" fontWeight="800" px={3} py={1} borderRadius="full" bg={isActive ? 'rgba(8,33,15,0.15)' : 'rgba(239,68,68,0.15)'} color={isActive ? '#08210f' : 'red.300'}>
                                        {isActive ? 'פעיל' : 'פג תוקף'}
                                    </Text>
                                </Flex>
                                {totalDays > 0 && (
                                    <Box mt={6} h="8px" borderRadius="full" bg={isActive ? 'rgba(8,33,15,0.2)' : '#3b4547'} overflow="hidden" role="progressbar" aria-valuenow={daysLeft} aria-valuemin={0} aria-valuemax={totalDays} aria-label="ימים שנותרו במנוי">
                                        <Box w={`${progress}%`} h="full" bg={isActive ? '#08210f' : 'red.400'} borderRadius="full" />
                                    </Box>
                                )}
                                <Flex justify="space-between" mt={3} fontSize="sm" fontWeight="500">
                                    <Text>ימים שנותרו: {daysLeft} ימים</Text>
                                    <Text>תוקף עד: {formatDate(subscription.end_date)}</Text>
                                </Flex>
                            </Box>
                            {subscription.description && (
                                <Text color="gf.muted" lineHeight="1.7">{subscription.description}</Text>
                            )}
                        </Flex>
                    ) : (
                        <EmptyState icon={LuIdCard}>לא נמצא מנוי פעיל.</EmptyState>
                    )}
                </Panel>

                <Panel>
                    <PanelTitle>פעולות נוספות</PanelTitle>
                    <Button asChild {...primaryButton} h="52px" w="full">
                        <RouterLink to="/trainee/subscriptions/pricing">
                            {subscription ? 'חידוש / שדרוג מנוי' : 'רכישת מנוי חדש'}
                            <LuArrowLeft aria-hidden="true" />
                        </RouterLink>
                    </Button>
                </Panel>
            </Flex>
        </PageShell>
    );
}

export default SubscriptionManagementPage;