import React, { useCallback, useEffect, useState } from 'react';
import { Box, Flex, Text, Input, Checkbox, createToaster } from '@chakra-ui/react';
import apiService from '../../api/apiService';
import { classService } from '../../api/classService';
import { useAuth } from '../../hooks/useAuth';
import MessagesCenter from '../../components/messages/MessagesCenter';
import MessageDialog from '../../components/messages/MessageDialog';
import { TextAreaField, SelectField } from '../../components/messages/FormField';
import { fromBroadcast, fromReceived, fromSent } from '../../components/messages/normalizeMessages';
import { fieldStyles, labelStyles } from '../../components/ui/fieldStyles';
import PageToaster from '../../components/ui/PageToaster';

const toaster = createToaster({ placement: 'top', duration: 4000 });

const sendModes = [
  { key: 'private', label: 'הודעה פרטית' },
  { key: 'class', label: 'הודעה לחוג' },
];

export default function TrainerMessagesPage() {
  const [trainees, setTrainees] = useState([]);
  const [classes, setClasses] = useState([]);
  const [sentMessages, setSentMessages] = useState([]);
  const [receivedMessages, setReceivedMessages] = useState([]);
  const [broadcastMessages, setBroadcastMessages] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const { user } = useAuth();
  const trainerId = user?.id;

  // כתיבת הודעה חדשה
  const [composeOpen, setComposeOpen] = useState(false);
  const [sendType, setSendType] = useState('private');
  const [selectedTrainees, setSelectedTrainees] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [messageText, setMessageText] = useState('');
  const [search, setSearch] = useState('');
  const [sending, setSending] = useState(false);

  const loadMessages = useCallback(async () => {
    const [sent, received, broadcast] = await Promise.all([
      apiService.get(`/trainer/${trainerId}/messages/sent`).catch(() => []),
      apiService.get('/users/me/messages/received').catch(() => []),
      apiService.get('/broadcast-messages').catch(() => []),
    ]);
    setSentMessages(sent);
    setReceivedMessages(received);
    setBroadcastMessages(broadcast);
  }, [trainerId]);

  useEffect(() => {
    if (!trainerId) return;
    setLoadingData(true);
    Promise.all([
      apiService.get(`/trainer/${trainerId}/trainees`).catch(() => []),
      classService.getTrainerClasses(trainerId).catch(() => []),
      loadMessages(),
    ]).then(([traineesData, classesData]) => {
      setTrainees(traineesData);
      setClasses(classesData);
    }).catch(() => toaster.error({ title: 'שגיאה בטעינת נתונים' }))
      .finally(() => setLoadingData(false));
  }, [trainerId, loadMessages]);

  const handleSelectTrainee = (id) => {
    setSelectedTrainees((prev) =>
      prev.includes(id) ? prev.filter((tid) => tid !== id) : [...prev, id]
    );
  };

  const openCompose = () => {
    setSendType('private');
    setSelectedTrainees([]);
    setSelectedClass('');
    setMessageText('');
    setSearch('');
    setComposeOpen(true);
  };

  const handleSend = async () => {
    if (!messageText) return;
    setSending(true);
    try {
      if (sendType === 'private') {
        await apiService.post(`/trainer/${trainerId}/messages/send-batch`, {
          traineeIds: selectedTrainees,
          messageText,
        });
      } else {
        await apiService.post(`/trainer/${trainerId}/messages/send-class`, {
          classId: selectedClass,
          messageText,
        });
      }
      setComposeOpen(false);
      toaster.success({ title: 'ההודעה נשלחה בהצלחה!' });
      await loadMessages();
    } catch {
      toaster.error({ title: 'שגיאה בשליחת הודעה' });
    } finally {
      setSending(false);
    }
  };

  if (!trainerId) {
    return (
      <Flex justify="center" mt={10}>
        <Text color="red.300">יש להתחבר כמאמן כדי לצפות בעמוד זה.</Text>
      </Flex>
    );
  }

  const filteredTrainees = trainees.filter((t) =>
    `${t.first_name} ${t.last_name} ${t.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const tabs = [
    { key: 'received', label: 'התקבלו', messages: receivedMessages.map(fromReceived), emptyText: 'לא התקבלו הודעות.' },
    { key: 'broadcast', label: 'כלליות', messages: broadcastMessages.map(fromBroadcast), emptyText: 'לא נמצאו הודעות כלליות.' },
    { key: 'sent', label: 'נשלחו', messages: sentMessages.map(fromSent), emptyText: 'לא נשלחו הודעות.' },
  ];

  const canSend = messageText.trim() && (sendType === 'private' ? selectedTrainees.length > 0 : !!selectedClass);

  return (
    <>
      <MessagesCenter
        title="הודעות מאמן"
        subtitle="הודעות מהמתאמנים ומההנהלה, ושליחת הודעות למתאמנים ולחוגים"
        tabs={tabs}
        loading={loadingData}
        onCompose={openCompose}
      />

      <MessageDialog
        open={composeOpen}
        onClose={() => setComposeOpen(false)}
        title="הודעה חדשה"
        submitLabel="שליחת הודעה"
        onSubmit={handleSend}
        submitting={sending}
        submitDisabled={!canSend}
      >
        <Flex role="radiogroup" aria-label="סוג ההודעה" gap={1} bg="#1a1f20" borderRadius="14px" p={1}>
          {sendModes.map((mode) => {
            const active = sendType === mode.key;
            return (
              <Box
                as="button"
                type="button"
                role="radio"
                aria-checked={active}
                key={mode.key}
                onClick={() => setSendType(mode.key)}
                flex="1"
                h="40px"
                borderRadius="10px"
                border="none"
                bg={active ? 'brand.500' : 'transparent'}
                color={active ? '#08210f' : '#a9b2ae'}
                fontSize="sm"
                fontWeight="700"
                letterSpacing="normal"
                boxShadow="none"
                cursor="pointer"
                _hover={{ bg: active ? 'brand.500' : '#262d2f', color: active ? '#08210f' : '#f3f5f4' }}
                _focusVisible={{ outline: '2px solid', outlineColor: 'brand.400', outlineOffset: '2px' }}
              >
                {mode.label}
              </Box>
            );
          })}
        </Flex>

        {sendType === 'private' ? (
          <Box>
            <Text {...labelStyles}>בחר מתאמנים ({selectedTrainees.length} נבחרו)</Text>
            <Input
              type="text"
              aria-label="חיפוש מתאמן"
              placeholder="חפש מתאמן..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              {...fieldStyles}
              h="44px"
              mb={2}
            />
            <Box maxH="220px" overflowY="auto" bg="#1a1f20" border="1.5px solid #343b3d" borderRadius="12px" p={3}>
              {filteredTrainees.length === 0 ? (
                <Text color="#6f7a76" textAlign="center" py={3}>לא נמצאו מתאמנים.</Text>
              ) : (
                <Flex direction="column" gap={2}>
                  {filteredTrainees.map((t) => (
                    <Checkbox.Root
                      key={t.id}
                      checked={selectedTrainees.includes(t.id)}
                      onCheckedChange={() => handleSelectTrainee(t.id)}
                      colorPalette="brand"
                      p={2}
                      borderRadius="10px"
                      _hover={{ bg: '#22282a' }}
                    >
                      <Checkbox.HiddenInput />
                      <Checkbox.Control borderColor="#4a5452" />
                      <Checkbox.Label color="#f3f5f4" fontWeight="500">
                        {t.first_name} {t.last_name}{' '}
                        <Text as="span" color="#8a9591" fontSize="sm" fontWeight="400">({t.email})</Text>
                      </Checkbox.Label>
                    </Checkbox.Root>
                  ))}
                </Flex>
              )}
            </Box>
          </Box>
        ) : (
          <SelectField label="בחר חוג" value={selectedClass} onChange={setSelectedClass} required>
            <option value="">בחר חוג</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name} ({new Date(cls.start_time || cls.startTime).toLocaleString('he-IL')})
              </option>
            ))}
          </SelectField>
        )}

        <TextAreaField
          label="תוכן ההודעה"
          value={messageText}
          onChange={setMessageText}
          placeholder="הקלד כאן את תוכן ההודעה..."
          required
          rows={4}
        />
      </MessageDialog>

      <PageToaster toaster={toaster} />
    </>
  );
}
