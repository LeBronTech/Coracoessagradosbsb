'use client';

import React, { useEffect, useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';

const STORAGE_ENABLED_KEY = 'csbsb_reminder_enabled';
const STORAGE_TIME_KEY = 'csbsb_reminder_time';
const STORAGE_LAST_SENT_KEY = 'csbsb_reminder_last_sent';

export function DailyReminder() {
  const { toast } = useToast();
  const [enabled, setEnabled] = useState(false);
  const [time, setTime] = useState('08:00');
  const [open, setOpen] = useState(false);
  const [showLabel, setShowLabel] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLabel(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const savedEnabled = localStorage.getItem(STORAGE_ENABLED_KEY) === 'true';
    const savedTime = localStorage.getItem(STORAGE_TIME_KEY) || '08:00';
    setEnabled(savedEnabled);
    setTime(savedTime);
  }, []);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !('Notification' in window)) return;

    const sendNotification = async () => {
      const title = 'Corações Sagrados - Hora da Oração';
      const options = {
        body: 'Lembrete diário: reserve um momento para rezar sua novena e conferir o Santo do Dia.',
        icon: '/favicon.ico',
      };
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.ready;
          if (reg && reg.showNotification) {
            await reg.showNotification(title, options);
            return;
          }
        }
      } catch {
        // Fallback para Notification API direta
      }
      new Notification(title, options);
    };

    const checkReminder = () => {
      if (Notification.permission !== 'granted') return;
      const now = new Date();
      const todayKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
      if (localStorage.getItem(STORAGE_LAST_SENT_KEY) === todayKey) return;

      const [targetH, targetM] = time.split(':').map(Number);
      if (now.getHours() > targetH || (now.getHours() === targetH && now.getMinutes() >= targetM)) {
        localStorage.setItem(STORAGE_LAST_SENT_KEY, todayKey);
        void sendNotification();
      }
    };

    checkReminder();
    const interval = setInterval(checkReminder, 15_000);
    return () => clearInterval(interval);
  }, [enabled, time]);

  const handleToggle = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      toast({
        title: 'Notificações não suportadas',
        description: 'Seu navegador não suporta notificações.',
        variant: 'destructive',
      });
      return;
    }

    if (enabled) {
      setEnabled(false);
      localStorage.setItem(STORAGE_ENABLED_KEY, 'false');
      toast({ title: 'Lembrete diário desativado' });
      return;
    }

    const permission =
      Notification.permission === 'granted'
        ? 'granted'
        : await Notification.requestPermission();

    if (permission !== 'granted') {
      toast({
        title: 'Permissão negada',
        description: 'Ative as notificações nas configurações do navegador para receber o lembrete.',
        variant: 'destructive',
      });
      return;
    }

    setEnabled(true);
    localStorage.setItem(STORAGE_ENABLED_KEY, 'true');
    localStorage.setItem(STORAGE_TIME_KEY, time);
    localStorage.removeItem(STORAGE_LAST_SENT_KEY);
    toast({
      title: 'Lembrete diário ativado',
      description: `Você será lembrado todos os dias às ${time}.`,
    });
  };

  const handleTimeChange = (newTime: string) => {
    setTime(newTime);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_TIME_KEY, newTime);
      localStorage.removeItem(STORAGE_LAST_SENT_KEY);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Lembrete diário de oração"
          title={enabled ? `Lembrete ativo (${time})` : 'Ativar lembrete diário'}
          className={`fixed bottom-4 right-4 z-40 flex items-center justify-center rounded-full bg-white/15 dark:bg-slate-900/15 backdrop-blur-md border border-white/25 text-stone-800 dark:text-white shadow-lg hover:bg-white/25 transition-all duration-300 ${
            showLabel ? 'gap-1.5 px-3.5 py-2.5 text-xs font-semibold' : 'p-3'
          }`}
        >
          {enabled ? <Bell className="h-4 w-4 shrink-0" /> : <BellOff className="h-4 w-4 shrink-0 opacity-80" />}
          {showLabel && (
            <span className="whitespace-nowrap">
              {enabled ? `Lembrete ${time}` : 'Lembrete'}
            </span>
          )}
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Lembrete Diário de Oração</DialogTitle>
          <DialogDescription>
            Receba uma notificação no navegador para lembrar de rezar sua novena e ver o Santo do Dia.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="reminder-time" className="text-sm font-medium">
              Horário do lembrete
            </label>
            <input
              id="reminder-time"
              type="time"
              value={time}
              onChange={(e) => handleTimeChange(e.target.value)}
              className="rounded-md border border-input bg-background px-3 py-1.5 text-sm"
            />
          </div>
          <Button onClick={handleToggle} className="w-full" variant={enabled ? 'outline' : 'default'}>
            {enabled ? 'Desativar lembrete' : 'Ativar lembrete diário'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
