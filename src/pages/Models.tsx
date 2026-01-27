import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import {
  Search,
  ArrowLeft,
  MessageSquare,
  Image,
  Video,
  Music,
  ChevronDown,
  Copy,
  LayoutGrid,
  Menu,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { AppHeader } from "@/components/layout/AppHeader";
import { ProviderLogo } from "@/components/ProviderLogo";
import { useIsMobile } from "@/hooks/use-mobile";
import wmtLogo from "@/assets/wmtai-logo.svg";

interface Model {
  id: string;
  name: string;
  provider: string;
  type: "text" | "image" | "video" | "audio";
  contextWindow: string;
  inputPrice: string;
  outputPrice: string;
  cachePrice?: string;
  description: string;
}

const models: Model[] = [
  // ============ TEXT-TO-TEXT MODELS ============
  // X-AI / Grok
  {
    id: "grok-4",
    name: "Grok 4",
    provider: "xAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "357,18",
    outputPrice: "1 785,89",
    description: "Флагманская модель от xAI.",
  },
  {
    id: "grok-4-fast-reasoning",
    name: "Grok 4 Fast Reasoning",
    provider: "xAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "23,81",
    outputPrice: "59,53",
    description: "Быстрая версия Grok 4 с reasoning.",
  },
  {
    id: "grok-4-fast-non-reasoning",
    name: "Grok 4 Fast Non-Reasoning",
    provider: "xAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "23,81",
    outputPrice: "59,53",
    description: "Быстрая версия Grok 4 без reasoning.",
  },
  // Anthropic / Claude
  {
    id: "claude-4-5-haiku",
    name: "Claude 4.5 Haiku",
    provider: "Anthropic",
    type: "text",
    contextWindow: "200K",
    inputPrice: "119,06",
    outputPrice: "595,30",
    description: "Быстрая и экономичная модель Claude 4.5.",
  },
  {
    id: "claude-4-5-sonnet",
    name: "Claude 4.5 Sonnet",
    provider: "Anthropic",
    type: "text",
    contextWindow: "200K",
    inputPrice: "357,18",
    outputPrice: "1 785,89",
    description: "Сбалансированная модель Claude 4.5.",
  },
  {
    id: "claude-sonnet-4",
    name: "Claude Sonnet 4",
    provider: "Anthropic",
    type: "text",
    contextWindow: "200K",
    inputPrice: "357,18",
    outputPrice: "1 785,89",
    description: "Основная версия Claude Sonnet 4.",
  },
  {
    id: "claude-opus-4.1",
    name: "Claude Opus 4.1",
    provider: "Anthropic",
    type: "text",
    contextWindow: "200K",
    inputPrice: "3 976,58",
    outputPrice: "19 561,43",
    description: "Самая мощная модель Claude с версией 4.1.",
  },
  {
    id: "claude-opus-4",
    name: "Claude Opus 4",
    provider: "Anthropic",
    type: "text",
    contextWindow: "200K",
    inputPrice: "1 785,89",
    outputPrice: "8 929,44",
    description: "Мощная модель Claude Opus.",
  },
  {
    id: "claude-3.7-sonnet",
    name: "Claude 3.7 Sonnet",
    provider: "Anthropic",
    type: "text",
    contextWindow: "200K",
    inputPrice: "357,18",
    outputPrice: "1 785,89",
    description: "Улучшенная версия Claude 3 Sonnet.",
  },
  {
    id: "claude-3-5-haiku",
    name: "Claude 3.5 Haiku",
    provider: "Anthropic",
    type: "text",
    contextWindow: "200K",
    inputPrice: "261,93",
    outputPrice: "1 321,56",
    description: "Быстрая модель Claude 3.5.",
  },
  // OpenAI GPT-5
  {
    id: "gpt-5-nano",
    name: "GPT-5 Nano",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "5,95",
    outputPrice: "47,62",
    description: "Самая компактная и быстрая модель GPT-5.",
  },
  {
    id: "gpt-5-mini",
    name: "GPT-5 Mini",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "29,76",
    outputPrice: "238,12",
    description: "Компактная версия GPT-5.",
  },
  {
    id: "gpt-5",
    name: "GPT-5",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "148,82",
    outputPrice: "1 190,59",
    description: "Флагманская модель OpenAI GPT-5.",
  },
  {
    id: "gpt-5-chat",
    name: "GPT-5 Chat",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "35,72",
    outputPrice: "2 357,37",
    description: "Оптимизированная для чата версия GPT-5.",
  },
  // OpenAI GPT-4.1
  {
    id: "gpt-4.1-nano",
    name: "GPT-4.1 Nano",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "11,91",
    outputPrice: "107,15",
    description: "Компактная версия GPT-4.1.",
  },
  {
    id: "gpt-4.1-mini",
    name: "GPT-4.1 Mini",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "47,62",
    outputPrice: "392,90",
    description: "Уменьшенная версия GPT-4.1.",
  },
  {
    id: "gpt-4.1",
    name: "GPT-4.1",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "261,93",
    outputPrice: "1 904,95",
    description: "Улучшенная версия GPT-4.",
  },
  // OpenAI GPT-4o
  {
    id: "gpt-4o-mini",
    name: "GPT-4o Mini",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "23,81",
    outputPrice: "154,78",
    description: "Компактная версия GPT-4o.",
  },
  {
    id: "gpt-4o-mini-search-preview",
    name: "GPT-4o Mini Search Preview",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "23,81",
    outputPrice: "154,78",
    description: "GPT-4o Mini с функцией поиска.",
  },
  {
    id: "gpt-4o-search-review",
    name: "GPT-4o Search Review",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "297,65",
    outputPrice: "1 190,59",
    description: "GPT-4o с продвинутым поиском.",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "333,37",
    outputPrice: "2 357,37",
    description: "Оптимизированная версия GPT-4.",
  },
  // OpenAI GPT-3.5 & o3
  {
    id: "gpt-3.5-turbo",
    name: "GPT-3.5 Turbo",
    provider: "OpenAI",
    type: "text",
    contextWindow: "16K",
    inputPrice: "130,97",
    outputPrice: "369,08",
    description: "Быстрая и экономичная модель GPT-3.5.",
  },
  {
    id: "o3",
    name: "o3",
    provider: "OpenAI",
    type: "text",
    contextWindow: "128K",
    inputPrice: "238,12",
    outputPrice: "952,47",
    description: "Модель OpenAI o3 с продвинутым рассуждением.",
  },
  // Google Gemini
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    type: "text",
    contextWindow: "1M",
    inputPrice: "148,82",
    outputPrice: "1 190,59",
    description: "Топовая модель Google Gemini.",
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    type: "text",
    contextWindow: "1M",
    inputPrice: "35,72",
    outputPrice: "297,65",
    description: "Быстрая версия Gemini 2.5.",
  },
  // DeepSeek
  {
    id: "deepseek-r1-0528",
    name: "DeepSeek R1-0528",
    provider: "DeepSeek",
    type: "text",
    contextWindow: "64K",
    inputPrice: "130,97",
    outputPrice: "583,39",
    description: "Модель DeepSeek R1 версии 0528.",
  },
  {
    id: "deepseek-chat-v3",
    name: "DeepSeek Chat V3",
    provider: "DeepSeek",
    type: "text",
    contextWindow: "64K",
    inputPrice: "71,44",
    outputPrice: "297,65",
    description: "Чат-модель DeepSeek V3.",
  },
  {
    id: "deepseek-chat-v3-0324",
    name: "DeepSeek Chat V3-0324",
    provider: "DeepSeek",
    type: "text",
    contextWindow: "64K",
    inputPrice: "71,44",
    outputPrice: "297,65",
    description: "Чат-модель DeepSeek V3 версии 0324.",
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek R1",
    provider: "DeepSeek",
    type: "text",
    contextWindow: "64K",
    inputPrice: "142,87",
    outputPrice: "583,39",
    description: "Основная модель DeepSeek R1.",
  },
  {
    id: "deepseek-r1-fast",
    name: "DeepSeek R1 Fast",
    provider: "DeepSeek",
    type: "text",
    contextWindow: "64K",
    inputPrice: "1 321,56",
    outputPrice: "1 821,61",
    description: "Быстрая версия DeepSeek R1.",
  },
  {
    id: "deepseek-chat",
    name: "DeepSeek Chat",
    provider: "DeepSeek",
    type: "text",
    contextWindow: "64K",
    inputPrice: "35,72",
    outputPrice: "71,44",
    description: "Базовая чат-модель DeepSeek.",
  },

  // ============ TEXT-TO-IMAGE MODELS ============
  {
    id: "dall-e-3",
    name: "DALL-E 3",
    provider: "OpenAI",
    type: "image",
    contextWindow: "-",
    inputPrice: "4 000,00",
    outputPrice: "-",
    description: "Продвинутая модель генерации изображений от OpenAI. Высокое качество, детализация и точное следование промптам.",
  },
  {
    id: "dall-e-2",
    name: "DALL-E 2",
    provider: "OpenAI",
    type: "image",
    contextWindow: "-",
    inputPrice: "2 000,00",
    outputPrice: "-",
    description: "Предыдущее поколение DALL-E. Быстрая и экономичная генерация изображений.",
  },
  {
    id: "midjourney-v6",
    name: "Midjourney V6",
    provider: "Midjourney",
    type: "image",
    contextWindow: "-",
    inputPrice: "5 000,00",
    outputPrice: "-",
    description: "Топовая модель Midjourney для создания художественных изображений с высокой детализацией.",
  },
  {
    id: "stable-diffusion-xl",
    name: "Stable Diffusion XL",
    provider: "Stability AI",
    type: "image",
    contextWindow: "-",
    inputPrice: "800,00",
    outputPrice: "-",
    description: "Открытая модель для генерации изображений высокого разрешения.",
  },
  {
    id: "stable-diffusion-3",
    name: "Stable Diffusion 3",
    provider: "Stability AI",
    type: "image",
    contextWindow: "-",
    inputPrice: "1 500,00",
    outputPrice: "-",
    description: "Новейшая версия Stable Diffusion с улучшенным качеством и пониманием текста.",
  },
  {
    id: "flux-1-pro",
    name: "FLUX.1 Pro",
    provider: "Black Forest Labs",
    type: "image",
    contextWindow: "-",
    inputPrice: "3 000,00",
    outputPrice: "-",
    description: "Профессиональная модель генерации изображений с высоким качеством и скоростью.",
  },
  {
    id: "flux-1-dev",
    name: "FLUX.1 Dev",
    provider: "Black Forest Labs",
    type: "image",
    contextWindow: "-",
    inputPrice: "1 200,00",
    outputPrice: "-",
    description: "Версия FLUX для разработчиков с открытыми весами.",
  },
  {
    id: "imagen-3",
    name: "Imagen 3",
    provider: "Google",
    type: "image",
    contextWindow: "-",
    inputPrice: "2 500,00",
    outputPrice: "-",
    description: "Модель Google для генерации фотореалистичных изображений.",
  },

  // ============ TEXT-TO-VIDEO MODELS ============
  {
    id: "sora",
    name: "Sora",
    provider: "OpenAI",
    type: "video",
    contextWindow: "-",
    inputPrice: "15 000,00",
    outputPrice: "-",
    description: "Революционная модель OpenAI для генерации реалистичных видео по текстовому описанию.",
  },
  {
    id: "runway-gen3",
    name: "Runway Gen-3 Alpha",
    provider: "Runway",
    type: "video",
    contextWindow: "-",
    inputPrice: "10 000,00",
    outputPrice: "-",
    description: "Продвинутая модель для генерации и редактирования видео с высоким качеством.",
  },
  {
    id: "pika-labs",
    name: "Pika 1.5",
    provider: "Pika Labs",
    type: "video",
    contextWindow: "-",
    inputPrice: "5 000,00",
    outputPrice: "-",
    description: "Модель для создания коротких видеоклипов с плавной анимацией.",
  },
  {
    id: "kling-ai",
    name: "Kling AI",
    provider: "Kuaishou",
    type: "video",
    contextWindow: "-",
    inputPrice: "8 000,00",
    outputPrice: "-",
    description: "Китайская модель генерации видео с высоким разрешением и длительностью до 2 минут.",
  },
  {
    id: "dream-machine",
    name: "Dream Machine",
    provider: "Luma AI",
    type: "video",
    contextWindow: "-",
    inputPrice: "6 000,00",
    outputPrice: "-",
    description: "Модель Luma AI для создания кинематографичных видео с высокой детализацией.",
  },
  {
    id: "stable-video-diffusion",
    name: "Stable Video Diffusion",
    provider: "Stability AI",
    type: "video",
    contextWindow: "-",
    inputPrice: "3 000,00",
    outputPrice: "-",
    description: "Открытая модель для генерации видео на основе изображений или текста.",
  },

  // ============ TEXT-TO-AUDIO MODELS ============
  {
    id: "whisper-large-v3",
    name: "Whisper Large V3",
    provider: "OpenAI",
    type: "audio",
    contextWindow: "-",
    inputPrice: "600,00",
    outputPrice: "-",
    description: "Модель распознавания и транскрибации речи с поддержкой множества языков.",
  },
  {
    id: "tts-1-hd",
    name: "TTS-1 HD",
    provider: "OpenAI",
    type: "audio",
    contextWindow: "-",
    inputPrice: "3 000,00",
    outputPrice: "-",
    description: "Высококачественная модель синтеза речи с естественным звучанием.",
  },
  {
    id: "tts-1",
    name: "TTS-1",
    provider: "OpenAI",
    type: "audio",
    contextWindow: "-",
    inputPrice: "1 500,00",
    outputPrice: "-",
    description: "Быстрая модель синтеза речи для реального времени.",
  },
  {
    id: "elevenlabs-multilingual",
    name: "ElevenLabs Multilingual V2",
    provider: "ElevenLabs",
    type: "audio",
    contextWindow: "-",
    inputPrice: "2 400,00",
    outputPrice: "-",
    description: "Мультиязычная модель синтеза речи с клонированием голоса.",
  },
  {
    id: "elevenlabs-turbo",
    name: "ElevenLabs Turbo V2.5",
    provider: "ElevenLabs",
    type: "audio",
    contextWindow: "-",
    inputPrice: "1 800,00",
    outputPrice: "-",
    description: "Быстрая модель для синтеза речи в реальном времени.",
  },
  {
    id: "suno-v4",
    name: "Suno V4",
    provider: "Suno",
    type: "audio",
    contextWindow: "-",
    inputPrice: "5 000,00",
    outputPrice: "-",
    description: "Генерация музыки и песен по текстовому описанию с вокалом.",
  },
  {
    id: "musicgen-large",
    name: "MusicGen Large",
    provider: "Meta AI",
    type: "audio",
    contextWindow: "-",
    inputPrice: "2 000,00",
    outputPrice: "-",
    description: "Открытая модель Meta для генерации музыкальных композиций.",
  },
  {
    id: "bark",
    name: "Bark",
    provider: "Suno",
    type: "audio",
    contextWindow: "-",
    inputPrice: "800,00",
    outputPrice: "-",
    description: "Генерация речи с эмоциями, звуковыми эффектами и музыкой.",
  },
];

const providers = [
  "Anthropic",
  "Black Forest Labs",
  "DeepSeek",
  "ElevenLabs",
  "Google",
  "Kuaishou",
  "Luma AI",
  "Meta AI",
  "Midjourney",
  "OpenAI",
  "Pika Labs",
  "Runway",
  "Stability AI",
  "Suno",
  "xAI",
];

const typeLabels: Record<Model["type"], string> = {
  text: "Текст > Текст",
  image: "Текст > Фото",
  video: "Текст > Видео",
  audio: "Текст > Аудио",
};

const typeFilters = [
  { key: "all", label: "Все модели", icon: LayoutGrid },
  { key: "text", label: "Текст > Текст", icon: MessageSquare },
  { key: "image", label: "Текст > Фото", icon: Image },
  { key: "video", label: "Текст > Видео", icon: Video },
  { key: "audio", label: "Текст > Аудио", icon: Music },
];

const codeExamples = {
  Python: `from openai import OpenAI

client = OpenAI(
    api_key="sk-wmt...",
    base_url="https://api.wmt.ai/v1"
)

response = client.chat.completions.create(
    model="gpt-4-turbo",
    messages=[
        {"role": "user", "content": "Hello!"}
    ]
)

print(response.choices[0].message.content)`,
  "Node.js": `import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: 'sk-wmt...',
    baseURL: 'https://api.wmt.ai/v1'
});

const response = await client.chat.completions.create({
    model: 'gpt-4-turbo',
    messages: [{ role: 'user', content: 'Hello!' }]
});

console.log(response.choices[0].message.content);`,
  Curl: `curl https://api.wmt.ai/v1/chat/completions \\
  -H "Authorization: Bearer sk-wmt..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4-turbo",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
  Go: `package main

import (
    "github.com/sashabaranov/go-openai"
)

func main() {
    config := openai.DefaultConfig("sk-wmt...")
    config.BaseURL = "https://api.wmt.ai/v1"
    client := openai.NewClientWithConfig(config)
    
    resp, _ := client.CreateChatCompletion(
        context.Background(),
        openai.ChatCompletionRequest{
            Model: "gpt-4-turbo",
            Messages: []openai.ChatCompletionMessage{
                {Role: "user", Content: "Hello!"},
            },
        },
    )
    fmt.Println(resp.Choices[0].Message.Content)
}`,
};

// Filter sidebar content component (reused in both desktop and mobile)
function FilterContent({
  activeFilter,
  setActiveFilter,
  showAllProviders,
  setShowAllProviders,
  contextRange,
  setContextRange,
  onClose,
}: {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  showAllProviders: boolean;
  setShowAllProviders: (show: boolean) => void;
  contextRange: number[];
  setContextRange: (range: number[]) => void;
  onClose?: () => void;
}) {
  return (
    <div className="flex-1 overflow-y-auto py-4 px-4">
      {/* My Page Link + Type Filters */}
      <div className="space-y-1 mb-6">
        <Link
          to="/dashboard"
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600"
          onClick={onClose}
        >
          <ArrowLeft className="h-5 w-5" />
          Моя страница
        </Link>
        {typeFilters.map((filter) => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              onClick={() => {
                setActiveFilter(filter.key);
                onClose?.();
              }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium ${isActive
                ? "bg-wmt-orange/10 text-wmt-orange"
                : "text-slate-600"
                }`}
            >
              {Icon && <Icon className="h-5 w-5" />}
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Providers */}
      <div className="mb-6">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Провайдеры
        </h4>
        <div className="space-y-2">
          {(showAllProviders ? providers : providers.slice(0, 5)).map(
            (provider) => (
              <label
                key={provider}
                className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer"
              >
                <Checkbox className="h-4 w-4" />
                {provider}
              </label>
            )
          )}
        </div>
        <button
          onClick={() => setShowAllProviders(!showAllProviders)}
          className="text-xs text-slate-500 mt-2 flex items-center gap-1"
        >
          <ChevronDown
            className={`h-3 w-3 transition-transform ${showAllProviders ? "rotate-180" : ""
              }`}
          />
          Показать все (12)
        </button>
      </div>

      {/* Context Window Slider */}
      <div>
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Контекстное окно
        </h4>
        <Slider
          value={contextRange}
          onValueChange={setContextRange}
          min={0}
          max={200}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-2">
          <span>0k</span>
          <span>200k</span>
        </div>
      </div>
    </div>
  );
}

export default function Models() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModel, setSelectedModel] = useState<Model | null>(models[0]);
  const [contextRange, setContextRange] = useState([0, 200]);
  const [showAllProviders, setShowAllProviders] = useState(false);
  const [codeTab, setCodeTab] = useState("Python");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const filteredModels = models.filter((model) => {
    const matchesFilter = activeFilter === "all" || model.type === activeFilter;
    const matchesSearch =
      model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      model.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Скопировано",
      description: "Код скопирован в буфер обмена",
    });
  };

  const handleSelectModel = (model: Model) => {
    setSelectedModel(model);
    if (isMobile) {
      setDetailsOpen(true);
    }
  };

  // Model details content (reused)
  const ModelDetailsContent = () => (
    <div className="max-w-full">
      {/* Model Header */}
      <div className="flex items-start gap-4 mb-6 pr-8 md:pr-0">
        <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden">
          <ProviderLogo provider={selectedModel!.provider} size="lg" />
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl md:text-2xl font-bold text-slate-900 mb-1 truncate">
            {selectedModel!.name}
          </h1>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>{selectedModel!.provider}</span>
            <span>•</span>
            <span>{typeLabels[selectedModel!.type]}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="mb-8">
        <TabsList className="bg-transparent p-0 h-auto gap-2">
          <TabsTrigger
            value="overview"
            className="px-5 py-2.5 rounded-xl text-sm font-medium data-[state=active]:bg-wmt-orange/10 data-[state=active]:text-wmt-orange data-[state=inactive]:text-slate-500 data-[state=inactive]:bg-transparent shadow-none"
          >
            Обзор
          </TabsTrigger>
          <TabsTrigger
            value="test"
            className="px-5 py-2.5 rounded-xl text-sm font-medium data-[state=active]:bg-wmt-orange/10 data-[state=active]:text-wmt-orange data-[state=inactive]:text-slate-500 data-[state=inactive]:bg-transparent shadow-none"
          >
            Тест
          </TabsTrigger>
        </TabsList>

        {/* Divider after tabs */}
        <div className="border-t border-slate-200 mt-4" />

        <TabsContent value="overview" className="mt-6">
          <p className="text-slate-600 mb-8">{selectedModel!.description}</p>

          {/* Pricing */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8 border-b border-slate-200">
            <div>
              <div className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Цена (вход)
              </div>
              <div className="text-lg md:text-xl font-bold text-slate-900">
                {selectedModel!.inputPrice} ₽
                <span className="text-sm font-normal text-slate-400">
                  /1M
                </span>
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Цена (выход)
              </div>
              <div className="text-lg md:text-xl font-bold text-slate-900">
                {selectedModel!.outputPrice} ₽
                <span className="text-sm font-normal text-slate-400">
                  /1M
                </span>
              </div>
            </div>
            {selectedModel!.cachePrice && (
              <div>
                <div className="text-xs text-slate-500 uppercase font-semibold mb-1">
                  Кэш чтение
                </div>
                <div className="text-lg md:text-xl font-bold text-slate-900">
                  {selectedModel!.cachePrice} ₽
                  <span className="text-sm font-normal text-slate-400">
                    /1M
                  </span>
                </div>
              </div>
            )}
            <div>
              <div className="text-xs text-slate-500 uppercase font-semibold mb-1">
                Контекстное окно
              </div>
              <div className="text-lg md:text-xl font-bold text-slate-900">
                {selectedModel!.contextWindow}
              </div>
            </div>
          </div>

          {/* Code Example */}
          <div className="pt-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
              <h3 className="text-lg font-semibold text-slate-900">
                Пример интеграции
              </h3>
              <div className="flex items-center gap-2 overflow-x-auto">
                <div className="flex bg-slate-100 rounded-lg p-1 flex-shrink-0">
                  {Object.keys(codeExamples).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setCodeTab(lang)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${codeTab === lang
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-700"
                        }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    handleCopy(codeExamples[codeTab as keyof typeof codeExamples])
                  }
                  className="flex-shrink-0"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  <span className="hidden sm:inline">Копировать</span>
                </Button>
              </div>
            </div>

            <div className="bg-slate-900 rounded-xl p-4 overflow-auto">
              <pre className="text-sm font-mono">
                <code className="text-slate-300">
                  {codeExamples[codeTab as keyof typeof codeExamples]
                    .split("\n")
                    .map((line, i) => (
                      <div key={i} className="flex">
                        <span className="text-slate-600 w-8 flex-shrink-0 select-none">
                          {i + 1}
                        </span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: line
                              .replace(
                                /(from|import|const|let|var|func|package|def|return|await)/g,
                                '<span class="text-purple-400">$1</span>'
                              )
                              .replace(
                                /(".*?"|'.*?'|`.*?`)/g,
                                '<span class="text-green-400">$1</span>'
                              )
                              .replace(
                                /(OpenAI|client|response|config)/g,
                                '<span class="text-blue-400">$1</span>'
                              ),
                          }}
                        />
                      </div>
                    ))}
                </code>
              </pre>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="test" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <p className="text-slate-500">
                Интерактивное тестирование модели будет доступно в ближайшее время.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pl-0 md:pl-[240px]">
        <header className="h-16 border-b border-slate-100 bg-white sticky top-0 z-30">
          <div className="flex h-full items-center justify-between px-4">
            {/* Mobile: Menu button */}
            <div className="md:hidden flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setFiltersOpen(true)}
                className="h-10 w-10"
              >
                <Menu className="h-5 w-5 text-slate-600" />
              </Button>
            </div>

            {/* Search on mobile */}
            <div className="flex-1 md:hidden px-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300" />
                <Input
                  placeholder="Поиск..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-slate-50 border-0 text-slate-900 text-sm placeholder:text-slate-400 focus-visible:ring-1 h-9"
                />
              </div>
            </div>

            {/* Filter button on mobile */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setFiltersOpen(true)}
                className="h-10 w-10"
              >
                <SlidersHorizontal className="h-5 w-5 text-slate-600" />
              </Button>
            </div>

            {/* Desktop Navigation - from AppHeader */}
            <nav className="hidden md:flex items-center gap-8 ml-[26px]">
              <Button
                className="text-sm font-medium text-white bg-wmt-orange rounded-full px-4 py-1.5 h-auto hover:brightness-110 hover:shadow-md transition-all"
              >
                Демо
              </Button>
              <Link
                to="/models"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Цены
              </Link>
              <a
                href="https://wmt-ai.ru/"
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                О нас
              </a>
            </nav>

            {/* Desktop: Личный кабинет button */}
            <div className="hidden md:flex items-center pr-2">
              <Button className="bg-slate-900 hover:bg-slate-800 rounded-full px-5 h-9 text-sm text-white">
                Личный кабинет
              </Button>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Filters Sheet */}
      <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
        <SheetContent side="left" className="w-[280px] p-0 bg-white">
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-slate-100">
              <Link to="/" className="flex items-center" onClick={() => setFiltersOpen(false)}>
                <img src={wmtLogo} alt="WMT" className="h-6 w-auto" />
                <span className="ml-2.5 bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded font-semibold tracking-wider">
                  API
                </span>
              </Link>
            </div>
            <FilterContent
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              showAllProviders={showAllProviders}
              setShowAllProviders={setShowAllProviders}
              contextRange={contextRange}
              setContextRange={setContextRange}
              onClose={() => setFiltersOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>

      {/* Mobile Model Details Sheet */}
      <Sheet open={detailsOpen} onOpenChange={setDetailsOpen}>
        <SheetContent side="bottom" className="h-[100dvh] p-0 bg-slate-50 rounded-none overflow-hidden flex flex-col [&>button]:hidden">
          {/* Custom Header with Drag Handle and Close Button */}
          <div className="flex-shrink-0 relative flex justify-center pt-3 pb-2 bg-slate-50 sticky top-0 z-10 w-full border-b border-transparent">
            {/* Drag Handle */}
            <div className="w-12 h-1.5 bg-slate-300 rounded-full absolute left-1/2 -translate-x-1/2 top-4" onClick={() => setDetailsOpen(false)} />

            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setDetailsOpen(false)}
              className="absolute right-4 top-2 h-8 w-8 text-slate-500 hover:bg-slate-200 rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="px-4 md:px-8 pb-8 overflow-y-auto flex-1 mt-2">
            {selectedModel && <ModelDetailsContent />}
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex">
        {/* Left Sidebar - Logo + Filters (Desktop only) */}
        <div className="hidden md:flex w-[240px] bg-white border-r border-slate-100 flex-shrink-0 flex-col fixed left-0 top-0 h-screen z-40">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <a href="/" className="flex items-center">
              <img src={wmtLogo} alt="WMT" className="h-6 w-auto" />
              <span className="ml-2.5 bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded font-semibold tracking-wider">
                API
              </span>
            </a>
          </div>

          <FilterContent
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            showAllProviders={showAllProviders}
            setShowAllProviders={setShowAllProviders}
            contextRange={contextRange}
            setContextRange={setContextRange}
          />
        </div>

        {/* Model List */}
        <div className={`ml-0 md:ml-[240px] bg-white h-[calc(100vh-64px)] flex flex-col w-full ${selectedModel && !isMobile ? 'md:w-[320px] md:border-r md:border-slate-200' : 'flex-1'}`}>
          {/* Search bar (Desktop only) */}
          <div className="hidden md:flex h-14 items-center px-6 border-b border-slate-100 flex-shrink-0 bg-white sticky top-0 z-10">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-300" />
              <Input
                placeholder="Поиск по моделям"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-transparent border-0 text-slate-900 text-base placeholder:text-slate-300 focus-visible:ring-0 focus-visible:outline-none h-auto py-0"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 md:px-6 py-4">
            <div className="space-y-3">
              {filteredModels.map((model) => {
                const isSelected = selectedModel?.id === model.id;
                return (
                  <button
                    key={model.id}
                    onClick={() => handleSelectModel(model)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-colors focus:outline-none ${isSelected
                      ? "bg-wmt-orange/10 border border-transparent"
                      : "bg-white border border-slate-100"
                      }`}
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center overflow-hidden ${isSelected ? "bg-wmt-orange/20" : "bg-slate-100"
                        }`}>
                        <ProviderLogo provider={model.provider} size="sm" />
                      </span>
                      <span className={`font-medium text-sm ${isSelected ? "text-wmt-orange" : "text-slate-900"
                        }`}>
                        {model.name}
                      </span>
                    </div>
                    <div className="flex gap-2 text-xs ml-9">
                      <span className={`px-1.5 py-0.5 rounded ${isSelected ? "bg-wmt-orange/20 text-wmt-orange" : "bg-slate-100 text-slate-500"
                        }`}>
                        IN {model.inputPrice} ₽
                      </span>
                      {model.outputPrice !== "-" && (
                        <span className={`px-1.5 py-0.5 rounded ${isSelected ? "bg-wmt-orange/20 text-wmt-orange" : "bg-slate-100 text-slate-500"
                          }`}>
                          OUT {model.outputPrice} ₽
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right - Model Details (Desktop only) */}
        {selectedModel && !isMobile && (
          <div className="hidden md:block fixed top-16 right-0 bottom-0 left-[560px] p-8 bg-slate-50 overflow-y-auto scroll-on-hover">
            <ModelDetailsContent />
          </div>
        )}
      </div>
    </div>
  );
}
