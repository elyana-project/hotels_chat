import { useState } from "react";
import { useTranslation } from "react-i18next";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, RefreshCw, Eye, Copy, Check, X, AlertTriangle, Calendar, MoveHorizontal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface RequestLog {
  id: string;
  timestamp: string;
  model: string;
  endpoint: string;
  status: number;
  latency: number;
  ip: string;
  requestBody?: object;
  responseBody?: object;
}

// Generate mock requests
const generateMockRequests = (count: number): RequestLog[] => {
  const models = ["gpt-4", "gpt-3.5-turbo", "claude-2", "dall-e-3"];
  const endpoints = ["/v1/chat/completions", "/v1/models", "/v1/embeddings"];
  const statuses = [200, 200, 200, 201, 400, 500];

  return Array.from({ length: count }).map(() => ({
    id: `req_${Math.random().toString(36).substring(2, 10)}`,
    timestamp: new Date(
      Date.now() - Math.floor(Math.random() * 10000 * 60000)
    ).toISOString(),
    model: models[Math.floor(Math.random() * models.length)],
    endpoint: endpoints[Math.floor(Math.random() * endpoints.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    latency: Math.floor(Math.random() * 800) + 20,
    ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
    requestBody: {
      model: models[Math.floor(Math.random() * models.length)],
      messages: [{ role: "user", content: "Hello!" }],
    },
    responseBody: {
      id: "chatcmpl-123",
      object: "chat.completion",
      created: 1677652288,
      choices: [
        {
          index: 0,
          message: { role: "assistant", content: "Hi there!" },
          finish_reason: "stop",
        },
      ],
      usage: { prompt_tokens: 9, completion_tokens: 12, total_tokens: 21 },
    },
  })).sort(
    (a, b) => new Date(b.timestamp).valueOf() - new Date(a.timestamp).valueOf()
  );
};

const initialRequests = generateMockRequests(50);

// Status Badge Component
const StatusBadge = ({ status }: { status: number }) => {
  if (status >= 200 && status < 300) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-200">
        <Check className="h-3 w-3" />
        {status}
      </span>
    );
  } else if (status >= 400 && status < 500) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-700 border border-orange-200">
        <AlertTriangle className="h-3 w-3" />
        {status}
      </span>
    );
  } else if (status >= 500) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200">
        <X className="h-3 w-3" />
        {status}
      </span>
    );
  }
  return <span>{status}</span>;
};

export default function Requests() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [requests, setRequests] = useState<RequestLog[]>(initialRequests);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<RequestLog | null>(null);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setRequests(generateMockRequests(50));
      setLoading(false);
    }, 800);
  };

  const handleViewDetails = (record: RequestLog) => {
    setSelectedRequest(record);
    setIsModalOpen(true);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Скопировано",
      description: "Данные скопированы в буфер обмена",
    });
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return {
      time: date.toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
      date: date.toLocaleDateString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    };
  };

  const filteredRequests = requests.filter((req) => {
    const matchesSearch = req.endpoint
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "success" && req.status >= 200 && req.status < 300) ||
      (statusFilter === "error" && req.status >= 400);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-4 md:p-8 max-w-[1400px] mx-auto bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">
            История запросов
          </h1>
          <p className="text-slate-500 text-sm md:text-base">История вызовов API и логи ошибок.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-left sm:text-right">
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">
              Всего запросов
            </div>
            <div className="text-2xl font-mono font-bold text-slate-900">
              1,240,500
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRefresh}
            disabled={loading}
            className="h-10 w-10 rounded-full border border-slate-200"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-3 md:p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-3 md:gap-4 items-center mb-6">
        <div className="relative flex-1 min-w-full md:min-w-[200px] md:max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Поиск по эндпоинту..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="pl-9 border-slate-200 bg-white"
          />
        </div>

        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-36 border-slate-200 bg-white">
            <SelectValue placeholder="Все статусы" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все статусы</SelectItem>
            <SelectItem value="success">2xx Success</SelectItem>
            <SelectItem value="error">4xx/5xx Errors</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-full md:w-44 border-slate-200 bg-white">
            <SelectValue placeholder="Фильтр по API..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все ключи</SelectItem>
            <SelectItem value="dev">Development Key</SelectItem>
            <SelectItem value="prod">Production App</SelectItem>
          </SelectContent>
        </Select>

        <div className="hidden md:flex items-center gap-2 text-sm text-slate-400 border border-slate-200 rounded-lg px-3 py-2">
          <span>Начальная ...</span>
          <span>→</span>
          <span>Конечная д...</span>
          <Calendar className="h-4 w-4 ml-1" />
        </div>
      </div>

      {/* Mobile Scroll Hint */}
      <div className="md:hidden flex items-center gap-2 text-xs text-slate-400 mb-2 px-1 animate-pulse">
        <MoveHorizontal className="h-4 w-4" />
        <span>Прокрутите таблицу для просмотра</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="overflow-x-auto">
          <Table className="min-w-[800px]">
            <TableHeader>
              <TableRow className="hover:bg-transparent border-b border-slate-100">
                <TableHead className="text-xs uppercase font-semibold text-slate-400 py-4 pl-6 w-32">
                  Время
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400">
                  Эндпоинт
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 w-36">
                  Модель
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 w-28">
                  Статус
                </TableHead>
                <TableHead className="text-xs uppercase font-semibold text-slate-400 w-28">
                  Задержка
                </TableHead>
                <TableHead className="w-12 pr-6"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRequests.slice(0, 10).map((req) => {
                const { time, date } = formatTime(req.timestamp);
                return (
                  <TableRow key={req.id} className="hover:bg-slate-50/50 border-b border-slate-100">
                    <TableCell className="py-4 pl-6">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-900">{time}</span>
                        <span className="text-xs text-slate-400">{date}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-mono text-xs text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded w-fit mb-1 font-semibold">
                          POST
                        </span>
                        <span className="font-mono text-sm text-slate-700">
                          {req.endpoint}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-700">{req.model}</TableCell>
                    <TableCell>
                      <StatusBadge status={req.status} />
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-sm font-medium ${req.latency > 500 ? "text-wmt-orange" : "text-slate-600"
                          }`}
                      >
                        {req.latency} ms
                      </span>
                    </TableCell>
                    <TableCell className="pr-6">
                      <button
                        className="p-1.5 text-slate-400 hover:text-slate-700 transition-colors"
                        onClick={() => handleViewDetails(req)}
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Mobile Gradient Overlay */}
        <div className="absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none md:hidden" />
      </div>

      {/* Details Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="w-[calc(100vw-32px)] sm:max-w-3xl p-0 overflow-hidden mx-4 max-h-[90vh]">
          <div className="bg-slate-50 px-4 md:px-6 py-3 md:py-4 border-b border-slate-200 flex justify-between items-center">
            <div>
              <h3 className="text-base md:text-lg font-bold text-slate-900">
                Детали запроса
              </h3>
              <span className="text-xs text-slate-500 font-mono">
                {selectedRequest?.id}
              </span>
            </div>
            {selectedRequest && <StatusBadge status={selectedRequest.status} />}
          </div>

          <div className="p-4 md:p-6 overflow-y-auto">
            <Tabs defaultValue="request">
              <TabsList className="mb-4">
                <TabsTrigger value="request">Request Body</TabsTrigger>
                <TabsTrigger value="response">Response Body</TabsTrigger>
                <TabsTrigger value="meta">Metadata</TabsTrigger>
              </TabsList>

              <TabsContent value="request">
                <div className="relative group">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity bg-white shadow-sm z-10"
                    onClick={() =>
                      handleCopy(
                        JSON.stringify(selectedRequest?.requestBody, null, 2)
                      )
                    }
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <div className="bg-slate-900 rounded-xl p-3 md:p-4 overflow-auto max-h-[250px] md:max-h-[400px]">
                    <pre className="text-slate-300 font-mono text-xs leading-relaxed">
                      {selectedRequest?.requestBody
                        ? JSON.stringify(selectedRequest.requestBody, null, 2)
                        : "-"}
                    </pre>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="response">
                <div className="bg-slate-900 rounded-xl p-3 md:p-4 overflow-auto max-h-[250px] md:max-h-[400px]">
                  <pre className="text-slate-300 font-mono text-xs leading-relaxed">
                    {selectedRequest?.responseBody
                      ? JSON.stringify(selectedRequest.responseBody, null, 2)
                      : "-"}
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="meta">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="text-xs text-slate-500 uppercase font-bold mb-1">
                      IP Address
                    </div>
                    <div className="font-mono text-slate-900">
                      {selectedRequest?.ip}
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="text-xs text-slate-500 uppercase font-bold mb-1">
                      Latency
                    </div>
                    <div className="font-mono text-slate-900">
                      {selectedRequest?.latency} ms
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-6 flex justify-end">
              <Button
                variant="outline"
                onClick={() => setIsModalOpen(false)}
                className="rounded-xl px-6"
              >
                Закрыть
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
