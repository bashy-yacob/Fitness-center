import { toaster } from '../../components/ui/toaster';
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import apiService from '../../api/apiService';
import { Box, Text, Button } from '@chakra-ui/react';
import { LuCalendarDays } from 'react-icons/lu';
import { PageShell, LoadingState, ErrorState, EmptyState, Panel } from '../../components/ui/Page';
import DataTable, { StatusBadge } from '../../components/ui/DataTable';
import FormDialog from '../../components/ui/FormDialog';
import { outlineButton } from '../../components/ui/buttonStyles';

function MySchedulePage() {
    const [myClasses, setMyClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [unregisteringId, setUnregisteringId] = useState(null);
    const [confirmClass, setConfirmClass] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        const fetchMyClasses = async () => {
            if (!user?.id) {
                setLoading(false);
                return;
            }
            try {
                const response = await apiService.get('/classes/my-registrations');
                setMyClasses(response);
            } catch {
                setError('אירעה שגיאה בטעינת מערך השיעורים שלך.');
            } finally {
                setLoading(false);
            }
        };

        fetchMyClasses();
    }, [user]);

    const handleUnregister = async (classId) => {
        setUnregisteringId(classId);
        setError('');

        try {
            await apiService.delete(`/classes/${classId}/unregister`);

            setMyClasses(prevClasses =>
                prevClasses.map(cls =>
                    cls.id === classId ? { ...cls, status: 'cancelled' } : cls
                )
            );

            toaster.success({
                title: 'ההרשמה בוטלה בהצלחה.',
            });

        } catch (err) {
            const errorMessage = err.response?.data?.message || 'ביטול ההרשמה נכשל. אנא נסה/י שוב.';
            toaster.error({
                title: `שגיאה: ${errorMessage}`,
            });
            setError(errorMessage);
        } finally {
            setUnregisteringId(null);
            setConfirmClass(null);
        }
    };

    if (loading) {
        return <PageShell><LoadingState text="טוען את מערך השיעורים שלך..." /></PageShell>;
    }

    const statusInfo = {
        registered: { label: 'רשום', tone: 'success' },
        cancelled: { label: 'בוטל', tone: 'danger' },
        attended: { label: 'השתתף', tone: 'neutral' },
    };

    const columns = [
        { key: 'name', label: 'שם החוג', render: (cls) => <Text as="span" color="gf.text" fontWeight="700">{cls.name}</Text> },
        { key: 'trainer_name', label: 'מאמן/ת' },
        {
            key: 'start_time',
            label: 'תאריך ושעה',
            render: (cls) => new Date(cls.start_time).toLocaleString('he-IL', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit',
            }),
        },
        {
            key: 'status',
            label: 'סטטוס',
            render: (cls) => {
                const info = statusInfo[cls.status] || { label: cls.status || 'לא ידוע', tone: 'neutral' };
                return <StatusBadge tone={info.tone}>{info.label}</StatusBadge>;
            },
        },
        {
            key: 'actions',
            label: 'פעולות',
            render: (cls) => cls.status === 'registered' && (
                <Button
                    {...outlineButton}
                    h="38px"
                    px={4}
                    fontSize="sm"
                    color="red.300"
                    borderColor="red.400"
                    _hover={{ bg: 'red.500', borderColor: 'red.500', color: 'white' }}
                    onClick={() => setConfirmClass(cls)}
                    disabled={unregisteringId === cls.id}
                >
                    בטל הרשמה
                </Button>
            ),
        },
    ];

    return (
        <PageShell title="מערך השיעורים שלי">
            {error && <Box mb={4}><ErrorState>{error}</ErrorState></Box>}

            {myClasses.length === 0 ? (
                <Panel><EmptyState icon={LuCalendarDays}>עדיין לא נרשמת לאף חוג. זה הזמן להתחיל!</EmptyState></Panel>
            ) : (
                <DataTable columns={columns} rows={myClasses} caption="מערך השיעורים שלי" />
            )}

            <FormDialog
                open={!!confirmClass}
                onClose={() => setConfirmClass(null)}
                title="ביטול הרשמה לחוג"
                submitLabel={unregisteringId ? 'מבטל...' : 'בטל הרשמה'}
                onSubmit={() => handleUnregister(confirmClass.id)}
                submitting={!!unregisteringId}
                danger
            >
                <Text color="gf.soft" lineHeight="1.7">
                    האם לבטל את ההרשמה לחוג {confirmClass?.name}?
                    <br />
                    שים/י לב: הנהלת המכון תיצור עמך קשר לגבי ההחזר הכספי.
                </Text>
            </FormDialog>
        </PageShell>
    );
}

export default MySchedulePage;