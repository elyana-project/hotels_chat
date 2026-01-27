import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { ContactModal } from "@/components/ContactModal";
import wmtaiLogo from "@/assets/wmtai-logo.svg";
import heroCardsSpeed from "@/assets/v03_cards_speed.png";
import cohereLogo from "@/assets/cohere-logo.png";
import openaiLogo from "@/assets/openai-logo.webp";
import metaAiLogo from "@/assets/meta-ai-logo.png";
import geminiLogo from "@/assets/gemini-spark-logo.webp";
import wmtIconComposed from "@/assets/icon/v50_composed_dark.jpg";
import wmtIconChart from "@/assets/icon/v30_context_chart.jpg";
import wmtIconDoc from "@/assets/icon/v30_context_doc.jpg";
import wmtIconCode from "@/assets/icon/v30_context_code.jpg";
import wmtIconShield from "@/assets/icon/v30_context_shield.jpg";
import wmtIconChat from "@/assets/icon/v30_context_chat.jpg";

export default function Landing() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contact, setContact] = useState('');
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();
  const formRef = useRef<HTMLDivElement>(null);
  const providersRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Состояния для карусели use cases
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(true);
  const dragStartX = useRef(0);
  const dragOffset = useRef(0);
  const resumeTimer = useRef<NodeJS.Timeout | null>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Drag-to-scroll для каруселей
  useEffect(() => {
    const setupDraggable = (element: HTMLDivElement | null) => {
      if (!element) return () => { };

      let isDragging = false;
      let startX = 0;
      let currentTranslate = 0;

      const getPositionX = (e: MouseEvent | TouchEvent) => {
        return 'touches' in e ? e.touches[0].clientX : e.clientX;
      };

      const handleStart = (e: MouseEvent | TouchEvent) => {
        isDragging = true;
        startX = getPositionX(e);

        // Получаем текущую позицию из CSS transform
        const style = window.getComputedStyle(element);
        const matrix = new DOMMatrix(style.transform);
        currentTranslate = matrix.m41;

        element.style.animationPlayState = 'paused';
        element.style.transform = `translateX(${currentTranslate}px)`;
        element.style.cursor = 'grabbing';

        e.preventDefault();
      };

      const handleMove = (e: MouseEvent | TouchEvent) => {
        if (!isDragging) return;

        const x = getPositionX(e);
        const diff = x - startX;
        const newTranslate = currentTranslate + diff;

        element.style.transform = `translateX(${newTranslate}px)`;
      };

      const handleEnd = () => {
        if (!isDragging) return;
        isDragging = false;
        element.style.cursor = 'grab';

        // Убираем inline transform и возобновляем анимацию
        element.style.transform = '';
        element.style.animationPlayState = 'running';
      };

      element.style.cursor = 'grab';

      // Mouse events
      element.addEventListener('mousedown', handleStart as EventListener);
      window.addEventListener('mousemove', handleMove as EventListener);
      window.addEventListener('mouseup', handleEnd);

      // Touch events
      element.addEventListener('touchstart', handleStart as EventListener, { passive: false });
      window.addEventListener('touchmove', handleMove as EventListener, { passive: true });
      window.addEventListener('touchend', handleEnd);

      return () => {
        element.removeEventListener('mousedown', handleStart as EventListener);
        window.removeEventListener('mousemove', handleMove as EventListener);
        window.removeEventListener('mouseup', handleEnd);
        element.removeEventListener('touchstart', handleStart as EventListener);
        window.removeEventListener('touchmove', handleMove as EventListener);
        window.removeEventListener('touchend', handleEnd);
      };
    };

    const cleanupProviders = setupDraggable(providersRef.current);

    return () => {
      cleanupProviders();
    };
  }, []);

  // Данные для слайдера use cases
  const useCases = [
    {
      icon: (
        <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      bgColor: 'bg-blue-50',
      hoverBg: 'group-hover:bg-blue-100',
      title: 'Клиентская поддержка',
      description: 'Создавайте умных чат-ботов, которые отвечают по базе знаний компании, решают проблемы клиентов 24/7.',
    },
    {
      icon: (
        <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      bgColor: 'bg-purple-50',
      hoverBg: 'group-hover:bg-purple-100',
      title: 'Анализ данных',
      description: 'Автоматически обрабатывайте отзывы, извлекайте факты из документов, делайте саммари встреч.',
    },
    {
      icon: (
        <svg className="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      ),
      bgColor: 'bg-pink-50',
      hoverBg: 'group-hover:bg-pink-100',
      title: 'Маркетинг и SEO',
      description: 'Генерируйте уникальные статьи, посты для соцсетей, описания товаров и рекламные креативы.',
    },
    {
      icon: (
        <svg className="w-7 h-7 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      bgColor: 'bg-cyan-50',
      hoverBg: 'group-hover:bg-cyan-100',
      title: 'Помощь разработчикам',
      description: 'Пишите SQL-запросы на естественном языке, генерируйте тесты, документируйте код.',
    },
    {
      icon: (
        <svg className="w-7 h-7 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      bgColor: 'bg-orange-50',
      hoverBg: 'group-hover:bg-orange-100',
      title: 'HR и обучение',
      description: 'Анализируйте резюме, создавайте персональные планы развития сотрудников.',
    },
    {
      icon: (
        <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: 'bg-indigo-50',
      hoverBg: 'group-hover:bg-indigo-100',
      title: 'Локализация',
      description: 'Переводите документацию, интерфейсы и контент на 100+ языков с учетом контекста.',
    },
  ];

  // Константы карусели - адаптивные под мобильные
  const [cardWidth, setCardWidth] = useState(356);
  const AUTO_PLAY_INTERVAL = 4000; // 4 секунды
  const RESUME_DELAY = 3000; // 3 секунды после свайпа

  // Адаптивная ширина карточки
  useEffect(() => {
    const updateCardWidth = () => {
      if (window.innerWidth < 640) {
        setCardWidth(window.innerWidth - 48); // Полная ширина минус padding
      } else {
        setCardWidth(356);
      }
    };
    updateCardWidth();
    window.addEventListener('resize', updateCardWidth);
    return () => window.removeEventListener('resize', updateCardWidth);
  }, []);

  // Дублируем карточки для бесшовности
  const infiniteUseCases = [...useCases, ...useCases, ...useCases];
  const totalCards = useCases.length;

  // Автопереключение карусели
  useEffect(() => {
    if (isDragging || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, AUTO_PLAY_INTERVAL);

    return () => clearInterval(interval);
  }, [isDragging, isPaused]);

  // Сброс позиции для бесшовности
  useEffect(() => {
    if (currentIndex >= totalCards * 2) {
      // Отключаем анимацию и сбрасываем позицию
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setCurrentIndex(totalCards);
        requestAnimationFrame(() => {
          setIsAnimating(true);
        });
      }, 50);
      return () => clearTimeout(timer);
    } else if (currentIndex < totalCards && currentIndex !== 0) {
      // Если ушли в начало, прыгаем в конец
      setIsAnimating(false);
      const timer = setTimeout(() => {
        setCurrentIndex(totalCards * 2 - 1);
        requestAnimationFrame(() => {
          setIsAnimating(true);
        });
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, totalCards]);

  // Инициализация с середины для бесшовности
  useEffect(() => {
    setIsAnimating(false);
    setCurrentIndex(totalCards);
    requestAnimationFrame(() => {
      setIsAnimating(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Функция возобновления автопереключения после свайпа
  const scheduleResume = () => {
    if (resumeTimer.current) {
      clearTimeout(resumeTimer.current);
    }
    resumeTimer.current = setTimeout(() => {
      setIsPaused(false);
    }, RESUME_DELAY);
  };

  // Обработчики свайпа
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    setIsPaused(true);
    dragStartX.current = clientX;
    dragOffset.current = 0;

    if (resumeTimer.current) {
      clearTimeout(resumeTimer.current);
    }
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    dragOffset.current = clientX - dragStartX.current;
  };

  const handleDragEnd = () => {
    if (!isDragging) return;

    const threshold = cardWidth / 3;

    if (dragOffset.current < -threshold) {
      // Свайп влево - следующая карточка
      setCurrentIndex((prev) => prev + 1);
    } else if (dragOffset.current > threshold) {
      // Свайп вправо - предыдущая карточка
      setCurrentIndex((prev) => prev - 1);
    }

    setIsDragging(false);
    dragOffset.current = 0;
    scheduleResume();
  };

  // Mouse events
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientX);
  };

  const onMouseUp = () => {
    handleDragEnd();
  };

  const onMouseLeave = () => {
    if (isDragging) {
      handleDragEnd();
    }
  };

  // Touch events
  const onTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    handleDragEnd();
  };

  // Вычисление смещения карусели
  const getCarouselTransform = () => {
    const baseOffset = -currentIndex * cardWidth;
    const dragDelta = isDragging ? dragOffset.current : 0;
    return baseOffset + dragDelta;
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact) {
      toast.error('Введите email или @username в Telegram');
      return;
    }
    toast.success('Спасибо! Мы свяжемся с вами в ближайшее время.');
    setIsModalOpen(false);
    setContact('');
  };

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ===== HEADER ===== */}
      <header className="h-16 flex items-center absolute top-0 left-0 right-0 z-50 bg-transparent">
        {/* Logo */}
        <div className="w-[240px] pl-6 flex-shrink-0">
          <Link to="/" className="flex items-center">
            <img src={wmtaiLogo} alt="WMT" className="h-6 w-auto" />
            <span className="ml-2.5 bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded font-semibold tracking-wider">
              API
            </span>
          </Link>
        </div>

        {/* Mobile: only Demo button */}
        <div className="md:hidden ml-auto pr-6">
          <Button
            className="px-5 py-2 text-sm font-medium text-white bg-wmt-orange rounded-full hover:brightness-110 hover:shadow-md transition-all"
            onClick={() => navigate('/dashboard')}
          >
            Демо
          </Button>
        </div>

        {/* Desktop Navigation - hidden on mobile */}
        <nav className="hidden md:flex items-center gap-8 ml-[26px]">
          <Button
            className="text-sm font-medium text-white bg-wmt-orange rounded-full px-4 py-1.5 h-auto hover:brightness-110 hover:shadow-md transition-all"
            onClick={() => navigate('/dashboard')}
          >
            Демо
          </Button>
          <Link to="/models" className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors">
            Цены
          </Link>
          <a href="https://wmt-ai.ru/" target="_blank" rel="noreferrer" className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors">
            О нас
          </a>
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
          >
            Документация
          </button>
        </nav>

        {/* Desktop: Личный кабинет button - hidden on mobile */}
        <div className="hidden md:block ml-auto pr-6">
          <Button
            className="px-5 py-2 text-sm font-medium text-white bg-black rounded-full hover:bg-gray-800 transition-colors"
            onClick={() => setIsModalOpen(true)}
          >
            Личный кабинет
          </Button>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-28 px-6 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-orange-50/30">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-[10%] w-72 h-72 bg-orange-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-40 right-[15%] w-96 h-96 bg-purple-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-20 left-[20%] w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Левая часть — текст */}
            <div className="text-center lg:text-left">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-gray-200 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span className="text-sm font-medium text-gray-600">Для B2B в РФ</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-gray-200 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span className="text-sm font-medium text-gray-600">Без VPN</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-gray-200 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  <span className="text-sm font-medium text-gray-600">Один счет в месяц</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight mb-6 leading-[1.1]">
                <span className="text-gray-900">Подключите </span>
                <span className="inline-block bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 bg-clip-text text-transparent">
                  все AI модели
                </span>
                <br className="block sm:hidden" />
                <span className="text-gray-900"> за 15 минут</span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 px-2 sm:px-0">
                OpenAI, Claude, Gemini, Mistral — <span className="font-semibold text-gray-900">один API</span>, один счёт, полный контроль. Без головной боли с интеграциями и бухгалтерией.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center mb-10">
                <Button
                  className="h-14 px-10 text-lg font-medium text-white bg-wmt-orange rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-xl hover:bg-wmt-orange/90 transition-all duration-300"
                  onClick={() => setIsModalOpen(true)}
                >
                  Получить доступ
                </Button>
                <Button
                  variant="outline"
                  className="h-14 px-10 text-lg font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:border-wmt-orange/30 hover:text-wmt-orange hover:bg-white transition-all duration-300 flex items-center gap-2"
                  onClick={() => navigate('/dashboard')}
                >
                  Смотреть демо
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Button>
              </div>

              {/* Trust Signals */}
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 text-gray-500">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium text-sm">Бесплатный старт</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium text-sm">Интеграция за 15 мин</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium text-sm">Высокая доступность</span>
                </div>
              </div>
            </div>

            {/* Правая часть — Визуализация */}
            <div className="hidden lg:block">
              <img
                src={heroCardsSpeed}
                alt="Одна точка входа — множество возможностей"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROVIDERS ===== */}
      <section className="py-16 bg-transparent overflow-hidden">
        <p className="text-center text-gray-400 text-sm uppercase tracking-wider mb-8">
          Доступ к лучшим AI провайдерам через единый API
        </p>

        <div className="relative">
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="hidden md:block absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

          <div ref={providersRef} className="flex animate-marquee-providers select-none">
            {[1, 2].map((set) => (
              <div key={set} className="flex items-center gap-20 px-8">
                <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
                  <img src={openaiLogo} alt="OpenAI" className="w-10 h-10 grayscale" />
                  <span className="font-semibold text-gray-600 text-xl whitespace-nowrap">OpenAI</span>
                </div>

                <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
                  <svg className="w-10 h-10 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.304 3.541h-3.672l6.696 16.918h3.672zm-10.608 0L0 20.459h3.744l1.368-3.6h6.624l1.368 3.6h3.744L10.152 3.541zm-.216 10.776 2.52-6.624 2.52 6.624z" />
                  </svg>
                  <span className="font-semibold text-gray-600 text-xl whitespace-nowrap">Anthropic</span>
                </div>

                <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
                  <img src={geminiLogo} alt="Gemini" className="w-10 h-10" />
                  <span className="font-semibold text-gray-600 text-xl whitespace-nowrap">Gemini</span>
                </div>

                <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
                  <svg className="w-10 h-10 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="1" y="3" width="4" height="4" />
                    <rect x="1" y="9" width="4" height="4" />
                    <rect x="1" y="15" width="4" height="4" />
                    <rect x="7" y="3" width="4" height="4" />
                    <rect x="7" y="9" width="4" height="4" />
                    <rect x="7" y="15" width="4" height="4" />
                    <rect x="13" y="3" width="4" height="4" />
                    <rect x="13" y="9" width="4" height="4" />
                    <rect x="13" y="15" width="4" height="4" />
                    <rect x="19" y="3" width="4" height="4" />
                    <rect x="19" y="15" width="4" height="4" />
                  </svg>
                  <span className="font-semibold text-gray-600 text-xl whitespace-nowrap">Mistral</span>
                </div>

                <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
                  <img src={cohereLogo} alt="Cohere" className="h-8 w-auto" />
                  <span className="font-semibold text-gray-600 text-xl whitespace-nowrap">Cohere</span>
                </div>

                <div className="flex items-center gap-4 opacity-60 hover:opacity-100 transition-opacity">
                  <img src={metaAiLogo} alt="Meta AI" className="w-10 h-10" />
                  <span className="font-semibold text-gray-600 text-xl whitespace-nowrap">Meta AI</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes marqueeProviders {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-providers {
            animation: marqueeProviders 10s linear infinite;
          }
          @media (min-width: 768px) {
            .animate-marquee-providers {
              animation: marqueeProviders 30s linear infinite;
            }
          }
        `}</style>
      </section>

      {/* ===== USE CASES ===== */}
      <section className="py-12 sm:py-16 md:py-24 pb-16 sm:pb-20 md:pb-28 bg-slate-50/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12 md:mb-16">
          <div className="text-center">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 mb-4 sm:mb-6 tracking-tight">
              Где использовать{' '}
              <span className="bg-gradient-to-r from-orange-500 via-red-500 to-purple-600 bg-clip-text text-transparent whitespace-nowrap">
                WMT API
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
              От автоматизации поддержки до генерации контента — решайте задачи бизнеса с помощью лучших AI моделей
            </p>
          </div>
        </div>

        {/* Карусель с автопереключением и свайпом */}
        <div className="relative px-4 sm:px-6">
          <div
            ref={sliderRef}
            className="overflow-hidden pt-2 pb-8"
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseLeave}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div
              className={`flex gap-4 ${!isAnimating || isDragging ? '' : 'transition-transform duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)]'}`}
              style={{
                transform: `translateX(${getCarouselTransform()}px)`,
                cursor: isDragging ? 'grabbing' : 'grab'
              }}
            >
              {infiniteUseCases.map((useCase, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow group flex-shrink-0 select-none"
                  style={{ width: `${cardWidth - 16}px` }}
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl sm:rounded-2xl ${useCase.bgColor} flex items-center justify-center mb-4 sm:mb-5 md:mb-6 ${useCase.hoverBg} transition-colors`}>
                    {useCase.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">{useCase.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Индикаторы */}
          <div className="flex justify-center gap-2 mt-6">
            {useCases.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(totalCards + index);
                  setIsPaused(true);
                  scheduleResume();
                }}
                className={`h-2 rounded-full transition-all duration-300 ${(currentIndex % totalCards) === index
                  ? 'w-8 bg-orange-500'
                  : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                aria-label={`Перейти к слайду ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY WMT API (BENTO GRID) ===== */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 mb-4 sm:mb-6 tracking-tight">
              Почему{' '}
              <span className="bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
                WMT API
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
              Решаем ключевые проблемы внедрения AI в российских компаниях
            </p>
          </div>

          {/* Row 1 - 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {/* Один счет в месяц */}
            <div className="rounded-3xl p-6 bg-[#F3F1F1] flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Один счет в месяц</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Забудьте про 50 счетов. Договор РФ, постоплата.
                </p>
              </div>
              <div className="mt-auto">
                <img src={wmtIconDoc} alt="Один счет в месяц" className="w-full h-auto max-h-[280px] object-contain object-left" />
              </div>
            </div>

            {/* Прозрачные расходы */}
            <div className="rounded-3xl p-6 bg-[#F3F1F1] flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Прозрачные расходы</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Видите кто, сколько и на что тратит. Лимиты по отделам.
                </p>
              </div>
              <div className="mt-auto">
                <img src={wmtIconChart} alt="Прозрачные расходы" className="w-full h-auto max-h-[280px] object-contain object-left" />
              </div>
            </div>

            {/* Единый API */}
            <div className="rounded-3xl p-6 bg-[#F3F1F1] flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Единый API</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Подключаете один раз — получаете доступ к 100+ моделям. OpenAI-совместимый формат, работает с любым SDK.
                </p>
              </div>
              <div className="mt-auto">
                <img src={wmtIconComposed} alt="Единый API" className="w-full h-auto max-h-[280px] object-contain object-left" />
              </div>
            </div>
          </div>

          {/* Row 2 - 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Мгновенная интеграция */}
            <div className="rounded-3xl p-6 bg-[#F3F1F1] flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Мгновенная интеграция</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Меняете одну строку в коде — готово. Python, Node.js, Go.
                </p>
              </div>
              <div className="mt-auto">
                <img src={wmtIconCode} alt="Мгновенная интеграция" className="w-full h-auto max-h-[280px] object-contain object-left" />
              </div>
            </div>

            {/* Надёжность */}
            <div className="rounded-3xl p-6 bg-[#F3F1F1] flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Надёжность</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Enterprise-grade инфраструктура. Автоматический fallback.
                </p>
              </div>
              <div className="mt-auto">
                <img src={wmtIconShield} alt="Надёжность" className="w-full h-auto max-h-[280px] object-contain object-left" />
              </div>
            </div>

            {/* Персональный менеджер */}
            <div className="rounded-3xl p-6 bg-[#F3F1F1] flex flex-col">
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Персональный менеджер</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Помощь с интеграцией и оптимизацией на каждом этапе.
                </p>
              </div>
              <div className="mt-auto">
                <img src={wmtIconChat} alt="Персональный менеджер" className="w-full h-auto max-h-[280px] object-contain object-left" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTEGRATION (CODE) ===== */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Левая часть — Текст */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-gray-100 border border-gray-200 mb-6 sm:mb-8">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs sm:text-sm font-medium text-gray-600">Ready for production</span>
              </div>

              <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4 sm:mb-6 tracking-tight leading-tight">
                Меняйте модели, <br className="hidden sm:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">
                  а не код
                </span>
              </h2>

              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Единый API-шлюз для всех нейросетей. Подключитесь один раз как к OpenAI, и переключайтесь между GPT-4, Claude 3.5 и Llama 3 одной строчкой в конфиге. <span className="text-gray-900 font-medium">Без изучения новых SDK.</span>
              </p>

              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8 md:mb-10">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <strong className="text-gray-900 block">Полная совместимость с OpenAI</strong>
                    <span className="text-gray-500 text-sm">Работает с теми же библиотеками, что вы уже используете</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <strong className="text-gray-900 block">Любой язык программирования</strong>
                    <span className="text-gray-500 text-sm">Python, Node.js, Go, PHP, Java, C# и другие</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <strong className="text-gray-900 block">Zero Downtime Migration</strong>
                    <span className="text-gray-500 text-sm">Переключение провайдера без остановки сервиса</span>
                  </div>
                </li>
              </ul>

              <div className="flex flex-wrap gap-4">
                <a href="https://docs.wmt.ai" className="text-gray-700 border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2">
                  Читать документацию
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Правая часть — Code Snippet */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-purple-600 rounded-2xl blur opacity-30"></div>
              <div className="relative bg-[#1e1e1e] rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden border border-gray-800 font-mono text-xs sm:text-sm">
                <div className="px-3 sm:px-4 py-2 sm:py-3 bg-[#252526] border-b border-gray-800 flex items-center gap-2 sm:gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <span className="text-gray-400 text-xs ml-2">integration_example.py</span>
                </div>

                <div className="p-4 sm:p-6 overflow-x-auto text-[11px] sm:text-sm">
                  <div className="text-gray-500 mb-2"># 1. Импортируем стандартный клиент</div>
                  <div className="mb-4">
                    <span className="text-[#c586c0]">from</span> <span className="text-[#9cdcfe]">openai</span> <span className="text-[#c586c0]">import</span> <span className="text-[#4ec9b0]">OpenAI</span>
                  </div>

                  <div className="text-gray-500 mb-2"># 2. Указываем наш Base URL</div>
                  <div className="mb-1">
                    <span className="text-[#9cdcfe]">client</span> = <span className="text-[#4ec9b0]">OpenAI</span>(
                  </div>
                  <div className="pl-6 mb-1">
                    <span className="text-[#9cdcfe]">base_url</span>=<span className="text-[#ce9178]">"https://api.wmt.ai/v1"</span>,
                  </div>
                  <div className="pl-6 mb-1">
                    <span className="text-[#9cdcfe]">api_key</span>=<span className="text-[#ce9178]">"wmt_..."</span>
                  </div>
                  <div className="mb-4">)</div>

                  <div className="text-gray-500 mb-2"># 3. Готово! Используйте любые модели</div>
                  <div className="mb-1">
                    <span className="text-[#9cdcfe]">response</span> = <span className="text-[#9cdcfe]">client</span>.<span className="text-[#9cdcfe]">chat</span>.<span className="text-[#9cdcfe]">completions</span>.<span className="text-[#dcdcaa]">create</span>(
                  </div>
                  <div className="pl-6 mb-1">
                    <span className="text-[#9cdcfe]">model</span>=<span className="text-[#ce9178]">"gpt-4"</span>, <span className="text-[#6a9955]">// или "claude-3-opus", "gemini-pro"</span>
                  </div>
                  <div className="pl-6 mb-1">
                    <span className="text-[#9cdcfe]">messages</span>=[
                  </div>
                  <div className="pl-12 mb-1">
                    {`{`}<span className="text-[#9cdcfe]">"role"</span>: <span className="text-[#ce9178]">"user"</span>, <span className="text-[#9cdcfe]">"content"</span>: <span className="text-[#ce9178]">"Hello world!"</span>{`}`}
                  </div>
                  <div className="pl-6 mb-1">]</div>
                  <div>)</div>
                </div>
              </div>

              <div className="flex absolute -bottom-12 sm:-bottom-6 right-4 sm:-right-6 bg-white rounded-xl shadow-xl p-4 items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-semibold uppercase">Статус</div>
                  <div className="text-gray-900 font-semibold">Работает сразу</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="pt-12 sm:pt-16 md:pt-24 pb-12 sm:pb-16 md:pb-24 px-4 sm:px-6 bg-white" ref={formRef}>
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 tracking-tight mb-4 sm:mb-6">
              Возьмите AI{' '}
              <span className="bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text text-transparent">
                под контроль
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-2 sm:px-0">
              Получите доступ ко всем AI моделям. Один счёт, лимиты по отделам, закрывающие документы.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 items-stretch">
            {/* Left Column - Form */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 mb-2 sm:mb-3">Получить доступ</h3>
              <p className="text-base sm:text-lg text-gray-500 mb-6 sm:mb-8">Оставьте контакт — свяжемся в течение часа</p>
              <form onSubmit={onFormSubmit} className="w-full">
                <div className="flex flex-col gap-3 mb-3">
                  <Input
                    placeholder="Email или @username в Telegram"
                    className="h-12 sm:h-14 rounded-xl text-sm sm:text-base flex-1 placeholder:text-gray-400 bg-white border-gray-200 hover:border-wmt-orange/30 transition-colors"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                  <Button
                    type="submit"
                    className="h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg font-medium text-white bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 transition-all w-full sm:w-auto flex-shrink-0"
                  >
                    Получить доступ
                  </Button>
                </div>

                {/* Кастомный Checkbox согласия */}
                <label className="flex items-center gap-3 cursor-pointer group">
                  <Checkbox
                    checked={agreed}
                    onCheckedChange={(checked) => setAgreed(checked as boolean)}
                    className="w-5 h-5 rounded border-2 border-gray-300 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                  />
                  <span className="text-gray-500 text-sm">
                    Согласен с{' '}
                    <a href="#" className="text-gray-700 underline hover:text-gray-900 transition-colors">
                      политикой обработки данных
                    </a>
                  </span>
                </label>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-4 my-4 sm:my-6">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-gray-400 text-xs">или</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Demo button */}
              <Button
                variant="outline"
                onClick={() => navigate('/dashboard')}
                className="w-full h-12 sm:h-14 text-base sm:text-lg font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:border-wmt-orange/30 hover:text-wmt-orange hover:bg-white transition-all flex items-center justify-center gap-2"
              >
                Смотреть демо
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Button>
            </div>

            {/* Right Column - Bento Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {/* Бесплатный пилот */}
              <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-4 sm:mb-5 shadow-lg shadow-green-500/30">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">Бесплатный пилот</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Начните с пилотного проекта без обязательств
                </p>
              </div>

              {/* Интеграция за 15 минут */}
              <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-4 sm:mb-5 shadow-lg shadow-orange-500/30">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">Интеграция за 15 минут</h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  OpenAI-совместимый формат, работает с любым SDK
                </p>
              </div>

              {/* Персональный менеджер - большой блок на 2 колонки */}
              <div className="col-span-1 sm:col-span-2 rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 bg-gray-50 border border-gray-100">
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-4 sm:mb-5 md:mb-6 shadow-lg shadow-purple-500/30">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3">Персональный менеджер</h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                  Поможем с интеграцией и оптимизацией на каждом этапе. Персональная поддержка для enterprise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 mb-8 sm:mb-12">
            <Link to="/" className="flex items-center">
              <img src={wmtaiLogo} alt="WMT" className="h-5 sm:h-6 w-auto" />
            </Link>

            <nav className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 justify-center text-sm sm:text-base">
              <Link to="/models" className="text-gray-500 hover:text-gray-700 transition-colors">
                Цены
              </Link>
              <a href="https://wmt-ai.ru/" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gray-700 transition-colors">
                О нас
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                Документация
              </button>
            </nav>

            <div className="flex items-center gap-4 sm:gap-5">
              <a href="https://t.me/wmt_api" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
              <a href="https://linkedin.com/company/wmt-ai" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="https://github.com/wmt-ai" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-600 transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
            </div>
          </div>

          <div className="text-center md:text-left mb-6 sm:mb-8">
            <a href="mailto:wmt-ai@wmtgroup.ru" className="text-sm sm:text-base text-gray-500 hover:text-gray-700 transition-colors">
              wmt-ai@wmtgroup.ru
            </a>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-xs sm:text-sm">
            <div className="text-gray-400">© {new Date().getFullYear()} WMT API. Все права защищены.</div>
            <div className="flex gap-4 sm:gap-6 md:gap-8">
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                Политика конфиденциальности
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors">
                Условия использования
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ===== MODAL ===== */}
      <ContactModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
