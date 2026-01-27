import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

interface ContactModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactModal({ open, onOpenChange }: ContactModalProps) {
  const [contact, setContact] = useState('');
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact) {
      toast.error('Введите email или @username в Telegram');
      return;
    }
    toast.success('Спасибо! Мы свяжемся с вами в ближайшее время.');
    onOpenChange(false);
    setContact('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-32px)] max-w-[520px] rounded-2xl md:rounded-3xl p-4 md:p-8 bg-white mx-4">
        <DialogHeader>
          <DialogTitle className="text-2xl md:text-3xl font-semibold text-gray-900 mb-1">Получить доступ</DialogTitle>
        </DialogHeader>
        <p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8">Оставьте контакт — свяжемся в течение часа</p>
        <form onSubmit={onFormSubmit} className="w-full">
          <div className="flex flex-col gap-3 mb-3">
            <Input
              placeholder="Email или @username в Telegram"
              className="h-12 md:h-14 rounded-xl text-base flex-1 text-gray-900 placeholder:text-gray-400 bg-white border-gray-200"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
            <Button
              type="submit"
              className="h-12 md:h-14 px-6 md:px-8 text-base md:text-lg font-medium text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 transition-all w-full"
            >
              Получить доступ
            </Button>
          </div>

          <label className="flex items-start gap-3 cursor-pointer group">
            <Checkbox
              checked={agreed}
              onCheckedChange={(checked) => setAgreed(checked as boolean)}
              className="border-2 border-gray-300 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 mt-0.5"
            />
            <span className="text-gray-500 text-sm">
              Согласен с{' '}
              <a href="#" className="text-gray-700 underline hover:text-gray-900 transition-colors">
                политикой обработки данных
              </a>
            </span>
          </label>
        </form>

        <div className="flex items-center gap-4 my-4 md:my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-xs">или</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <Button
          variant="outline"
          onClick={() => {
            onOpenChange(false);
            navigate('/dashboard');
          }}
          className="w-full h-12 md:h-14 text-base md:text-lg font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
        >
          Смотреть демо
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
