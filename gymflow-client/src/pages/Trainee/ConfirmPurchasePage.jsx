import { toaster } from '../../components/ui/toaster';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiService from '../../api/apiService';
import { Box, Text, Button, Flex } from '@chakra-ui/react';
import { LuCheck, LuArrowRight } from 'react-icons/lu';
import { PageShell, LoadingState, ErrorState, EmptyState, Panel } from '../../components/ui/Page';
import { primaryButton, outlineButton } from '../../components/ui/buttonStyles';

function ConfirmPurchasePage() {
  const { packageId } = useParams();
  const [packageInfo, setPackageInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchPackage() {
      try {
        const types = await apiService.get('/subscriptions/types');
        const found = types.find((type) => String(type.id) === String(packageId));
        if (!found) throw new Error('חבילה לא נמצאה');
        setPackageInfo(found);
      } catch {
        setError('שגיאה בטעינת החבילה');
      } finally {
        setLoading(false);
      }
    }
    fetchPackage();
  }, [packageId]);

  const handlePurchase = async () => {
    setProcessing(true);
    try {
      await apiService.post('/subscriptions/purchase', {
        subscriptionTypeId: Number(packageId),
        paymentDetails: {
          transaction_id: `txn_sub_${Date.now()}`,
          status: 'completed',
          notes: ""
        },
      });
      toaster.success({
        title: 'הרכישה בוצעה בהצלחה!',
      });
      navigate('/trainee/subscriptions/manage');
    } catch {
      toaster.error({
        title: 'הרכישה נכשלה',
      });
      setError('הרכישה נכשלה');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <PageShell><LoadingState text="טוען פרטי חבילה..." /></PageShell>;
  }

  if (error) {
    return <PageShell title="אישור רכישת חבילה" maxW="720px"><ErrorState>{error}</ErrorState></PageShell>;
  }

  if (!packageInfo) {
    return <PageShell title="אישור רכישת חבילה" maxW="720px"><EmptyState>לא נמצאה חבילה</EmptyState></PageShell>;
  }

  const features = (packageInfo.description || '').split('\n').filter(Boolean);

  return (
    <PageShell title="אישור רכישת חבילה" maxW="720px">
      <Panel p={{ base: 6, md: 8 }}>
        <Text fontSize="lg" color="gf.soft" mb={5}>
          האם לאשר רכישת החבילה: <Text as="span" fontWeight="800" color="brand.400">{packageInfo.name}</Text>?
        </Text>

        <Flex align="baseline" gap={2} bg="gf.surface" borderRadius="16px" p={5} mb={5}>
          <Text color="gf.subtle">מחיר:</Text>
          <Text fontSize="40px" fontWeight="800" lineHeight="1" color="brand.500">₪{parseFloat(packageInfo.price).toFixed(0)}</Text>
          <Text color="gf.subtle">/ {packageInfo.duration_days} ימים</Text>
        </Flex>

        {features.length > 0 && (
          <Box as="ul" listStyleType="none" m={0} p={0} mb={6}>
            {features.map((feature, idx) => (
              <Flex as="li" key={idx} gap={3} align="flex-start" color="gf.soft" mb={2} lineHeight="1.6">
                <Flex flexShrink={0} mt="3px" w="20px" h="20px" borderRadius="full" bg="gf.mint" color="brand.400" align="center" justify="center">
                  <LuCheck size={13} strokeWidth={3} aria-hidden="true" />
                </Flex>
                {feature}
              </Flex>
            ))}
          </Box>
        )}

        <Flex gap={3} direction={{ base: 'column-reverse', sm: 'row' }}>
          <Button {...outlineButton} flex={1} h="52px" onClick={() => navigate(-1)} disabled={processing}>
            <LuArrowRight aria-hidden="true" /> חזור
          </Button>
          <Button {...primaryButton} flex={1} h="52px" onClick={handlePurchase} loading={processing}>
            אשר ושלם
          </Button>
        </Flex>
      </Panel>
    </PageShell>
  );
}

export default ConfirmPurchasePage;
