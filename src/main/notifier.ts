import { Notification } from 'electron';

export function sendNotification(title: string, body: string): void {
  if (!Notification.isSupported()) return;
  new Notification({ title, body }).show();
}

export function sendTimerCompleteNotification(phase: string): void {
  const titles: Record<string, string> = {
    focus: 'Focus session complete!',
    shortBreak: 'Short break over!',
    longBreak: 'Long break over!',
  };
  const bodies: Record<string, string> = {
    focus: 'Time for a break.',
    shortBreak: 'Ready for another focus session?',
    longBreak: 'Ready for another focus session?',
  };
  sendNotification(titles[phase] || 'Timer done', bodies[phase] || '');
}
