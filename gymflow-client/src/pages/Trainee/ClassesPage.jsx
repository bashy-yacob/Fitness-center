import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import apiService from '../../api/apiService';
import PaymentModal from '../../components/PaymentModal';
import { Box, Text, SimpleGrid, Button, Flex, Spinner } from '@chakra-ui/react';
import { LuCheck } from 'react-icons/lu';
import PageHeader from '../../components/ui/PageHeader';
import ClassCard from '../../components/ui/ClassCard';
import PageToaster from '../../components/ui/PageToaster';
import { primaryButton } from '../../components/ui/buttonStyles';
import { createToaster } from '@chakra-ui/react';

const toaster = createToaster({
    placement: 'top',
    duration: 5000,
});

function ClassesPage() {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedClassForPayment, setSelectedClassForPayment] = useState(null);
    const { user } = useAuth();
    const [processingId, setProcessingId] = useState(null);

    useEffect(() => {
        const fetchAvailableClasses = async () => {
            if (!user) return;
            setLoading(true);
            try {
                const availableClasses = await apiService.get('/classes');
                setClasses(availableClasses);
            } catch (err) {
                toaster.error({
                    title: 'אירעה שגיאה בטעינת החוגים.',
                });
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAvailableClasses();
    }, [user]);

    const handleOpenPaymentModal = (gymClass) => {
        setSelectedClassForPayment(gymClass);
    };

    const handleConfirmPayment = async (classId) => {
        setSelectedClassForPayment(null);
        setProcessingId(classId);

        try {
            await apiService.post(`/classes/${classId}/pay-and-register`, {});

            setClasses(currentClasses => currentClasses.map(cls =>
                cls.id === classId ? { ...cls, isRegistered: true, availableSlots: cls.availableSlots - 1, registeredCount: cls.registeredCount + 1 } : cls
            ));

            toaster.success({
                title: 'נרשמת בהצלחה לחוג!',
            });

        } catch (err) {
            const errorMessage = err.response?.data?.error || 'ההרשמה נכשלה. אנא נסה/י שוב.';
            toaster.error({
                title: errorMessage,
            });
        } finally {
            setProcessingId(null);
        }
    };

    if (loading) {
        return (
            <Flex justify="center" align="center" minH="60vh" gap={4} bg="dark.bg">
                <Spinner size="xl" color="brand.500" />
                <Text color="#c4cbc8">טוען חוגים זמינים...</Text>
            </Flex>
        );
    }

    const buttonFor = (cls) => {
        const isProcessing = processingId === cls.id;
        const label = isProcessing ? 'מעבד...' : (cls.isRegistered ? 'נרשמת' : (cls.availableSlots <= 0 ? 'מלא' : 'הירשם'));
        const registeredStyle = cls.isRegistered
            ? { _disabled: { bg: '#1d3324', borderColor: '#1d3324', color: '#5ad472', opacity: 1, cursor: 'default' } }
            : {};
        return (
            <Button
                {...primaryButton}
                {...registeredStyle}
                w="full"
                onClick={() => handleOpenPaymentModal(cls)}
                disabled={cls.availableSlots <= 0 || cls.isRegistered || isProcessing}
                loading={isProcessing}
            >
                {cls.isRegistered && <LuCheck aria-hidden="true" />}
                {label}
            </Button>
        );
    };

    return (
        <Box bg="dark.bg" minH="100vh" py={{ base: 8, md: 12 }}>
            <Box maxW="1200px" mx="auto" px={{ base: 5, md: 10 }}>
                <PageHeader
                    title="חוגים פתוחים להרשמה"
                    aside={<Text color="#8a9591" fontSize="sm">{classes.length} חוגים</Text>}
                />

                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
                    {classes.map((cls, index) => (
                        <ClassCard
                            key={cls.id}
                            classItem={cls}
                            index={index}
                            capacityLabel="מקומות פנויים"
                            capacityText={`${cls.availableSlots} / ${cls.maxCapacity}`}
                            action={buttonFor(cls)}
                        />
                    ))}
                </SimpleGrid>

                {selectedClassForPayment && (
                    <PaymentModal
                        gymClass={selectedClassForPayment}
                        onClose={() => setSelectedClassForPayment(null)}
                        onConfirm={handleConfirmPayment}
                    />
                )}
            </Box>
            <PageToaster toaster={toaster} />
        </Box>
    );
}

export default ClassesPage;