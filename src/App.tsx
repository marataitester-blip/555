/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Zap, 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  Scan, 
  Mic, 
  Image as ImageIcon,
  Trophy,
  Target,
  Globe,
  Smartphone
} from 'lucide-react';

// --- Types ---
interface SlideProps {
  children: React.ReactNode;
  title?: string;
  isActive: boolean;
}

// --- Components ---

const Slide: React.FC<SlideProps> = ({ children, title, isActive }) => {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full h-full flex flex-col p-8 md:p-16"
        >
          {title && (
            <motion.h2 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-bold mb-8 text-indigo-400 tracking-tight"
            >
              {title}
            </motion.h2>
          )}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <div className={`bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 backdrop-blur-sm ${className}`}>
    {children}
  </div>
);

const Badge: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = "indigo" }) => (
  <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-${color}-500/20 text-${color}-400 border border-${color}-500/30`}>
    {children}
  </span>
);

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    {
      id: 'intro',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/20 mb-4"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tighter">
            Living <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Tarot</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl font-light">
            Анализ конкурентов и киллер-фичи: путь к лидерству на рынке AI-эзотерики
          </p>
          <div className="pt-8 flex gap-4">
            <Badge>AI-Powered</Badge>
            <Badge color="purple">Next-Gen</Badge>
            <Badge color="pink">Market Analysis</Badge>
          </div>
        </div>
      )
    },
    // Slide 2: Market Trends
    {
      id: 'market',
      title: '1. Рынок: состояние и тренды',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-3 text-indigo-400">
              <Globe className="w-6 h-6" />
              <h3 className="text-xl font-semibold">Глобальный рынок</h3>
            </div>
            <div className="text-5xl font-bold text-white">$4.73 млрд <span className="text-lg font-normal text-slate-500">в 2025</span></div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xl">
              <TrendingUp className="w-5 h-5" />
              <span>$11.71 млрд к 2030</span>
            </div>
            <p className="text-slate-400">CAGR ~20%. Драйвер: интеграция AI и фокус на ментальное здоровье.</p>
          </Card>
          
          <Card className="flex flex-col justify-center space-y-4 border-red-500/20">
            <div className="flex items-center gap-3 text-red-400">
              <Target className="w-6 h-6" />
              <h3 className="text-xl font-semibold">Российский рынок</h3>
            </div>
            <div className="text-3xl font-bold text-white">Падение трафика на 25-38%</div>
            <p className="text-slate-400">Пользователи уходят в нейросети (ChatGPT, Grok) — там быстрее и бесплатно.</p>
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
              <p className="text-indigo-300 font-medium">Растущий сегмент: молодёжь до 18 лет (+5%)</p>
            </div>
          </Card>

          <div className="md:col-span-2 bg-indigo-600/10 border border-indigo-500/30 p-6 rounded-2xl flex items-start gap-4">
            <Zap className="w-8 h-8 text-indigo-400 shrink-0" />
            <div>
              <h4 className="text-lg font-bold text-white mb-1">Вывод:</h4>
              <p className="text-indigo-200 text-lg italic">"Рынок переходит от 'сайтов гадалок' к AI-инструментам. Вы в тренде."</p>
            </div>
          </div>
        </div>
      )
    },
    // Slide 3: Western Competitors
    {
      id: 'comp-west',
      title: '2. Западные гиганты (у кого учиться)',
      content: (
        <div className="space-y-4">
          {[
            { name: 'Co-Star', feature: 'Гиперперсонализация + социальные фичи', weak: 'Холодный, минималистичный — нет "души"' },
            { name: 'The Pattern', feature: 'Психологический стиль натальных карт', weak: 'Только астрология, нет Таро' },
            { name: 'Sanctuary', feature: '24/7 живые консультации астрологов', weak: 'Дорого, не AI' },
            { name: 'TarotQA', feature: 'Бесплатно, Memory Center (история)', weak: 'Только текст, нет озвучки и картинок' },
            { name: 'Tarotap', feature: 'AI-персонажи + Yes/No Tarot', weak: 'Поверхностные ответы' },
          ].map((comp, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-4 items-start md:items-center p-4 bg-slate-800/30 rounded-xl border border-slate-700/50">
              <div className="w-32 font-bold text-white shrink-0">{comp.name}</div>
              <div className="flex-1 text-slate-300 text-sm">
                <span className="text-indigo-400 font-medium">Киллер-фича:</span> {comp.feature}
              </div>
              <div className="flex-1 text-slate-500 text-sm italic">
                <span className="text-red-400/70 font-medium not-italic">Слабое место:</span> {comp.weak}
              </div>
            </div>
          ))}
        </div>
      )
    },
    // Slide 4: Other Competitors
    {
      id: 'comp-other',
      title: 'Восточные и РФ аналоги',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-indigo-300 mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5" /> Восточные игроки
            </h3>
            {[
              { name: 'Hint', feature: 'Астрология + рука (2.8M посещений)', weak: 'Платная модель, не Таро' },
              { name: 'AstroAura', feature: 'Мультиязычный AI-чат', weak: 'Мелкий игрок' },
              { name: 'KundliGPT', feature: 'Ведическая астрология + AI', weak: 'Узкая ниша (Индия)' },
            ].map((comp, i) => (
              <Card key={i} className="p-4 space-y-2">
                <div className="font-bold text-white">{comp.name}</div>
                <div className="text-xs text-slate-400">{comp.feature}</div>
              </Card>
            ))}
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-red-300 mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" /> РФ аналоги (Прямой бой)
            </h3>
            {[
              { name: 'Сайты-гадалки', offer: 'Фиксированные трактовки', why: 'Нет персонализации' },
              { name: 'Telegram-боты', offer: 'Примитивные ответы', why: 'Нет памяти и мультимодальности' },
              { name: 'ИИ тарологи', offer: 'Обёртки над ChatGPT', why: 'Нет авторской колоды и сканера' },
            ].map((comp, i) => (
              <Card key={i} className="p-4 space-y-2 border-red-500/10">
                <div className="font-bold text-white">{comp.name}</div>
                <div className="text-xs text-slate-400">{comp.offer} → <span className="text-red-400">{comp.why}</span></div>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    // Slide 5: Killer Features Level 1
    {
      id: 'killer-1',
      title: '3. Киллер-фичи: Уровень 1 (Уникальные)',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { icon: <Sparkles />, title: 'Авторская колода "Астральный герой"', desc: '80 карт + карта Героя + Белая карта. Физический артефакт.' },
            { icon: <Smartphone />, title: 'QR-код на каждой карте', desc: 'Мост между физикой и цифрой. Прямой переход в приложение.' },
            { icon: <Scan />, title: 'Сканер карт (Google Flash 2.5)', desc: 'Распознаёт 80 карт. Себестоимость $0. Уникально на рынке.' },
            { icon: <Users />, title: 'Два AI-консультанта', desc: 'Марго (эмпат) и Мессир (философ). Разные характеры и голоса.' },
            { icon: <Target />, title: 'Память диалога', desc: 'Учитываются 3 прошлых расклада. Сквозной контекст.' },
            { icon: <Mic />, title: 'TTS-озвучка', desc: 'Голос Мессира (OpenAI/ElevenLabs). Погружение в атмосферу.' },
          ].map((item, i) => (
            <Card key={i} className="flex gap-4 items-start hover:border-indigo-500/50 transition-colors group">
              <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      )
    },
    // Slide 6: Killer Features Level 2
    {
      id: 'killer-2',
      title: 'Киллер-фичи: Уровень 2 (Сильные стороны)',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-4">
            <div className="flex items-center gap-3 text-purple-400">
              <ImageIcon className="w-6 h-6" />
              <h3 className="text-xl font-semibold">Генерация картинок</h3>
            </div>
            <div className="text-3xl font-bold text-white">Flux Schnell</div>
            <p className="text-slate-400">2 картинки за сессию. Себестоимость <span className="text-emerald-400 font-bold">$0.003/шт</span> — в 25 раз дешевле рынка.</p>
          </Card>
          
          <Card className="space-y-4">
            <div className="flex items-center gap-3 text-indigo-400">
              <MessageSquare className="w-6 h-6" />
              <h3 className="text-xl font-semibold">Telegram Mini App</h3>
            </div>
            <p className="text-slate-400">Нет комиссии 30% App Store. Звёзды Telegram как валюта. Виральность внутри мессенджера.</p>
          </Card>

          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
              <h4 className="text-emerald-400 font-bold mb-2">Фримиум</h4>
              <p className="text-slate-300">30 бесплатных пользований для привыкания и конверсии.</p>
            </div>
            <div className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
              <h4 className="text-indigo-400 font-bold mb-2">Рентабельность</h4>
              <p className="text-slate-300">96-98% (чистыми 65-70% после всех комиссий).</p>
            </div>
          </div>
        </div>
      )
    },
    // Slide 7: Hidden Gems
    {
      id: 'hidden',
      title: 'Скрытые козыри (Возможности роста)',
      content: (
        <div className="space-y-6">
          {[
            { title: 'Белая карта как "счастливый билет"', desc: 'В каждой 10-й колоде — Белая карта. Нашедший получает год подписки. Геймификация продаж.' },
            { title: '"Совместимость душ" (Social)', desc: 'Два друга проходят расклад и делятся результатом — вирусный рост (как у Co-Star).' },
            { title: 'Реферальная программа', desc: 'Привёл друга, купившего колоду → получаешь именную карту в следующем тираже.' },
          ].map((item, i) => (
            <div key={i} className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-indigo-500 before:to-transparent">
              <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
              <p className="text-slate-400 text-lg">{item.desc}</p>
            </div>
          ))}
        </div>
      )
    },
    // Slide 8: Comparison Table
    {
      id: 'comparison',
      title: '4. Итоговое сравнение',
      content: (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="py-4 px-4 text-slate-500 font-medium">Критерий</th>
                <th className="py-4 px-4 text-slate-500 font-medium">Запад</th>
                <th className="py-4 px-4 text-slate-500 font-medium">РФ аналоги</th>
                <th className="py-4 px-4 text-indigo-400 font-bold">Living Tarot</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { c: 'AI-консультант', w: 'Один безликий', r: 'Примитивный бот', l: '2 персонажа с характером' },
                { c: 'Память диалога', w: '❌', r: '❌', l: '✅ (3 расклада)' },
                { c: 'Озвучка (TTS)', w: 'Редко', r: '❌', l: '✅ (Мессир голосом)' },
                { c: 'Генерация картинок', w: '❌', r: '❌', l: '✅ (Flux Schnell)' },
                { c: 'Сканер карт', w: '❌', r: '❌', l: '✅ (Google Flash 2.5)' },
                { c: 'Авторская колода', w: '❌', r: '❌', l: '✅ (80 карт + QR)' },
                { c: 'Платформа', w: 'iOS/Android', r: 'Сайты', l: 'Telegram (0% комиссия*)' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/20 transition-colors">
                  <td className="py-4 px-4 text-slate-300 font-medium">{row.c}</td>
                  <td className="py-4 px-4 text-slate-500">{row.w}</td>
                  <td className="py-4 px-4 text-slate-500">{row.r}</td>
                  <td className="py-4 px-4 text-indigo-300 font-bold">{row.l}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    },
    // Slide 9: Conclusion
    {
      id: 'conclusion',
      content: (
        <div className="flex flex-col items-center justify-center h-full text-center space-y-12">
          <div className="space-y-6 max-w-4xl">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 mb-4"
            >
              <Trophy className="w-12 h-12 text-indigo-400" />
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              Конкуренты продают <span className="text-red-400">"гадание"</span>.<br />
              Living Tarot продаёт <span className="text-emerald-400">"разговор с мудрым собеседником"</span>
            </h2>
            <p className="text-xl text-slate-400 leading-relaxed">
              Который помнит тебя, говорит голосом и визуализирует ответы — с физическим артефактом (колодой) как точкой входа.
            </p>
          </div>
          
          <div className="p-8 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-2xl shadow-indigo-500/20 max-w-2xl">
            <p className="text-white text-xl font-medium">
              Рынок падает у старых игроков и растёт у AI-решений.<br />
              <span className="text-indigo-200 font-bold">Вы в правильном месте в правильное время.</span>
            </p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 overflow-hidden flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 bg-slate-950/50 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold tracking-tight text-white">Living Tarot <span className="text-slate-500 font-normal">| Analysis</span></span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 font-mono">Slide {currentSlide + 1} / {slides.length}</span>
          <div className="w-32 h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-indigo-500"
              initial={{ width: 0 }}
              animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative">
        <Slide 
          key={slides[currentSlide].id}
          title={slides[currentSlide].title} 
          isActive={true}
        >
          {slides[currentSlide].content}
        </Slide>
      </main>

      {/* Navigation */}
      <footer className="h-20 border-t border-slate-800 flex items-center justify-between px-6 shrink-0 bg-slate-950/50 backdrop-blur-md z-10">
        <button 
          onClick={prevSlide}
          className="p-3 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white disabled:opacity-30"
          disabled={currentSlide === 0}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2 h-2 rounded-full transition-all ${currentSlide === i ? 'w-6 bg-indigo-500' : 'bg-slate-700 hover:bg-slate-600'}`}
            />
          ))}
        </div>

        <button 
          onClick={nextSlide}
          className="p-3 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white disabled:opacity-30"
          disabled={currentSlide === slides.length - 1}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </footer>

      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 blur-[120px] rounded-full" />
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </div>
  );
}
