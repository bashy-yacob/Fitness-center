import React, { useEffect, useState, useCallback } from 'react';
import { Button, createToaster } from '@chakra-ui/react';
import { LuPencil, LuTrash2 } from 'react-icons/lu';
import apiService from '../../api/apiService.js';
import { fetchAllOtherUsers } from '../../api/userService';
import MessagesCenter from '../../components/messages/MessagesCenter';
import MessageDialog from '../../components/messages/MessageDialog';
import { TextField, TextAreaField, SelectField } from '../../components/messages/FormField';
import { fromBroadcast, fromReceived, fromSent, userTypeLabel } from '../../components/messages/normalizeMessages';
import { outlineButton } from '../../components/ui/buttonStyles';
import PageToaster from '../../components/ui/PageToaster';

const toaster = createToaster({ placement: 'top', duration: 4000 });

const smallAction = { ...outlineButton, h: '40px', px: 4, fontSize: 'sm' };

const AdminMessagesPage = () => {
  const [broadcastMessages, setBroadcastMessages] = useState([]);
  const [sentPrivateMessages, setSentPrivateMessages] = useState([]);
  const [receivedMessages, setReceivedMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // כתיבת הודעה חדשה
  const [composeOpen, setComposeOpen] = useState(false);
  const [receiverId, setReceiverId] = useState('ALL');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [composeError, setComposeError] = useState('');

  // עריכה ומחיקה של הודעה כללית
  const [editing, setEditing] = useState(null);
  const [editSubject, setEditSubject] = useState('');
  const [editText, setEditText] = useState('');
  const [editLoading, setEditLoading] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [broadcast, sentPrivate, received] = await Promise.all([
        apiService.get('/broadcast-messages'),
        apiService.get('/messages/sent-private'),
        apiService.get('/users/me/messages/received'),
      ]);
      setBroadcastMessages(broadcast);
      setSentPrivateMessages(sentPrivate);
      setReceivedMessages(received);
    } catch {
      setError('שגיאה בטעינת הודעות');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
    fetchAllOtherUsers().then(setUsers).catch(() => setUsers([]));
  }, [fetchAll]);

  const openCompose = () => {
    setReceiverId('ALL');
    setSubject('');
    setContent('');
    setComposeError('');
    setComposeOpen(true);
  };

  const handleSend = async () => {
    setSending(true);
    setComposeError('');
    try {
      if (receiverId === 'ALL') {
        await apiService.post('/broadcast-messages', { subject, text: content });
        toaster.success({ title: 'הודעה כללית נשלחה בהצלחה' });
      } else {
        await apiService.post('/messages/private', { receiver_id: receiverId, content });
        toaster.success({ title: 'הודעה פרטית נשלחה בהצלחה' });
      }
      setComposeOpen(false);
      await fetchAll();
    } catch (err) {
      setComposeError(err.message || 'שגיאה בשליחת הודעה');
    } finally {
      setSending(false);
    }
  };

  const openEdit = (message) => {
    setEditing(message);
    setEditSubject(message.title);
    setEditText(message.editBody ?? message.body);
  };

  const handleSaveEdit = async () => {
    setEditLoading(true);
    try {
      await apiService.put(`/broadcast-messages/${editing.id}`, { subject: editSubject, text: editText });
      setEditing(null);
      toaster.success({ title: 'ההודעה עודכנה' });
      await fetchAll();
    } catch {
      toaster.error({ title: 'שגיאה בעדכון' });
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await apiService.delete(`/broadcast-messages/${deleting.id}`);
      setDeleting(null);
      toaster.success({ title: 'ההודעה נמחקה' });
      await fetchAll();
    } catch {
      toaster.error({ title: 'שגיאה במחיקה' });
    } finally {
      setDeleteLoading(false);
    }
  };

  const tabs = [
    { key: 'broadcast', label: 'כלליות', messages: broadcastMessages.map(fromBroadcast), emptyText: 'עדיין לא נשלחו הודעות כלליות.' },
    { key: 'received', label: 'התקבלו', messages: receivedMessages.map(fromReceived), emptyText: 'לא התקבלו הודעות.' },
    { key: 'sent', label: 'נשלחו', messages: sentPrivateMessages.map(fromSent), emptyText: 'עדיין לא נשלחו הודעות פרטיות.' },
  ];

  const isBroadcast = receiverId === 'ALL';

  return (
    <>
      <MessagesCenter
        title="הודעות מנהל"
        subtitle="הודעות כלליות לכל המשתמשים והודעות פרטיות"
        tabs={tabs}
        loading={loading}
        error={error}
        onCompose={openCompose}
        renderActions={(message) =>
          message.kind === 'broadcast' && (
            <>
              <Button {...smallAction} onClick={() => openEdit(message)}>
                <LuPencil aria-hidden="true" /> עריכה
              </Button>
              <Button
                {...smallAction}
                color="red.300"
                borderColor="red.400"
                _hover={{ bg: 'red.500', borderColor: 'red.500', color: 'white' }}
                onClick={() => setDeleting(message)}
              >
                <LuTrash2 aria-hidden="true" /> מחיקה
              </Button>
            </>
          )
        }
      />

      <MessageDialog
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="הודעה חדשה"
        submitLabel="שליחה"
        onSubmit={handleSend}
        submitting={sending}
        submitDisabled={!content.trim() || (isBroadcast && !subject.trim())}
        error={composeError}
      >
        <SelectField label="נמען" value={receiverId} onChange={setReceiverId} required>
          <option value="ALL">כולם (הודעה כללית)</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {[u.first_name, u.last_name].filter(Boolean).join(' ') || u.email} ({userTypeLabel(u.user_type)})
            </option>
          ))}
        </SelectField>
        {isBroadcast && (
          <TextField label="נושא" value={subject} onChange={setSubject} placeholder="נושא להודעה כללית" required />
        )}
        <TextAreaField label="תוכן ההודעה" value={content} onChange={setContent} required />
      </MessageDialog>

      <MessageDialog
        open={!!editing}
        onClose={() => setEditing(null)}
        title="עריכת הודעה כללית"
        submitLabel="שמירה"
        onSubmit={handleSaveEdit}
        submitting={editLoading}
        submitDisabled={!editSubject.trim()}
      >
        <TextField label="נושא" value={editSubject} onChange={setEditSubject} required />
        <TextAreaField label="תוכן ההודעה" value={editText} onChange={setEditText} />
      </MessageDialog>

      <MessageDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="מחיקת הודעה"
        submitLabel="מחיקה"
        onSubmit={handleDelete}
        submitting={deleteLoading}
        danger
      >
        האם למחוק את ההודעה "{deleting?.title}"? אי אפשר לבטל את הפעולה.
      </MessageDialog>

      <PageToaster toaster={toaster} />
    </>
  );
};

export default AdminMessagesPage;
