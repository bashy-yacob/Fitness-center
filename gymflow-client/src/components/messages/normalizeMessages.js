// המרת הודעות מהשרת למבנה אחיד שמסך ההודעות יודע להציג

const roleLabels = { admin: 'מנהל', trainer: 'מאמן', trainee: 'מתאמן' };

export function userTypeLabel(type) {
    return roleLabels[type] || '';
}

// הודעה כללית נשמרת כ"נושא\nתוכן"
export function fromBroadcast(msg) {
    const [subject, ...rest] = (msg.message_text || '').split('\n');
    const body = rest.join('\n').trim();
    return {
        key: `broadcast-${msg.id}`,
        id: msg.id,
        kind: 'broadcast',
        title: subject || 'הודעה כללית',
        counterpartLabel: 'מאת',
        counterpart: 'הנהלת GymFlow',
        // הודעה בלי שורת נושא נפרדת: מציגים את כל הטקסט גם כתוכן
        body: body || subject,
        editBody: body,
        date: msg.sent_at,
        raw: msg,
    };
}

export function fromReceived(msg) {
    const sender = msg.sender_name || msg.sender_email || 'משתמש';
    return {
        key: `in-${msg.id}`,
        id: msg.id,
        kind: msg.message_type === 'class_update' ? 'class' : 'private',
        title: sender,
        counterpartLabel: 'מאת',
        counterpart: sender,
        body: msg.message_text || '',
        date: msg.sent_at,
        raw: msg,
    };
}

export function fromSent(msg) {
    const receiver =
        msg.receiver_name ||
        [msg.first_name, msg.last_name].filter(Boolean).join(' ') ||
        msg.receiver_email ||
        msg.email ||
        'משתמש';
    return {
        key: `out-${msg.id}`,
        id: msg.id,
        kind: 'private',
        title: receiver,
        counterpartLabel: 'אל',
        counterpart: receiver,
        body: msg.message_text || '',
        date: msg.sent_at,
        raw: msg,
    };
}

export function formatMessageDate(date) {
    if (!date) return '';
    return new Date(date).toLocaleString('he-IL', {
        day: 'numeric', month: 'numeric', year: '2-digit', hour: '2-digit', minute: '2-digit',
    });
}
