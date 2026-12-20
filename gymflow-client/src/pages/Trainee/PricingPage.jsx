import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../../api/apiService';
import { useAuth } from '../../hooks/useAuth';
import { Box, Text, SimpleGrid, Flex, Spinner, Alert } from '@chakra-ui/react';
import PageHeader from '../../components/ui/PageHeader';
import PricingCard from '../../components/ui/PricingCard';

function PricingPage() {
    const [subscriptionTypes, setSubscriptionTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { isAuthenticated, setRedirectPath } = useAuth();

    useEffect(() => {
        const fetchSubscriptionTypes = async () => {
            setLoading(true);
            try {
                const types = await apiService.get('/subscriptions/types');
                setSubscriptionTypes(types.filter(type => type.is_active).sort((a, b) => a.price - b.price));
            } catch (err) {
                setError('טעינת המנויים נכשלה.');
                console.error("Error fetching subscription types:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchSubscriptionTypes();
    }, []);

    const handleSelectPackage = (packageId) => {
        if (isAuthenticated) {
            navigate(`/trainee/subscriptions/confirm/${packageId}`);
        } else {
            const targetPath = `/trainee/subscriptions/confirm/${packageId}`;
            setRedirectPath(targetPath);
            navigate('/login');
        }
    };

    if (loading) {
        return (
            <Flex justify="center" align="center" minH="60vh" gap={4} bg="dark.bg">
                <Spinner size="xl" color="brand.500" />
                <Text color="#c4cbc8">טוען חבילות מנויים...</Text>
            </Flex>
        );
    }

    if (error) {
        return (
            <Box maxW="1200px" mx="auto" px={{ base: 5, md: 10 }} mt={10}>
                <Alert.Root status="error" borderRadius="14px">
                    <Alert.Title>{error}</Alert.Title>
                </Alert.Root>
            </Box>
        );
    }

    // הכרטיס האמצעי מודגש ויזואלית כשיש שלושה מנויים ומעלה
    const highlightIndex = subscriptionTypes.length >= 3 ? 1 : -1;

    return (
        <Box bg="dark.bg" minH="100vh" py={{ base: 8, md: 12 }}>
            <Box maxW="1200px" mx="auto" px={{ base: 5, md: 10 }}>
                <PageHeader title="רכישת מנוי" subtitle="בחר את החבילה המתאימה ביותר עבורך" />

                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6} alignItems="stretch">
                    {subscriptionTypes.map((sub, index) => (
                        <PricingCard
                            key={sub.id}
                            subscription={sub}
                            highlighted={index === highlightIndex}
                            buttonLabel="בחר חבילה"
                            onSelect={handleSelectPackage}
                        />
                    ))}
                </SimpleGrid>
            </Box>
        </Box>
    );
}

export default PricingPage;