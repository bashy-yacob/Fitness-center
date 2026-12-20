import React, { useCallback, useEffect, useState } from 'react';
import { createToaster } from '@chakra-ui/react';
import apiService from '../../api/apiService.js';
import { fetchAllOtherUsers } from '../../api/userService';
import MessagesCenter from '../../components/messages/MessagesCenter';
import MessageDialog from '../../components/messages/MessageDialog';
import { TextAreaField, SelectField } from '../../components/messages/FormField';
import { fromBroadcast, fromReceived, fromSent, userTypeLabel } from '../../components/messages/normalizeMessages';
import PageToaster from '../../components/ui/PageToaster';

const toaster = createToaster({ placement: 'top', duration: 4000 });

const TraineeMessagesPage = () => {
  const [receivedMessages, setReceivedMessages] = useState([]);
  const [broadcastMessages, setBroadcastMessages] = useState([]);
  const [sentPrivateMessages, setSentPrivateMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // כתיבת הודעה חדשה
  const [composeOpen, setComposeOpen] = useState(false);
  const [receiverId, setReceiverId] = useState('');
  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [composeError, setComposeError] = useState('');

  const fetchMessages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // "התקבלו" כולל גם הודעות פרטיות וגם הודעות שהמאמן שלח לחוג
      const [received, broadcast, sent] = await Promise.all([
        apiService.get('/users/me/messages/received'),
        apiService.get('/broadcast-messages'),
        apiService.get('/messages/sent-private'),
      ]);
      setReceivedMessages(received);
      setBroadcastMessages(broadcast);
      setSentPrivateMessages(sent);
    } catch {
      setError('שגיאה בטעינת הודעות');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
    fetchAllOtherUsers().then(setUsers).catch(() => setUsers([]));
  }, [fetchMessages]);

  const openCompose = () => {
    setReceiverId('');
    setContent('');
    setComposeError('');
    setComposeOpen(true);
  };

  const handleSend = async () => {
    setSending(true);
    setComposeError('');
    try {
      await apiService.post('/messages/private', { receiver_id: receiverId, content });
      setComposeOpen(false);
      toaster.success({ title: 'ההודעה נשלחה בהצלחה' });
      await fetchMessages();
    } catch (err) {
      setComposeError(err.message || 'שגיאה בשליחת הודעה');
    } finally {
      setSending(false);
    }
  };

  const tabs = [
    { key: 'broadcast', label: 'כלליות', messages: broadcastMessages.map(fromBroadcast), emptyText: 'לא נמצאו הודעות כלליות.' },
    { key: 'received', label: 'התקבלו', messages: receivedMessages.map(fromReceived), emptyText: 'לא התקבלו הודעות.' },
    { key: 'sent', label: 'נשלחו', messages: sentPrivateMessages.map(fromSent), emptyText: 'עדיין לא שלחת הודעות.' },
  ];

  return (
    <>
      <MessagesCenter
        title="ההודעות שלי"
        subtitle="הודעות מההנהלה ומהמאמנים, ושליחת הודעה פרטית"
        tabs={tabs}
        loading={loading}
        error={error}
        onCompose={openCompose}
      />

      <MessageDialog
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="הודעה פרטית חדשה"
        submitLabel="שליחה"
        onSubmit={handleSend}
        submitting={sending}
        submitDisabled={!receiverId || !content.trim()}
        error={composeError}
      >
        <SelectField label="נמען" value={receiverId} onChange={setReceiverId} required>
          <option value="">בחר נמען</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {[u.first_name, u.last_name].filter(Boolean).join(' ') || u.email} ({userTypeLabel(u.user_type)})
            </option>
          ))}
        </SelectField>
        <TextAreaField label="תוכן ההודעה" value={content} onChange={setContent} required />
      </MessageDialog>

      <PageToaster toaster={toaster} />
    </>
  );
};

export default TraineeMessagesPage;
