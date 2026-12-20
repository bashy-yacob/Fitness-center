// עיצוב תאריכים ושעות בעברית לתצוגה
export function formatClassTime(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleString('he-IL', {
        weekday: 'long', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit',
    });
}

export function formatHour(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
}

export function formatToday() {
    return new Date().toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });
}
