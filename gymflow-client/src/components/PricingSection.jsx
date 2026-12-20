import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Flex, SimpleGrid, Text, Button, Spinner } from '@chakra-ui/react';
import { LuCheck } from 'react-icons/lu';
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
            {subscriptionTypes.map((subType, index) => {
              const highlighted = index === highlightIndex;
              return (
                <Flex
                  key={subType.id}
                  direction="column"
                  bg="dark.card"
                  border="1px solid"
                  borderColor={highlighted ? 'brand.500' : '#343b3d'}
                  borderRadius="20px"
                  p={{ base: 6, md: 8 }}
                  transition="transform 0.2s, border-color 0.2s"
                  _hover={{ transform: 'translateY(-4px)', borderColor: 'brand.400' }}
                >
                  <Text as="h3" fontFamily="body" textShadow="none" letterSpacing="normal" fontSize="xl" fontWeight="700" color="#f3f5f4" m={0}>
                    {subType.name}
                  </Text>
                  <Flex align="baseline" gap={2} mt={4} mb={6}>
                    <Text fontSize="44px" fontWeight="800" lineHeight="1" color="brand.500">
                      ₪{parseFloat(subType.price).toFixed(0)}
                    </Text>
                    <Text fontSize="md" color="#98a29e">/ {subType.duration_days} ימים</Text>
                  </Flex>
                  <Box as="ul" listStyleType="none" m={0} p={0} flex="1" mb={8}>
                    {(subType.description || '').split('\n').filter(Boolean).map((feature, idx) => (
                      <Flex as="li" key={idx} gap={3} align="flex-start" color="#c4cbc8" mb={3} lineHeight="1.6">
                        <Flex
                          flexShrink={0}
                          mt="3px"
                          w="20px"
                          h="20px"
                          borderRadius="full"
                          bg="#1d3324"
                          color="brand.400"
                          align="center"
                          justify="center"
                        >
                          <LuCheck size={13} strokeWidth={3} aria-hidden="true" />
                        </Flex>
                        {feature}
                      </Flex>
                    ))}
                  </Box>
                  <Button
                    onClick={() => handleSelectPackage(subType.id)}
                    colorPalette="brand"
                    variant={highlighted ? 'solid' : 'outline'}
                    h="50px"
                    borderRadius="12px"
                    fontSize="md"
                    fontWeight="700"
                    bg={highlighted ? 'brand.500' : 'transparent'}
                    color={highlighted ? '#08210f' : 'brand.400'}
                    border="1.5px solid"
                    letterSpacing="normal"
                    boxShadow="none"
                    px={6}
                    borderColor="brand.400"
                    _hover={{ bg: 'brand.400', color: '#08210f' }}
                  >
                    הצטרף עכשיו
                  </Button>
                </Flex>
              );
            })}
          </SimpleGrid>
        )}
      </Box>
    </Box>
  );
};

export default PricingSection;
