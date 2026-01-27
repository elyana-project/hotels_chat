import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Wallet,
  Building2,
  FileText,
  Landmark,
  Users,
  Mail,
  Download,
  CheckCircle,
  History,
  Plus,
  MoveHorizontal,
} from "lucide-react";

interface PaymentHistoryItem {
  id: string;
  date: string;
  amount: number;
  currency: string;
  status: "success" | "pending" | "failed";
  method: "card" | "invoice";
}

const mockHistory: PaymentHistoryItem[] = [
  {
    id: "1",
    date: "2025-02-15",
    amount: 50000,
    currency: "RUB",
    status: "success",
    method: "invoice",
  },
  {
    id: "2",
    date: "2025-01-20",
    amount: 75000,
    currency: "RUB",
    status: "success",
    method: "invoice",
  },
];

export default function Billing() {
  const { t } = useTranslation();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "decimal",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount) + " ₽";
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">Платежи</h1>
          <p className="text-slate-500 text-sm md:text-base">
            Управляйте балансом и счетами вашей организации.
          </p>
        </div>
        <Button className="bg-wmt-orange hover:bg-wmt-orange/90 rounded-xl h-11 px-6 w-full sm:w-auto">
          <Plus className="h-4 w-4 mr-2" />
          Пополнить баланс
        </Button>
      </div>

      {/* Balance & Legal Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        {/* Balance Card */}
        <Card className="bg-white border border-slate-200 shadow-sm">
          <CardContent className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-wmt-orange/10 rounded-xl">
                <Wallet className="h-5 w-5 text-wmt-orange" />
              </div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Ваш баланс
              </span>
            </div>

            <div className="mb-4">
              <span className="text-5xl font-bold text-slate-900 tracking-tight">
                125 430 ₽
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
              <CheckCircle className="h-4 w-4" />
              <span>Активный счет</span>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center text-sm text-slate-400">
              <span>
                Лимит: <span className="text-slate-900 font-medium">∞</span>
              </span>
              <span>Обновлено: 25/01/2026</span>
            </div>
          </CardContent>
        </Card>

        {/* Legal Payments Card */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-900 text-white border-0 shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-xl" />
          <CardContent className="p-6 md:p-8 relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="h-6 w-6 text-orange-400" />
              <h3 className="text-xl font-bold">Оплата для юридических лиц</h3>
            </div>

            <p className="text-slate-300 mb-6 leading-relaxed text-sm md:text-base">
              Мы принимаем платежи от юридических лиц через банковский перевод.
              Для выставления счета и оформления закрывающих документов,
              пожалуйста, свяжитесь с нами.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex items-center sm:block gap-3 sm:gap-0">
                <FileText className="h-4 w-4 text-slate-300 mb-0 sm:mb-2 flex-shrink-0" />
                <span className="text-xs text-slate-200 font-medium">
                  Полный пакет документов
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex items-center sm:block gap-3 sm:gap-0">
                <Landmark className="h-4 w-4 text-slate-300 mb-0 sm:mb-2 flex-shrink-0" />
                <span className="text-xs text-slate-200 font-medium">
                  Банковский перевод
                </span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10 flex items-center sm:block gap-3 sm:gap-0">
                <Users className="h-4 w-4 text-slate-300 mb-0 sm:mb-2 flex-shrink-0" />
                <span className="text-xs text-slate-200 font-medium">
                  Персональный менеджер
                </span>
              </div>
            </div>

            <Button className="bg-wmt-orange hover:bg-wmt-orange/90 text-white rounded-xl h-11 px-6 w-full sm:w-auto">
              <Mail className="h-4 w-4 mr-2" />
              Связаться с менеджером
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Scroll Hint */}
      <div className="md:hidden flex items-center gap-2 text-xs text-slate-400 mb-2 px-1 animate-pulse">
        <MoveHorizontal className="h-4 w-4" />
        <span>Прокрутите таблицу для просмотра</span>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="px-4 md:px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base md:text-lg font-bold text-slate-900 flex items-center gap-2">
            <History className="h-5 w-5 text-slate-400" />
            История пополнений
          </h3>
          <Button variant="link" className="text-wmt-orange font-medium p-0 h-auto self-start sm:self-auto">
            Скачать акт сверки
          </Button>
        </div>

        <div className="overflow-x-auto">
          <Table className="min-w-[600px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-slate-100">
                <TableHead className="text-xs uppercase font-semibold text-slate-400 py-4 pl-6">
                  Дата
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400">
                  Сумма
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400">
                  Способ оплаты
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400">
                  Статус
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 pr-6">
                  Счет
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockHistory.map((payment) => (
                <TableRow key={payment.id} className="hover:bg-slate-50/50 border-b border-slate-100">
                  <TableCell className="py-4 pl-6 font-medium text-slate-900">
                    {formatDate(payment.date)}
                  </TableCell>
                  <TableCell className="font-bold text-slate-900 whitespace-nowrap">
                    {formatCurrency(payment.amount)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Landmark className="h-4 w-4 text-slate-400" />
                      <span>Счет на оплату</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
                      <CheckCircle className="h-3 w-3" />
                      Оплачено
                    </span>
                  </TableCell>
                  <TableCell className="pr-6">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-500 hover:text-blue-600"
                    >
                      <Download className="h-4 w-4 mr-1" />
                      PDF
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Gradient Overlay */}
        <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none md:hidden" />
      </div>
    </div>
  );
}
