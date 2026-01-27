import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Plus, Trash2, Copy, Key, MoveHorizontal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  fullKey?: string;
  created: string;
  requests: number;
  cost: string;
  status: "active" | "revoked";
}

const initialKeys: ApiKey[] = [
  {
    id: "1",
    name: "Development Key",
    prefix: "sk-test_...",
    created: "2025-11-25",
    requests: 25,
    cost: "0.15 ₽",
    status: "active",
  },
  {
    id: "2",
    name: "Production App",
    prefix: "sk-live_...",
    created: "2025-10-15",
    requests: 1200,
    cost: "5.00 ₽",
    status: "active",
  },
];

export default function ApiKeys() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [keys, setKeys] = useState<ApiKey[]>(initialKeys);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);
  const [newKeyName, setNewKeyName] = useState("");
  const [generatedKey, setGeneratedKey] = useState("");

  const handleCreateKey = () => {
    if (!newKeyName.trim()) return;

    const newKeyString = `sk-${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    const newKey: ApiKey = {
      id: Math.random().toString(36).substring(7),
      name: newKeyName,
      prefix: `${newKeyString.substring(0, 8)}...`,
      fullKey: newKeyString,
      created: new Date().toISOString().split("T")[0],
      requests: 0,
      cost: "0.00 ₽",
      status: "active",
    };

    setKeys([newKey, ...keys]);
    setGeneratedKey(newKeyString);
    setIsCreateModalOpen(false);
    setIsSuccessModalOpen(true);
    setNewKeyName("");
  };

  const handleDeleteKey = () => {
    if (selectedKeyId) {
      setKeys(keys.filter((k) => k.id !== selectedKeyId));
      setIsDeleteDialogOpen(false);
      setSelectedKeyId(null);
      toast({
        title: "Ключ удален",
        description: "API ключ был успешно отозван",
      });
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Скопировано",
      description: "Ключ скопирован в буфер обмена",
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Ключи API</h1>
          <p className="text-slate-500 text-sm md:text-base">
            Управляйте ключами доступа для интеграции с вашими приложениями.
          </p>
        </div>
        <Button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-wmt-orange hover:bg-wmt-orange/90 rounded-xl h-11 px-6 w-full sm:w-auto"
        >
          <Plus className="h-4 w-4 mr-2" />
          Создать новый ключ
        </Button>
      </div>

      {/* Mobile Scroll Hint */}
      <div className="md:hidden flex items-center gap-2 text-xs text-slate-400 mb-2 px-1 animate-pulse">
        <MoveHorizontal className="h-4 w-4" />
        <span>Прокрутите таблицу для просмотра</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-slate-100">
                <TableHead className="text-xs uppercase font-semibold text-slate-400 py-4 pl-6 min-w-[140px]">
                  Название ключа
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 min-w-[100px]">
                  Списания
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 min-w-[100px]">
                  Запросы
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 min-w-[100px]">
                  Статус
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 min-w-[120px]">
                  Создан
                </TableHead>
                <TableHead className="text-right pr-6 min-w-[100px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keys.map((key) => (
                <TableRow key={key.id} className="hover:bg-slate-50/50 border-b border-slate-100">
                  <TableCell className="py-5 pl-6">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-900 text-base">
                        {key.name}
                      </span>
                      <code className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded mt-1 w-fit font-mono">
                        {key.prefix}
                      </code>
                    </div>
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {key.cost}
                  </TableCell>
                  <TableCell className="text-slate-700">
                    {key.requests.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                      Active
                    </span>
                  </TableCell>
                  <TableCell className="text-slate-500">
                    {formatDate(key.created)}
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        onClick={() => navigate(`/requests?apiKey=${key.id}`)}
                        className="text-sm text-slate-500 hover:text-slate-900"
                      >
                        Подробнее
                      </button>
                      <button
                        className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                        onClick={() => {
                          setSelectedKeyId(key.id);
                          setIsDeleteDialogOpen(true);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Gradient Overlay */}
        <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none md:hidden" />
      </div>

      {/* Create Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="w-[calc(100vw-32px)] sm:max-w-md mx-4">
          <DialogHeader>
            <DialogTitle className="text-lg md:text-xl font-bold">
              Создать новый ключ
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <label className="text-sm font-medium text-slate-700 mb-2 block">
              Название ключа
            </label>
            <Input
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="Например: Development, Production App..."
              className="rounded-lg"
            />
          </div>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setIsCreateModalOpen(false)}
              className="w-full sm:w-auto"
            >
              Отмена
            </Button>
            <Button
              onClick={handleCreateKey}
              className="bg-slate-900 hover:bg-slate-800 w-full sm:w-auto"
            >
              Создать
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Modal */}
      <Dialog open={isSuccessModalOpen} onOpenChange={setIsSuccessModalOpen}>
        <DialogContent className="w-[calc(100vw-32px)] sm:max-w-md mx-4">
          <div className="text-center pt-2 md:pt-4">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <Key className="h-6 w-6 md:h-8 md:w-8" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">
              Ключ создан!
            </h2>
            <p className="text-slate-500 text-sm md:text-base mb-4 md:mb-6">
              Скопируйте ключ сейчас. Вы не сможете увидеть его снова.
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 md:p-4 flex items-center justify-between mb-4 md:mb-6 group">
              <code className="font-mono text-xs md:text-sm text-slate-800 font-semibold break-all mr-2 md:mr-4">
                {generatedKey}
              </code>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(generatedKey)}
                className="text-slate-400 hover:text-blue-600 flex-shrink-0"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>

            <Button
              onClick={() => setIsSuccessModalOpen(false)}
              className="w-full bg-slate-900 hover:bg-slate-800 h-11 md:h-12 rounded-xl"
            >
              Готово
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Отозвать ключ?</AlertDialogTitle>
            <AlertDialogDescription>
              Это действие необратимо. Все приложения, использующие этот ключ,
              потеряют доступ к API.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteKey}
              className="bg-red-600 hover:bg-red-700"
            >
              Отозвать
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
