import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Flex, SimpleGrid, Text, Spinner } from '@chakra-ui/react';
import PricingCard from './ui/PricingCard';
import { useAuth } from '../hooks/useAuth';
import apiService from '../api/apiService';
import SectionHeader from './landing/SectionHeader';

// מקטע המחירים בדף הבית: סוגי המנויים הפעילים מהשרת, מהזול ליקר
const PricingSection = () => {
  const [subscriptionTypes, setSubscriptionTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated, setRedirectPath } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubscriptionTypes = async () => {
      try {
        setLoading(true);
        const types = await apiService.get('/subscriptions/types');
        const activeTypes = types
          .filter((type) => type.is_active)
          .sort((a, b) => a.price - b.price);
        setSubscriptionTypes(activeTypes);
      } catch (err) {
        setError('טעינת המנויים נכשלה.');
        console.error('Error fetching subscription types:', err);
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
      setRedirectPath('/trainee/subscriptions/pricing');
      navigate('/login');
    }
  };

  // הכרטיס האמצעי מודגש ויזואלית כשיש שלושה מנויים ומעלה
  const highlightIndex = subscriptionTypes.length >= 3 ? 1 : -1;

  return (
    <Box as="section" id="pricing" aria-labelledby="pricing-title" py={{ base: 16, md: 24 }} bg="#1d2122">
      <Box maxW="1200px" mx="auto" px={{ base: 5, md: 10 }}>
        <SectionHeader id="pricing-title" title="תוכניות מחיר" subtitle="בחר את החבילה המתאימה לך" />

        {loading ? (
          <Flex justify="center" align="center" gap={3} color="#a9b2ae">
            <Spinner color="brand.500" />
            <Text>טוען חבילות...</Text>
          </Flex>
        ) : error ? (
          <Text color="red.300">{error}</Text>
        ) : (
          <SimpleGrid columns={{ base: 1, md: Math.min(subscriptionTypes.length, 3) }} gap={6} alignItems="stretch">
            {subscriptionTypes.map((subType, index) => (
              <PricingCard
                key={subType.id}
                subscription={subType}
                highlighted={index === highlightIndex}
                buttonLabel="הצטרף עכשיו"
                onSelect={handleSelectPackage}
              />
            ))}
          </SimpleGrid>
        )}
      </Box>
    </Box>
  );
};

export default PricingSection;
