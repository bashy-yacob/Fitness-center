import React, { useEffect, useState } from 'react';
import { Box, Button, Flex, SimpleGrid, Text } from '@chakra-ui/react';
import { LuPencil, LuTrash2, LuCirclePlus } from 'react-icons/lu';
import { pricingPackageService } from '../../api/pricingPackageService.js';
import { LoadingState } from '../ui/Page';
import DataTable from '../ui/DataTable';
import FormDialog from '../ui/FormDialog';
import FormAlert from '../ui/FormAlert';
import { InputField } from '../ui/FormFields';
import { toaster } from '../ui/toaster';
import { primaryButton, outlineButton, dangerOutline } from '../ui/buttonStyles';

const smallButton = { h: '36px', px: 3, fontSize: 'sm' };
const emptyForm = { name: '', price: '', description: '', duration_days: '', max_classes_per_month: '' };

const formatPrice = (value) => `₪${Number(value || 0).toLocaleString('he-IL')}`;

// טבלת סוגי המנויים עם הוספה, עריכה ומחיקה (משמש גם בעמוד "סוגי מנויים" וגם בעמוד המשולב)
export default function PackagesPanel({ onCountChange }) {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitial, setModalInitial] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    pricingPackageService.fetchAllPackages()
      .then(setPackages)
      .catch(() => setPackages([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    onCountChange?.(packages.length);
  }, [packages.length, onCountChange]);

  function handleDeletePackage() {
    const id = deleting.id;
    pricingPackageService.deletePackage(id)
      .then(() => {
        setPackages(pkgs => pkgs.filter(pkg => pkg.id !== id));
        setDeleting(null);
        toaster.success({ title: 'המנוי נמחק' });
      })
      .catch(() => toaster.error({ title: 'שגיאה במחיקת מנוי' }));
  }

  function handleAddNew() {
    setModalInitial(null);
    setForm(emptyForm);
    setFormError('');
    setModalOpen(true);
  }

  function handleEditPackage(pkg) {
    const initial = {
      id: pkg.id,
      name: pkg.name || '',
      price: pkg.price || '',
      description: pkg.features ? pkg.features.join(', ') : (pkg.description || ''),
      duration_days: pkg.duration_days || '',
      max_classes_per_month: pkg.max_classes_per_month !== undefined && pkg.max_classes_per_month !== null ? pkg.max_classes_per_month : ''
    };
    setModalInitial(initial);
    setForm(initial);
    setFormError('');
    setModalOpen(true);
  }

  function handleModalSubmit() {
    const isEdit = !!modalInitial;
    if (isEdit && !modalInitial.id) {
      setFormError('שגיאה: לא נמצא מזהה מנוי לעריכה');
      return;
    }
    const payload = {
      name: form.name || '',
      price: form.price !== undefined && form.price !== '' ? Number(form.price) : 0,
      description: form.description || '',
      duration_days: form.duration_days !== undefined && form.duration_days !== '' ? Number(form.duration_days) : 0,
      max_classes_per_month:
        form.max_classes_per_month === undefined || form.max_classes_per_month === ''
          ? null
          : Number(form.max_classes_per_month)
    };
    setSaving(true);
    const req = isEdit ? pricingPackageService.updatePackage(modalInitial.id, payload) : pricingPackageService.createPackage(payload);
    req
      .then(data => {
        setModalOpen(false);
        if (!isEdit) {
          setPackages(pkgs => [...pkgs, { ...payload, id: data.id }]);
        } else {
          setPackages(pkgs => pkgs.map(p => p.id === modalInitial.id ? { ...p, ...payload } : p));
        }
        setModalInitial(null);
        toaster.success({ title: isEdit ? 'המנוי עודכן' : 'המנוי נוסף' });
      })
      .catch(e => setFormError(e.message || 'שגיאה בשמירת מנוי'))
      .finally(() => setSaving(false));
  }

  const setField = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));
  const formComplete = form.name && form.price !== '' && form.description && form.duration_days !== '';

  const columns = [
    { key: 'name', label: 'שם', render: (pkg) => <Text color="gf.text" fontWeight="700">{pkg.name}</Text> },
    { key: 'price', label: 'מחיר', render: (pkg) => <Text as="span" color="brand.400" fontWeight="800">{formatPrice(pkg.price)}</Text> },
    { key: 'description', label: 'תיאור', render: (pkg) => <Text maxW="320px" color="gf.soft">{pkg.features ? pkg.features.join(', ') : pkg.description}</Text> },
    { key: 'duration_days', label: 'משך (ימים)', render: (pkg) => pkg.duration_days ?? '' },
    { key: 'max_classes_per_month', label: 'מגבלת חוגים', render: (pkg) => pkg.max_classes_per_month ?? 'ללא הגבלה' },
    {
      key: 'actions',
      label: 'פעולות',
      render: (pkg) => (
        <Flex gap={2}>
          <Button {...outlineButton} {...smallButton} onClick={() => handleEditPackage(pkg)}><LuPencil aria-hidden="true" /> ערוך</Button>
          <Button {...outlineButton} {...smallButton} {...dangerOutline} onClick={() => setDeleting(pkg)}><LuTrash2 aria-hidden="true" /> מחק</Button>
        </Flex>
      ),
    },
  ];

  return (
    <Box>
      <Flex justify="flex-end" mb={4}>
        <Button {...primaryButton} onClick={handleAddNew}><LuCirclePlus aria-hidden="true" /> הוסף מנוי חדש</Button>
      </Flex>

      {loading ? <LoadingState text="טוען..." /> : <DataTable columns={columns} rows={packages} caption="סוגי מנויים" emptyText="עדיין אין סוגי מנויים." />}

      <FormDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalInitial ? 'עריכת מנוי' : 'הוספת מנוי חדש'}
        submitLabel={modalInitial ? 'עדכן' : 'הוסף'}
        onSubmit={handleModalSubmit}
        submitting={saving}
        submitDisabled={!formComplete}
      >
        {formError && <FormAlert>{formError}</FormAlert>}
        <InputField label="שם" value={form.name} onChange={setField('name')} required />
        <InputField label="תיאור (רשימה מופרדת בפסיקים)" value={form.description} onChange={setField('description')} required />
        <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4}>
          <InputField label="מחיר (₪)" type="number" min={0} value={form.price} onChange={setField('price')} required />
          <InputField label="משך (ימים)" type="number" min={1} value={form.duration_days} onChange={setField('duration_days')} required />
          <InputField label="מגבלת חוגים" type="number" min={0} value={form.max_classes_per_month} onChange={setField('max_classes_per_month')} helperText="ריק = ללא הגבלה" />
        </SimpleGrid>
      </FormDialog>

      <FormDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="מחיקת מנוי"
        submitLabel="מחק"
        onSubmit={handleDeletePackage}
        danger
      >
        <Text color="gf.soft">האם אתה בטוח שברצונך למחוק את המנוי {deleting?.name}?</Text>
      </FormDialog>
    </Box>
  );
}
