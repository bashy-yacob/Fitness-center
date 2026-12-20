import React, { useCallback, useEffect, useState } from 'react';
import { Box, Button, Flex, SimpleGrid, Text } from '@chakra-ui/react';
import { LuCirclePlus, LuUsers, LuSend, LuCalendarDays } from 'react-icons/lu';
import { toaster } from '../../components/ui/toaster';
import { useAuth } from '../../hooks/useAuth';
import apiService from '../../api/apiService';
import { PageShell, EmptyState, Panel } from '../../components/ui/Page';
import DataTable from '../../components/ui/DataTable';
import FormDialog from '../../components/ui/FormDialog';
import { InputField, TextareaField, SelectInputField } from '../../components/ui/FormFields';
import { primaryButton, outlineButton } from '../../components/ui/buttonStyles';

const emptyForm = { name: '', description: '', start_time: '', end_time: '', room_id: '', max_capacity: '' };
const smallButton = { h: '38px', px: 3, fontSize: 'sm' };

const formatDateTime = (iso) => new Date(iso).toLocaleString('he-IL', {
  weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit',
});

const TrainerClassesPage = () => {
  const { user } = useAuth();
  const trainerId = user?.id;

  const [classes, setClasses] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [participantsClass, setParticipantsClass] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [creating, setCreating] = useState(false);
  const [sendMsgClass, setSendMsgClass] = useState(null);
  const [msgText, setMsgText] = useState('');
  const [sending, setSending] = useState(false);

  const fetchClasses = useCallback(async () => {
    if (!trainerId) return;
    try {
      const data = await apiService.get(`/trainer/${trainerId}/classes/upcoming`);
      setClasses(data);
    } catch {
      toaster.error({ title: 'שגיאה בטעינת החוגים' });
    }
  }, [trainerId]);

  useEffect(() => {
    fetchClasses();
    apiService.get('/rooms').then(setRooms).catch(() => setRooms([]));
  }, [fetchClasses]);

  const fetchParticipants = async (cls) => {
    try {
      const data = await apiService.get(`/classes/${cls.id}/registrations`);
      setParticipants(data);
      setParticipantsClass(cls);
    } catch {
      toaster.error({ title: 'שגיאה בטעינת המשתתפים' });
    }
  };

  const openCreate = () => {
    setForm(emptyForm);
    setShowCreateForm(true);
  };

  const handleCreateClass = async () => {
    setCreating(true);
    try {
      await apiService.post(`/trainer/${trainerId}/classes`, form);
      setShowCreateForm(false);
      fetchClasses();
      toaster.success({ title: 'החוג נוצר בהצלחה' });
    } catch {
      toaster.error({ title: 'שגיאה ביצירת החוג' });
    } finally {
      setCreating(false);
    }
  };

  const handleSendMessage = async () => {
    setSending(true);
    try {
      await apiService.post(`/trainer/${trainerId}/messages/send-class`, { classId: sendMsgClass.id, messageText: msgText });
      setSendMsgClass(null);
      setMsgText('');
      toaster.success({ title: 'ההודעה נשלחה בהצלחה' });
    } catch {
      toaster.error({ title: 'שגיאה בשליחת ההודעה' });
    } finally {
      setSending(false);
    }
  };

  const setField = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const formComplete = form.name && form.description && form.start_time && form.end_time && form.room_id && form.max_capacity;

  const columns = [
    {
      key: 'name',
      label: 'שם',
      render: (c) => (
        <Box>
          <Text color="gf.text" fontWeight="700">{c.name}</Text>
          {c.description && <Text color="gf.subtle" fontSize="sm" lineClamp={1}>{c.description}</Text>}
        </Box>
      ),
    },
    { key: 'start_time', label: 'התחלה', render: (c) => formatDateTime(c.start_time) },
    { key: 'end_time', label: 'סיום', render: (c) => formatDateTime(c.end_time) },
    { key: 'room', label: 'חדר', render: (c) => c.room_name || c.room_id },
    {
      key: 'registered',
      label: 'משתתפים',
      render: (c) => (
        <Button {...outlineButton} {...smallButton} onClick={() => fetchParticipants(c)}>
          <LuUsers aria-hidden="true" />
          צפייה
          {c.max_capacity != null && <Box as="span" dir="ltr" fontWeight="500">({c.registered_count ?? 0}/{c.max_capacity})</Box>}
        </Button>
      ),
    },
    {
      key: 'message',
      label: 'שלח הודעה',
      render: (c) => (
        <Button {...primaryButton} {...smallButton} onClick={() => { setMsgText(''); setSendMsgClass(c); }}>
          <LuSend aria-hidden="true" />
          שלח הודעה
        </Button>
      ),
    },
  ];

  return (
    <PageShell
      title="ניהול חוגים"
      subtitle="החוגים הקרובים שלך"
      aside={
        <Button {...primaryButton} onClick={openCreate}>
          <LuCirclePlus aria-hidden="true" />
          צור חוג חדש
        </Button>
      }
    >
      {classes.length === 0 ? (
        <Panel><EmptyState icon={LuCalendarDays}>אין חוגים קרובים</EmptyState></Panel>
      ) : (
        <DataTable columns={columns} rows={classes} caption="החוגים הקרובים שלי" />
      )}

      {/* יצירת חוג */}
      <FormDialog
        open={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        title="צור חוג חדש"
        submitLabel="צור"
        onSubmit={handleCreateClass}
        submitting={creating}
        submitDisabled={!formComplete}
      >
        <InputField label="שם החוג" value={form.name} onChange={setField('name')} required />
        <TextareaField label="תיאור" value={form.description} onChange={setField('description')} rows={2} required />
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
          <InputField label="התחלה" type="datetime-local" value={form.start_time} onChange={setField('start_time')} required />
          <InputField label="סיום" type="datetime-local" value={form.end_time} onChange={setField('end_time')} required />
        </SimpleGrid>
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
          {rooms.length > 0 ? (
            <SelectInputField label="חדר" value={form.room_id} onChange={setField('room_id')} required>
              <option value="">בחר חדר</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>{r.name} (עד {r.capacity})</option>
              ))}
            </SelectInputField>
          ) : (
            <InputField label="מספר חדר" type="number" value={form.room_id} onChange={setField('room_id')} required />
          )}
          <InputField label="מקסימום משתתפים" type="number" min={1} value={form.max_capacity} onChange={setField('max_capacity')} required />
        </SimpleGrid>
      </FormDialog>

      {/* שליחת הודעה לחוג */}
      <FormDialog
        open={!!sendMsgClass}
        onClose={() => setSendMsgClass(null)}
        title={`שלח הודעה למשתתפי החוג${sendMsgClass ? `: ${sendMsgClass.name}` : ''}`}
        submitLabel="שלח"
        onSubmit={handleSendMessage}
        submitting={sending}
        submitDisabled={!msgText.trim()}
      >
        <TextareaField label="תוכן ההודעה" value={msgText} onChange={(e) => setMsgText(e.target.value)} rows={4} required />
      </FormDialog>

      {/* משתתפי החוג */}
      <FormDialog
        open={!!participantsClass}
        onClose={() => setParticipantsClass(null)}
        title={`משתתפי החוג${participantsClass ? `: ${participantsClass.name}` : ''}`}
        submitLabel="סגור"
        onSubmit={() => setParticipantsClass(null)}
        hideCancel
      >
        {participants.length === 0 ? (
          <EmptyState icon={LuUsers}>אין נרשמים לחוג זה.</EmptyState>
        ) : (
          <Flex as="ul" direction="column" gap={2} listStyleType="none" m={0} p={0}>
            {participants.map((p) => (
              <Flex as="li" key={p.trainee_id} align="center" gap={3} bg="gf.surface" borderRadius="12px" p={3}>
                <Flex w="36px" h="36px" flexShrink={0} borderRadius="full" bg="gf.mint" color="brand.400" align="center" justify="center" fontWeight="800" fontSize="sm">
                  {(p.first_name || '?').charAt(0)}
                </Flex>
                <Box minW={0}>
                  <Text color="gf.text" fontWeight="700">{p.first_name} {p.last_name}</Text>
                  <Text color="gf.subtle" fontSize="sm" dir="ltr" textAlign="start">{p.email}</Text>
                </Box>
              </Flex>
            ))}
          </Flex>
        )}
      </FormDialog>
    </PageShell>
  );
};

export default TrainerClassesPage;
