import { toaster } from '../../components/ui/toaster';
import React, { useCallback, useEffect, useState } from 'react';
import {
  fetchAllUsers,
  fetchUsersByType,
  createUser,
  updateUser,
  deleteUser
} from '../../api/userService';
import { Box, Button, Flex, SimpleGrid, Text } from '@chakra-ui/react';
import { LuPencil, LuTrash2, LuUserPlus } from 'react-icons/lu';
import { PageShell, LoadingState } from '../../components/ui/Page';
import DataTable, { StatusBadge } from '../../components/ui/DataTable';
import SegmentedTabs from '../../components/ui/SegmentedTabs';
import FormDialog from '../../components/ui/FormDialog';
import FormAlert from '../../components/ui/FormAlert';
import { InputField, SelectInputField } from '../../components/ui/FormFields';
import { primaryButton, outlineButton, dangerOutline } from '../../components/ui/buttonStyles';

const smallButton = { h: '36px', px: 3, fontSize: 'sm' };

const USER_TYPES = [
  { value: '', label: 'הכל' },
  { value: 'trainee', label: 'מתאמנים' },
  { value: 'trainer', label: 'מאמנים' },
  { value: 'admin', label: 'מנהלים' }
];

function UsersAdminPage() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    user_type: '',
    password: '',
    date_of_birth: '',
    gender: '',
    specialization: ''
  });
  const [formErrors, setFormErrors] = useState([]);
  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      let data;
      if (filter) {
        data = await fetchUsersByType(filter);
      } else {
        data = await fetchAllUsers();
      }
      setUsers(data);
    } catch {
      toaster.error({ title: 'שגיאה בטעינת משתמשים' });
    }
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleEdit = (user) => {
    setEditUser(user);
    setForm({
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      phone_number: user.phone_number,
      user_type: user.user_type,
      password: '',
      date_of_birth: user.date_of_birth ? user.date_of_birth.split('T')[0] : '',
      gender: user.gender || '',
      specialization: user.specialization || ''
    });
    setFormErrors([]);
    setShowModal(true);
  };

  const handleDelete = async () => {
    try {
      await deleteUser(deleting.id);
      toaster.success({ title: 'המשתמש נמחק בהצלחה' });
      setDeleting(null);
      loadUsers();
    } catch {
      toaster.error({ title: 'שגיאה במחיקת המשתמש' });
    }
  };

  const handleAdd = () => {
    setEditUser(null);
    setForm({ first_name: '', last_name: '', email: '', phone_number: '', user_type: '', password: '', date_of_birth: '', gender: '', specialization: '' });
    setFormErrors([]);
    setShowModal(true);
  };

  const handleSubmit = async () => {
    const errors = [];
    if (!form.first_name) errors.push('שם פרטי הוא שדה חובה.');
    if (!form.last_name) errors.push('שם משפחה הוא שדה חובה.');
    if (!form.email) errors.push('אימייל הוא שדה חובה.');
    if (!(form.phone_number || '').match(/^\d{10}$/)) errors.push('פורמט מספר טלפון אינו תקין (10 ספרות בלבד).');
    if (!form.user_type) errors.push('סוג משתמש הוא שדה חובה.');
    if (!editUser && !form.password) errors.push('סיסמה היא שדה חובה.');
    if (form.user_type === 'trainee') {
      if (!(form.date_of_birth || '').match(/^\d{4}-\d{2}-\d{2}$/)) errors.push('פורמט תאריך לידה חייב להיות YYYY-MM-DD.');
      if (!form.gender) errors.push('מין לא יכול להיות ריק.');
      if (!['male', 'female', 'other'].includes(form.gender)) errors.push('מין חייב להיות "male", "female" או "other".');
    }
    if (form.user_type === 'trainer') {
      if (!form.specialization) errors.push('התמחות היא שדה חובה עבור מאמן.');
    }
    setFormErrors(errors);
    if (errors.length) return;
    setSaving(true);
    try {
      if (editUser) {
        await updateUser(editUser.id, form);
        toaster.success({ title: 'המשתמש עודכן בהצלחה' });
      } else {
        const userData = {
          first_name: form.first_name,
          last_name: form.last_name,
          email: form.email,
          phone_number: form.phone_number,
          user_type: form.user_type,
          password: form.password,
          date_of_birth: form.date_of_birth,
          gender: form.gender,
          specialization: form.user_type === 'trainer' ? form.specialization : undefined
        };
        Object.keys(userData).forEach(key => (userData[key] === '' || userData[key] === undefined) && delete userData[key]);
        await createUser(userData);
        toaster.success({ title: 'המשתמש נוצר בהצלחה' });
      }
      setShowModal(false);
      loadUsers();
    } catch (err) {
      setFormErrors([err?.response?.data?.message || 'שגיאה בשמירה']);
    } finally {
      setSaving(false);
    }
  };

  const setField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const typeLabel = { trainee: 'מתאמן', trainer: 'מאמן', admin: 'מנהל' };
  const typeTone = { admin: 'warning', trainer: 'success', trainee: 'neutral' };
  const rows = Array.isArray(users) ? users : [];

  const columns = [
    {
      key: 'name',
      label: 'שם',
      render: (u) => (
        <Flex align="center" gap={3}>
          <Flex w="36px" h="36px" flexShrink={0} borderRadius="full" bg="gf.mint" color="brand.400" align="center" justify="center" fontWeight="800" fontSize="sm">
            {(u.first_name || '?').charAt(0)}
          </Flex>
          <Text color="gf.text" fontWeight="700">{u.first_name} {u.last_name}</Text>
        </Flex>
      ),
    },
    { key: 'email', label: 'אימייל', render: (u) => <Text as="span" dir="ltr">{u.email}</Text> },
    { key: 'phone', label: 'טלפון', render: (u) => <Text as="span" dir="ltr">{u.phone_number || '—'}</Text> },
    { key: 'user_type', label: 'סוג משתמש', render: (u) => <StatusBadge tone={typeTone[u.user_type]}>{typeLabel[u.user_type] || u.user_type}</StatusBadge> },
    {
      key: 'actions',
      label: 'פעולות',
      render: (u) => (
        <Flex gap={2}>
          <Button {...outlineButton} {...smallButton} onClick={() => handleEdit(u)}><LuPencil aria-hidden="true" /> ערוך</Button>
          <Button {...outlineButton} {...smallButton} {...dangerOutline} onClick={() => setDeleting(u)}><LuTrash2 aria-hidden="true" /> מחק</Button>
        </Flex>
      ),
    },
  ];

  return (
    <PageShell
      title="ניהול משתמשים"
      subtitle={`${rows.length} משתמשים`}
      aside={<Button {...primaryButton} onClick={handleAdd}><LuUserPlus aria-hidden="true" /> הוסף משתמש חדש</Button>}
    >
      <Box mb={5}>
        <SegmentedTabs label="סינון לפי סוג משתמש" options={USER_TYPES} value={filter} onChange={setFilter} />
      </Box>

      {loading ? <LoadingState text="טוען..." /> : <DataTable columns={columns} rows={rows} caption="רשימת משתמשים" emptyText="לא נמצאו משתמשים." />}

      <FormDialog
        open={showModal}
        onClose={() => setShowModal(false)}
        title={editUser ? 'עריכת משתמש' : 'הוספת משתמש חדש'}
        submitLabel="שמור"
        onSubmit={handleSubmit}
        submitting={saving}
      >
        {formErrors.length > 0 && <FormAlert>{formErrors.join('\n')}</FormAlert>}
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
          <InputField label="שם פרטי" value={form.first_name} onChange={setField('first_name')} required />
          <InputField label="שם משפחה" value={form.last_name} onChange={setField('last_name')} required />
        </SimpleGrid>
        <InputField label="אימייל" type="email" dir="ltr" value={form.email} onChange={setField('email')} required />
        <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
          <InputField label="טלפון" type="tel" dir="ltr" value={form.phone_number || ''} onChange={setField('phone_number')} required />
          <SelectInputField label="סוג משתמש" value={form.user_type} onChange={setField('user_type')} required>
            <option value="">בחר סוג</option>
            <option value="trainee">מתאמן</option>
            <option value="trainer">מאמן</option>
            <option value="admin">מנהל</option>
          </SelectInputField>
        </SimpleGrid>

        {form.user_type === 'trainee' && (
          <SimpleGrid columns={{ base: 1, sm: 2 }} gap={4}>
            <InputField label="תאריך לידה" type="date" value={form.date_of_birth} onChange={setField('date_of_birth')} required />
            <SelectInputField label="מין" value={form.gender} onChange={setField('gender')} required>
              <option value="">בחר מין</option>
              <option value="male">זכר</option>
              <option value="female">נקבה</option>
              <option value="other">אחר</option>
            </SelectInputField>
          </SimpleGrid>
        )}

        {form.user_type === 'trainer' && (
          <InputField label="התמחות" value={form.specialization} onChange={setField('specialization')} required />
        )}

        {!editUser && (
          <InputField label="סיסמה" type="password" dir="ltr" autoComplete="new-password" value={form.password} onChange={setField('password')} required />
        )}
      </FormDialog>

      <FormDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="מחיקת משתמש"
        submitLabel="מחק"
        onSubmit={handleDelete}
        danger
      >
        <Text color="gf.soft">האם למחוק משתמש זה? ({deleting?.first_name} {deleting?.last_name})</Text>
      </FormDialog>
    </PageShell>
  );
}

export default UsersAdminPage;
