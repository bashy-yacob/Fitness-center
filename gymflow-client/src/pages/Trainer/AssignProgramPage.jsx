import { toaster } from '../../components/ui/toaster';
import React, { useEffect, useState } from 'react';
import apiService from '../../api/apiService';
import { assignTrainingProgram } from '../../api/assignProgramService';
import { getTraineeProgramHistory, unassignTraineeActiveProgram } from '../../api/traineeProgramService';
import { useAuth } from '../../hooks/useAuth';
import { Box, Button, Flex, Grid, Text } from '@chakra-ui/react';
import { LuUser, LuSave, LuClipboardList } from 'react-icons/lu';
import { PageShell, Panel, PanelTitle, EmptyState } from '../../components/ui/Page';
import { StatusBadge } from '../../components/ui/DataTable';
import FormDialog from '../../components/ui/FormDialog';
import { InputField, SelectInputField } from '../../components/ui/FormFields';
import { primaryButton, outlineButton } from '../../components/ui/buttonStyles';

export default function AssignProgramPage() {
    const [trainees, setTrainees] = useState([]);
    const [programs, setPrograms] = useState([]);
    const [selectedTrainee, setSelectedTrainee] = useState('');
    const [selectedProgram, setSelectedProgram] = useState('');
    const [traineeSearch, setTraineeSearch] = useState("");
    const [programSearch, setProgramSearch] = useState("");
    const [traineeHistory, setTraineeHistory] = useState([]);
    const [currentProgram, setCurrentProgram] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showTraineeDetails, setShowTraineeDetails] = useState(false);
    const { user } = useAuth();
    const trainerId = user?.id;

    useEffect(() => {
        apiService.get(`/trainer/${trainerId}/trainees`).then(setTrainees).catch(() => setTrainees([]));
        apiService.get('/trainees/programs/all').then(setPrograms).catch(() => setPrograms([]));
    }, [trainerId]);

    useEffect(() => {
        if (!selectedTrainee) {
            setTraineeHistory([]);
            setCurrentProgram(null);
            return;
        }
        getTraineeProgramHistory(selectedTrainee)
            .then(history => {
                setTraineeHistory(history);
                setCurrentProgram(history.find(h => h.is_active));
            })
            .catch(() => {
                setTraineeHistory([]);
                setCurrentProgram(null);
            });
    }, [selectedTrainee]);

    const filteredTrainees = trainees.filter(t =>
        (t.first_name + ' ' + t.last_name).toLowerCase().includes(traineeSearch.toLowerCase())
    );
    const filteredPrograms = programs.filter(p =>
        p.name.toLowerCase().includes(programSearch.toLowerCase())
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (currentProgram) {
            setShowConfirm(true);
            return;
        }
        await doAssign();
    };

    const doAssign = async () => {
        try {
            await assignTrainingProgram(trainerId, selectedTrainee, selectedProgram);
            toaster.success({ title: 'התוכנית שויכה בהצלחה' });
            setShowConfirm(false);
            getTraineeProgramHistory(selectedTrainee).then(history => {
                setTraineeHistory(history);
                setCurrentProgram(history.find(h => h.is_active));
            });
        } catch (err) {
            toaster.error({ title: err.message || "שגיאה בשיוך תוכנית" });
        }
    };

    const handleUnassign = async () => {
        try {
            await unassignTraineeActiveProgram(selectedTrainee);
            setCurrentProgram(null);
            toaster.success({ title: 'שיוך התוכנית בוטל בהצלחה' });
            getTraineeProgramHistory(selectedTrainee).then(setTraineeHistory);
        } catch (err) {
            toaster.error({ title: err.message || "שגיאה בביטול שיוך" });
        }
    };

    const selectedTraineeObj = trainees.find(t => String(t.id) === String(selectedTrainee));

    return (
        <PageShell title="שיוך תוכנית למתאמן">
            <Grid templateColumns={{ base: 'minmax(0, 1fr)', lg: 'minmax(0, 1.1fr) minmax(0, 0.9fr)' }} gap={5} alignItems="start">
                <Panel as="form" onSubmit={handleSubmit}>
                    <Flex direction="column" gap={6}>
                        <Box>
                            <Text as="h2" fontSize="md" fontWeight="700" color="gf.text" mb={3}>
                                <Box as="span" color="brand.400" me={2}>1</Box>בחר מתאמן
                            </Text>
                            <Flex direction="column" gap={3}>
                                <InputField
                                    type="text"
                                    aria-label="חפש מתאמן"
                                    placeholder="חפש מתאמן: הקלד שם..."
                                    value={traineeSearch}
                                    onChange={e => setTraineeSearch(e.target.value)}
                                />
                                <SelectInputField aria-label="מתאמן" value={selectedTrainee} onChange={e => setSelectedTrainee(e.target.value)} required>
                                    <option value="">--בחר--</option>
                                    {filteredTrainees.map(t => (
                                        <option key={t.id} value={t.id}>{t.first_name} {t.last_name}</option>
                                    ))}
                                </SelectInputField>
                                {selectedTrainee && (
                                    <Button {...outlineButton} h="40px" fontSize="sm" alignSelf="flex-start" type="button" onClick={() => setShowTraineeDetails(true)}>
                                        <LuUser aria-hidden="true" /> פרטי מתאמן
                                    </Button>
                                )}
                            </Flex>
                        </Box>

                        <Box>
                            <Text as="h2" fontSize="md" fontWeight="700" color="gf.text" mb={3}>
                                <Box as="span" color="brand.400" me={2}>2</Box>בחר תוכנית
                            </Text>
                            <Flex direction="column" gap={3}>
                                <InputField
                                    type="text"
                                    aria-label="חפש תוכנית"
                                    placeholder="חפש תוכנית: הקלד שם תוכנית..."
                                    value={programSearch}
                                    onChange={e => setProgramSearch(e.target.value)}
                                />
                                <SelectInputField aria-label="תוכנית אימון" value={selectedProgram} onChange={e => setSelectedProgram(e.target.value)} required>
                                    <option value="">--בחר--</option>
                                    {filteredPrograms.map(p => (
                                        <option key={p.id} value={p.id}>{p.name}</option>
                                    ))}
                                </SelectInputField>
                            </Flex>
                        </Box>

                        <Flex gap={3} borderTop="1px solid" borderColor="gf.line">
                            <Button type="submit" {...primaryButton} mt={4} disabled={!selectedTrainee || !selectedProgram}>
                                <LuSave aria-hidden="true" /> שמור
                            </Button>
                            {currentProgram && (
                                <Button
                                    type="button"
                                    {...outlineButton}
                                    mt={4}
                                    color="red.300"
                                    borderColor="red.400"
                                    _hover={{ bg: 'red.500', borderColor: 'red.500', color: 'white' }}
                                    onClick={handleUnassign}
                                >
                                    בטל שיוך
                                </Button>
                            )}
                        </Flex>
                    </Flex>
                </Panel>

                <Panel>
                    <PanelTitle>היסטוריית תוכניות</PanelTitle>
                    {!selectedTrainee ? (
                        <EmptyState icon={LuClipboardList}>בחרו מתאמן כדי לראות את התוכנית הנוכחית וההיסטוריה שלו.</EmptyState>
                    ) : (
                        <Flex direction="column" gap={4}>
                            {currentProgram && (
                                <Box bg="gf.mint" border="1px solid" borderColor="brand.500" borderRadius="14px" p={4}>
                                    <Text color="brand.400" fontSize="sm" fontWeight="700">תוכנית נוכחית:</Text>
                                    <Text color="gf.text" fontSize="lg" fontWeight="800">{currentProgram.program_name}</Text>
                                    <Text color="gf.muted" fontSize="sm">הוקצתה ב-{new Date(currentProgram.assigned_date).toLocaleDateString('he-IL')}</Text>
                                </Box>
                            )}
                            {traineeHistory.length === 0 ? (
                                <EmptyState icon={LuClipboardList}>למתאמן הזה עדיין אין תוכניות.</EmptyState>
                            ) : (
                                <Flex as="ol" direction="column" gap={2} listStyleType="none" m={0} p={0}>
                                    {traineeHistory.map((h, i) => (
                                        <Flex as="li" key={i} align="center" gap={3} bg="gf.surface" borderRadius="12px" p={3}>
                                            <Box w="10px" h="10px" flexShrink={0} borderRadius="full" bg={h.is_active ? 'brand.500' : '#3b4547'} aria-hidden="true" />
                                            <Box flex="1" minW={0}>
                                                <Text color={h.is_active ? 'gf.text' : 'gf.soft'} fontWeight={h.is_active ? '700' : '500'}>{h.program_name}</Text>
                                                <Text color="gf.subtle" fontSize="sm">{h.trainer_name} · {new Date(h.assigned_date).toLocaleDateString('he-IL')}</Text>
                                            </Box>
                                            {h.is_active ? <StatusBadge tone="success">פעילה</StatusBadge> : null}
                                        </Flex>
                                    ))}
                                </Flex>
                            )}
                        </Flex>
                    )}
                </Panel>
            </Grid>

            <FormDialog
                open={showConfirm}
                onClose={() => setShowConfirm(false)}
                title="אישור החלפת תוכנית"
                submitLabel="כן, החלף"
                onSubmit={doAssign}
            >
                <Text color="gf.soft">למתאמן כבר משויכת תוכנית פעילה. האם להחליף אותה?</Text>
            </FormDialog>

            <FormDialog
                open={showTraineeDetails}
                onClose={() => setShowTraineeDetails(false)}
                title="פרטי מתאמן"
                submitLabel="סגור"
                onSubmit={() => setShowTraineeDetails(false)}
                hideCancel
            >
                {selectedTraineeObj && (
                    <Flex direction="column" gap={2}>
                        {[
                            { label: 'שם:', value: `${selectedTraineeObj.first_name} ${selectedTraineeObj.last_name}` },
                            { label: 'אימייל:', value: selectedTraineeObj.email, ltr: true },
                            { label: 'טלפון:', value: selectedTraineeObj.phone || selectedTraineeObj.phone_number || '—', ltr: true },
                        ].map((row) => (
                            <Flex key={row.label} gap={3} bg="gf.surface" borderRadius="12px" p={3}>
                                <Text color="gf.subtle" minW="70px">{row.label}</Text>
                                <Text color="gf.text" fontWeight="700" dir={row.ltr ? 'ltr' : undefined}>{row.value}</Text>
                            </Flex>
                        ))}
                    </Flex>
                )}
            </FormDialog>
        </PageShell>
    );
}
