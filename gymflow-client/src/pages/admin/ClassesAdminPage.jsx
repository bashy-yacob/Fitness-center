import { toaster } from '../../components/ui/toaster';
import React, { useEffect, useState } from 'react';
import apiService from '../../api/apiService';
import { Box, Button, Flex, Checkbox, SimpleGrid, Text } from '@chakra-ui/react';
import { LuPencil, LuTrash2, LuCirclePlus } from 'react-icons/lu';
import { PageShell, LoadingState } from '../../components/ui/Page';
import DataTable, { StatusBadge } from '../../components/ui/DataTable';
import FormDialog from '../../components/ui/FormDialog';
import { InputField, TextareaField, SelectInputField } from '../../components/ui/FormFields';
import { primaryButton, outlineButton, dangerOutline } from '../../components/ui/buttonStyles';

const smallButton = { h: '36px', px: 3, fontSize: 'sm' };

// תאריך מהשרת (UTC) לערך של שדה datetime-local בשעון המקומי
const toLocalInput = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const formatDateTime = (iso) => (iso ? new Date(iso).toLocaleString('he-IL', {
  weekday: 'short', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit',
}) : '');

const initialFormState = {
  name: '',
  description: '',
  start_time: '',
  end_time: '',
  room_id: '',
  trainer_id: '',
  max_capacity: '',
  is_active: true,
};

export default function ClassesAdminPage() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialFormState);
  const [editId, setEditId] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [selectedTrainer, setSelectedTrainer] = useState('');

  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchClasses();
    apiService.get('/rooms').then(setRooms).catch(() => setRooms([]));
    apiService.get('/users/filter/by-type?type=trainer').then(setTrainers).catch(() => setTrainers([]));
  }, []);

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const data = await apiService.get('/classes');
      setClasses(data);
    } catch {
      toaster.error({ title: 'שגיאה בטעינת החוגים' });
    }
    setLoading(false);
  };

  const handleEdit = (cls) => {
    setForm({
      ...cls,
      start_time: toLocalInput(cls.startTime),
      end_time: toLocalInput(cls.endTime),
      // השרת מחזיר רק שמות של חדר ומאמן, לכן מאתרים את המזהה לפי השם
      room_id: cls.roomId || cls.room_id || rooms.find(r => r.name === cls.roomName)?.id || '',
      trainer_id: cls.trainerId || cls.trainer_id || trainers.find(t => `${t.first_name} ${t.last_name}` === cls.trainerName)?.id || '',
      max_capacity: cls.maxCapacity || cls.max_capacity || '',
      is_active: cls.isActive ?? true
    });
    setEditId(cls.id);
    setShowForm(true);
  };

  const handleDelete = async () => {
    try {
      await apiService.delete(`/classes/${deleting.id}`);
      toaster.success({ title: 'החוג נמחק בהצלחה' });
      setDeleting(null);
      fetchClasses();
    } catch {
      toaster.error({ title: 'שגיאה במחיקה' });
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      if (editId) {
        const {
          name,
          description,
          start_time,
          end_time,
          room_id,
          trainer_id,
          max_capacity,
          is_active
        } = form;
        const updateData = {
          name: name ?? '',
          description: description ?? '',
          start_time: start_time ?? '',
          end_time: end_time ?? '',
          room_id: room_id ?? null,
          trainer_id: trainer_id ?? null,
          max_capacity: max_capacity ?? null,
          is_active: typeof is_active === 'boolean' ? is_active : true
        };
        await apiService.put(`/classes/${editId}`, updateData);
        toaster.success({ title: 'החוג עודכן בהצלחה' });
      } else {
        const { name, description, start_time, end_time, room_id, trainer_id, max_capacity } = form;
        await apiService.post('/classes', { name, description, start_time, end_time, room_id, trainer_id, max_capacity });
        toaster.success({ title: 'החוג נוצר בהצלחה' });
      }
      setShowForm(false);
      setForm(initialFormState);
      setEditId(null);
      fetchClasses();
    } catch {
      toaster.error({ title: 'שגיאה בשמירה' });
    } finally {
      setSaving(false);
    }
  };

  const selectedTrainerObj = trainers.find(t => String(t.id) === selectedTrainer);
  const selectedTrainerName = selectedTrainerObj ? `${selectedTrainerObj.first_name} ${selectedTrainerObj.last_name}` : '';
  const filteredClasses = selectedTrainer
    ? classes.filter(cls => cls.trainerName === selectedTrainerName)
    : classes;

  const formComplete = form.name && form.start_time && form.end_time && form.room_id && form.trainer_id && form.max_capacity;

  const columns = [
    {
      key: 'name',
      label: 'שם חוג',
      render: (cls) => (
        <Flex align="center" gap={2}>
          <Text color="gf.text" fontWeight="700">{cls.name}</Text>
          {cls.isActive === false && <StatusBadge>לא פעיל</StatusBadge>}
        </Flex>
      ),
    },
    { key: 'trainerName', label: 'מאמן' },
    { key: 'roomName', label: 'חדר' },
    { key: 'startTime', label: 'התחלה', render: (cls) => formatDateTime(cls.startTime) },
    { key: 'endTime', label: 'סיום', render: (cls) => formatDateTime(cls.endTime) },
    {
      key: 'registered',
      label: 'משתתפים',
      render: (cls) => {
        const fill = cls.maxCapacity ? Math.min(100, Math.round(((cls.registeredCount || 0) / cls.maxCapacity) * 100)) : 0;
        return (
          <Box minW="90px">
            <Text as="span" dir="ltr" display="block" mb={1}>{cls.registeredCount} / {cls.maxCapacity}</Text>
            <Box h="5px" borderRadius="full" bg="#3b4547" overflow="hidden">
              <Box w={`${fill}%`} h="full" bg="brand.500" borderRadius="full" />
            </Box>
          </Box>
        );
      },
    },
    {
      key: 'actions',
      label: 'פעולות',
      render: (cls) => (
        <Flex gap={2}>
          <Button {...outlineButton} {...smallButton} onClick={() => handleEdit(cls)}><LuPencil aria-hidden="true" /> ערוך</Button>
          <Button {...outlineButton} {...smallButton} {...dangerOutline} onClick={() => setDeleting(cls)}><LuTrash2 aria-hidden="true" /> מחק</Button>
        </Flex>
      ),
    },
  ];

  return (
    <PageShell
      title="ניהול חוגים"
      subtitle={`${filteredClasses.length} חוגים`}
      aside={
        <Button {...primaryButton} onClick={() => { setShowForm(true); setForm(initialFormState); setEditId(null); }}>
          <LuCirclePlus aria-hidden="true" /> הוסף חוג
        </Button>
      }
    >
      <Flex align="center" gap={3} mb={5} maxW="360px">
        <Text color="gf.muted" whiteSpace="nowrap">סנן לפי מאמן:</Text>
        <Box flex="1">
          <SelectInputField aria-label="סנן לפי מאמן" value={selectedTrainer} onChange={e => setSelectedTrainer(e.target.value)}>
            <option value="">הכל</option>
            {trainers.map(t => (
              <option key={t.id} value={t.id}>{t.first_name} {t.last_name}</option>
            ))}
          </SelectInputField>
        </Box>
      </Flex>

      {loading ? <LoadingState text="טוען..." /> : <DataTable columns={columns} rows={filteredClasses} caption="רשימת חוגים" emptyText="לא נמצאו חוגים." />}

      <FormDialog
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editId ? 'עריכת חוג' : 'הוספת חוג'}
        submitLabel={editId ? 'עדכן' : 'הוסף'}
        onSubmit={handleSubmit}
        submitting={saving}
        submitDisabled={!formComplete}
      >
        <InputField label="שם חוג" name="name" value={form.name} onChange={handleChange} required />
        <TextareaField label="תיאור" name="description" value={form.description || ''} onChange={handleChange} rows={2} />
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
          <InputField label="שעה התחלה" name="start_time" type="datetime-local" value={form.start_time} onChange={handleChange} required />
          <InputField label="שעה סיום" name="end_time" type="datetime-local" value={form.end_time} onChange={handleChange} required />
        </SimpleGrid>
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
          <SelectInputField label="חדר" name="room_id" value={form.room_id} onChange={handleChange} required>
            <option value="">בחר חדר</option>
            {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </SelectInputField>
          <SelectInputField label="מאמן" name="trainer_id" value={form.trainer_id} onChange={handleChange} required>
            <option value="">בחר מאמן</option>
            {trainers.map(t => <option key={t.id} value={t.id}>{t.first_name} {t.last_name}</option>)}
          </SelectInputField>
        </SimpleGrid>
        <InputField label="מקסימום משתתפים" name="max_capacity" type="number" min={1} value={form.max_capacity} onChange={handleChange} required />
        {editId && (
          <Checkbox.Root
            checked={form.is_active}
            onCheckedChange={(e) => setForm(f => ({ ...f, is_active: !!e.checked }))}
            colorPalette="brand"
          >
            <Checkbox.HiddenInput />
            <Checkbox.Control borderColor="#4a5452" />
            <Checkbox.Label color="gf.text">פעיל</Checkbox.Label>
          </Checkbox.Root>
        )}
      </FormDialog>

      <FormDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="מחיקת חוג"
        submitLabel="מחק"
        onSubmit={handleDelete}
        danger
      >
        <Text color="gf.soft">האם למחוק את החוג {deleting?.name}?</Text>
      </FormDialog>
    </PageShell>
  );
}
