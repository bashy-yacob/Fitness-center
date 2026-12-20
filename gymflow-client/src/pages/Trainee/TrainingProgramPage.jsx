import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import apiService from '../../api/apiService';
import { Box, Heading, Text, Button, Flex, SimpleGrid } from '@chakra-ui/react';
import { LuDumbbell, LuUser, LuCalendarDays, LuClipboardList, LuMessageSquare } from 'react-icons/lu';
import { PageShell, LoadingState, ErrorState, Panel } from '../../components/ui/Page';
import { primaryButton } from '../../components/ui/buttonStyles';

function TrainingProgramPage() {
    const [program, setProgram] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const fetchTrainingProgram = async () => {
            if (!user) {
                setLoading(false);
                return;
            }

            setLoading(true);
            setError('');

            try {
                const programData = await apiService.get('/trainees/my-training-program');
                setProgram(programData);
            } catch {
                setError('אירעה שגיאה בטעינת תוכנית האימונים.');
            } finally {
                setLoading(false);
            }
        };

        fetchTrainingProgram();
    }, [user]);

    if (loading) {
        return <PageShell><LoadingState text="טוען את תוכנית האימונים שלך..." /></PageShell>;
    }

    if (error) {
        return <PageShell title="תוכנית האימונים שלי"><ErrorState>{error}</ErrorState></PageShell>;
    }

    return (
        <PageShell title="תוכנית האימונים שלי" maxW="900px">
            {program ? (
                <Panel p={{ base: 6, md: 8 }}>
                    <Flex align="center" gap={4} mb={6}>
                        <Flex w="56px" h="56px" flexShrink={0} borderRadius="16px" bg="brand.500" color="#08210f" align="center" justify="center" fontSize="28px">
                            <LuDumbbell aria-hidden="true" />
                        </Flex>
                        <Heading as="h2" fontSize={{ base: '24px', md: '30px' }} fontWeight="800" color="gf.text" m={0}>
                            {program.program_name}
                        </Heading>
                    </Flex>

                    <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3} mb={6}>
                        <Flex align="center" gap={3} bg="gf.surface" borderRadius="14px" p={4}>
                            <Box color="brand.400"><LuUser aria-hidden="true" /></Box>
                            <Text color="gf.subtle">מאמן/ת:</Text>
                            <Text color="gf.text" fontWeight="700">{program.trainer_name}</Text>
                        </Flex>
                        <Flex align="center" gap={3} bg="gf.surface" borderRadius="14px" p={4}>
                            <Box color="brand.400"><LuCalendarDays aria-hidden="true" /></Box>
                            <Text color="gf.subtle">תאריך יצירה:</Text>
                            <Text color="gf.text" fontWeight="700">{new Date(program.created_at).toLocaleDateString('he-IL')}</Text>
                        </Flex>
                    </SimpleGrid>

                    <Heading as="h3" fontSize="lg" fontWeight="700" color="gf.text" mb={3}>תיאור התוכנית:</Heading>
                    <Text color="gf.soft" fontSize="lg" lineHeight="1.8" whiteSpace="pre-wrap">
                        {program.program_description}
                    </Text>
                </Panel>
            ) : (
                <Panel p={{ base: 6, md: 10 }}>
                    <Flex direction="column" align="center" gap={4} textAlign="center">
                        <Flex w="64px" h="64px" borderRadius="18px" bg="gf.mint" color="brand.400" align="center" justify="center" fontSize="30px">
                            <LuClipboardList aria-hidden="true" />
                        </Flex>
                        <Heading as="h2" fontSize="2xl" fontWeight="800" color="gf.text" m={0}>לא הוקצתה לך תוכנית</Heading>
                        <Text color="gf.muted" maxW="460px" lineHeight="1.7">
                            עדיין לא הוקצתה לך תוכנית אימונים אישית. פנה/י למאמן/ת שלך לקבלת תוכנית.
                        </Text>
                        <Button asChild {...primaryButton} h="52px" mt={2}>
                            <RouterLink to="/trainee/messages">
                                <LuMessageSquare aria-hidden="true" />
                                שלח/י הודעה למאמן/ת
                            </RouterLink>
                        </Button>
                    </Flex>
                </Panel>
            )}
        </PageShell>
    );
}

export default TrainingProgramPage;