/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Plus, 
  Map as MapIcon, 
  ChevronLeft, 
  Bookmark, 
  Clock, 
  LayoutGrid,
  ChevronDown,
  User,
  Smile,
  Frown,
  Meh,
  Heart,
  Star,
  X,
  Share2,
  Volume2,
  Play,
  Users,
  Compass,
  Bell,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
type Category = 'Tất cả' | 'Tâm lý' | 'Chữa lành' | 'Chiêm tinh' | 'Thói quen';
type Tab = 'lens' | 'map' | 'blog';

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'reminder' | 'blog';
  articleId?: string;
}

interface Article {
  id: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  category: Exclude<Category, 'Tất cả'>;
  thumbnail: string;
  readTime: string;
  date: string;
  theme: 'dark' | 'light';
}

// --- Mock Data ---
const ARTICLES: Article[] = [
  {
    id: '1',
    title: "Today's New Moon",
    subtitle: "18 MAR: EMOTIONAL INTENTION",
    excerpt: "Right now, there may be a heightened yearning for connection. This is a moment to allow the walls to crumble...",
    content: `
# Today's New Moon

Right now, there may be a heightened yearning for connection. This is a moment to allow the walls to crumble and the vulnerability to happen - and to transcend the ordinary.

You are entering a phase where your emotional depth is your greatest strength. Don't be afraid of what you find in the shadows.

> "The moon does not fight. It attacks no one. It does not worry. It does not try to crush others. It keeps to its course, but by its very nature, it gently influences."

## How to navigate this energy:
1. **Be Vulnerable**: Share a secret with someone you trust.
2. **Set Intentions**: What do you want to grow in the next 28 days?
3. **Listen**: The universe is whispering. Are you quiet enough to hear?
    `,
    category: 'Chiêm tinh',
    thumbnail: 'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&q=80&w=800',
    readTime: '0:16',
    date: '18 MAR',
    theme: 'dark'
  },
  {
    id: '2',
    title: "Fears & Depth",
    subtitle: "YOUR PATTERN REMINDER",
    excerpt: "It's possible you go long periods of time keeping things down - so that on the surface, everything appears to be fine...",
    content: `
# Fears & Depth

It's possible you go long periods of time keeping things down - so that on the surface, everything appears to be fine. But inside you feel alienated and alone, like no one understands you or really knows who you are.

Or instead of being afraid and passive, you might be easily provoked by people and situations and act out because you feel like you're under attack.

## The Path Forward
The key is to realize that your depth is not a burden, but a gift. When you stop hiding your true self, you attract the people who truly resonate with your soul.
    `,
    category: 'Tâm lý',
    thumbnail: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800',
    readTime: '0:12',
    date: '18 MAR',
    theme: 'light'
  },
  {
    id: '3',
    title: "Healing Rhythm",
    subtitle: "DAILY GUIDANCE",
    excerpt: "Your body knows how to heal itself if you provide the right environment of silence and care...",
    content: `
# Healing Rhythm

Healing is not a linear process. It's a rhythm, much like the tides. Some days you feel strong, other days you need to retreat.

## Practices for today:
- **Breathwork**: 4-7-8 breathing for 5 minutes.
- **Hydration**: Drink water with intention.
- **Rest**: Sleep 30 minutes earlier tonight.
    `,
    category: 'Chữa lành',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    readTime: '0:08',
    date: '17 MAR',
    theme: 'light'
  },
  {
    id: '4',
    title: "Atomic Habits",
    subtitle: "SYSTEMS OVER GOALS",
    excerpt: "Small changes in your environment can lead to massive shifts in your long-term behavior...",
    content: `
# Atomic Habits

You do not rise to the level of your goals. You fall to the level of your systems.

## Environmental Design:
- **Visual Cues**: Place your journal on your pillow.
- **Friction**: Hide your phone in another room while working.
- **Reward**: Celebrate the small wins immediately.
    `,
    category: 'Thói quen',
    thumbnail: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
    readTime: '0:10',
    date: '16 MAR',
    theme: 'dark'
  }
];

// --- Components ---

const Calendar = () => {
  const days = [
    { day: 'S', date: 15, active: false },
    { day: 'M', date: 16, active: false },
    { day: 'T', date: 17, active: false },
    { day: 'W', date: 18, active: false },
    { day: 'T', date: 19, active: true },
    { day: 'F', date: 20, active: false },
    { day: 'S', date: 21, active: false },
  ];

  return (
    <div className="flex justify-between px-2 py-4 mb-4">
      {days.map((d, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <span className="text-[11px] font-medium text-app-text-body/40 uppercase">{d.day}</span>
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center transition-all",
            d.active 
              ? "bg-app-accent text-white shadow-lg shadow-app-accent/30" 
              : "text-app-text-header"
          )}>
            <span className="text-sm font-bold">{d.date}</span>
          </div>
          <span className="text-[10px] font-medium text-app-text-body/40">0</span>
        </div>
      ))}
    </div>
  );
};

const DiaryHome = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="flex flex-col items-center justify-center pt-8 md:pt-16 px-6 relative"
  >
    <div className="relative w-64 h-64 md:w-72 md:h-72 mb-10">
      <img 
        src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Sloth.png" 
        alt="Sloth" 
        className="w-full h-full object-contain"
        referrerPolicy="no-referrer"
      />
      <div className="absolute top-4 right-8 flex flex-col gap-1">
        <span className="text-app-accent font-serif text-3xl animate-bounce">z</span>
        <span className="text-app-accent font-serif text-2xl animate-bounce delay-100">z</span>
        <span className="text-app-accent font-serif text-xl animate-bounce delay-200">z</span>
      </div>

      {/* Tree Icon from User Image */}
      <div className="absolute -right-4 top-1/2 -translate-y-1/2">
        <div className="w-14 h-14 rounded-full bg-white shadow-lg flex items-center justify-center border border-black/5 p-1">
          <div className="w-12 h-12 rounded-full bg-[#E8F5E9] flex items-center justify-center overflow-hidden border-2 border-white shadow-inner">
            <img 
              src="https://picsum.photos/seed/tree/100/100" 
              alt="Tree" 
              className="w-full h-full object-cover opacity-80" 
            />
          </div>
        </div>
      </div>
    </div>
    <h2 className="text-2xl mb-3 font-serif">No Post</h2>
    <p className="text-app-text-body/60 text-center font-sans tracking-tight">
      Let's try adding a diary 🥰
    </p>
  </motion.div>
);

const WriteDiary = ({ onBack, onSave }: { onBack: () => void, onSave: () => void }) => {
  const [mood, setMood] = useState<string | null>(null);
  const moods = [
    { icon: Smile, label: 'Vui vẻ', color: 'text-yellow-500 bg-yellow-50' },
    { icon: Heart, label: 'Yêu đời', color: 'text-pink-500 bg-pink-50' },
    { icon: Meh, label: 'Bình thường', color: 'text-blue-500 bg-blue-50' },
    { icon: Frown, label: 'Buồn bã', color: 'text-indigo-500 bg-indigo-50' },
    { icon: Star, label: 'Hứng khởi', color: 'text-purple-500 bg-purple-50' },
  ];

  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 250 }}
      className="fixed inset-0 bg-white z-50 flex flex-col"
    >
      {/* Header */}
      <div className="px-6 pt-14 pb-6 flex items-center justify-between border-b border-black/5">
        <button onClick={onBack} className="p-2 -ml-2 text-app-text-body/60">
          <X size={24} />
        </button>
        <h2 className="text-xl font-serif">Viết Nhật Ký</h2>
        <button 
          onClick={onSave}
          className="bg-app-accent text-white px-5 py-2 rounded-full font-bold text-sm shadow-lg shadow-app-accent/20"
        >
          Lưu
        </button>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-y-auto px-6 py-8 no-scrollbar">
        <div className="mb-10">
          <p className="text-[10px] font-bold uppercase tracking-widest text-app-text-body/40 mb-4">Hôm nay bạn thấy thế nào?</p>
          <div className="flex justify-between">
            {moods.map((m, i) => (
              <button 
                key={i}
                onClick={() => setMood(m.label)}
                className={cn(
                  "flex flex-col items-center gap-2 transition-all",
                  mood === m.label ? "scale-110" : "opacity-40 grayscale"
                )}
              >
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", m.color)}>
                  <m.icon size={24} />
                </div>
                <span className="text-[10px] font-bold">{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <input 
          type="text" 
          placeholder="Tiêu đề ngày hôm nay..." 
          className="w-full text-3xl font-serif mb-6 focus:outline-none placeholder:text-black/10"
        />
        
        <textarea 
          placeholder="Bắt đầu viết những suy nghĩ của bạn..." 
          className="w-full h-64 text-lg font-sans leading-relaxed focus:outline-none placeholder:text-black/10 resize-none"
        />
      </div>

      {/* Toolbar */}
      <div className="p-6 border-t border-black/5 flex items-center gap-6 text-app-text-body/40">
        <button className="flex items-center gap-2 text-sm font-bold">
          <div className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center">
            <Plus size={16} />
          </div>
          Thêm ảnh
        </button>
        <button className="flex items-center gap-2 text-sm font-bold">
          <div className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center">
            <Bookmark size={16} />
          </div>
          Gắn thẻ
        </button>
      </div>
    </motion.div>
  );
};

const BlogFeed = ({ onSelect }: { onSelect: (article: Article) => void }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('Tất cả');
  const categories: Category[] = ['Tất cả', 'Tâm lý', 'Chữa lành', 'Chiêm tinh', 'Thói quen'];

  const filteredArticles = activeCategory === 'Tất cả' 
    ? ARTICLES 
    : ARTICLES.filter(a => a.category === activeCategory);

  return (
    <div className="flex flex-col h-full bg-app-bg">
      {/* Category Tabs */}
      <div className="sticky top-0 z-20 bg-app-bg/80 backdrop-blur-md pt-2 pb-4 px-6 flex gap-3 overflow-x-auto no-scrollbar shrink-0 border-b border-black/5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all border whitespace-nowrap",
              activeCategory === cat 
                ? "bg-app-accent text-white border-app-accent shadow-lg shadow-app-accent/20" 
                : "bg-white text-app-text-body/60 border-black/5"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles List */}
      <div className="flex-1">
        <div className="px-6 space-y-8 pt-4">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelect(article)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-[32px] overflow-hidden mb-5 shadow-sm border border-black/5">
                <img 
                  src={article.thumbnail} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  alt={article.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-app-accent">
                    {article.category}
                  </span>
                </div>
              </div>
              
              <div className="px-1">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2 block text-app-accent opacity-80">
                  {article.subtitle}
                </span>
                <h3 className="text-2xl font-bold mb-3 leading-tight tracking-tight text-app-text-header group-hover:text-app-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm leading-relaxed text-app-text-body/70 line-clamp-2 font-sans mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-4 text-[10px] font-bold tracking-widest text-app-text-body/40 uppercase">
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} />
                    <span>{article.readTime} PHÚT ĐỌC</span>
                  </div>
                  <span>•</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
          
          {filteredArticles.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-app-text-body/40 italic font-serif">Không tìm thấy bài viết nào trong mục này.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BlogDetail = ({ article, onBack }: { article: Article, onBack: () => void }) => {
  return (
    <motion.div 
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 250 }}
      className="fixed inset-0 z-50 overflow-y-auto no-scrollbar bg-white text-app-text-body"
    >
      {/* Header */}
      <div className="relative h-[50vh] w-full">
        <img 
          src={article.thumbnail} 
          alt={article.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent" />
        
        <button 
          onClick={onBack}
          className="absolute top-14 left-6 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-app-text-header shadow-lg active:scale-90 transition-transform"
        >
          <ChevronLeft size={28} />
        </button>

        <div className="absolute bottom-8 left-10 right-10">
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase mb-3 block text-app-accent">
            {article.subtitle}
          </span>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-app-text-header">{article.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-10 py-12 pb-40">
        <div className="markdown-body text-lg leading-relaxed font-sans text-app-text-body/90">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>

        {/* Interaction Footer */}
        <div className="mt-16 pt-10 border-t border-black/5">
          <button className="w-full bg-app-accent text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-app-accent/20 active:scale-95 transition-transform flex items-center justify-center gap-3">
            <Plus size={24} />
            Viết cảm nhận của bạn
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ProfileView = () => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="px-6 pt-8 pb-32"
  >
    <div className="flex flex-col items-center mb-12">
      <div className="w-24 h-24 rounded-[32px] bg-white p-1 shadow-xl mb-4">
        <div className="w-full h-full rounded-[28px] bg-app-accent flex items-center justify-center text-white">
          <User size={48} />
        </div>
      </div>
      <h2 className="text-2xl font-serif">Dương Nguyên Cấn</h2>
      <p className="text-app-text-body/40 text-sm">Thành viên từ tháng 3, 2026</p>
    </div>

    <div className="space-y-4">
      {[
        { icon: Bookmark, label: 'Bài viết đã lưu', count: 12 },
        { icon: Clock, label: 'Lịch sử viết', count: 45 },
        { icon: Star, label: 'Thành tựu', count: 3 },
      ].map((item, i) => (
        <div key={i} className="bg-white p-6 rounded-[28px] flex items-center justify-between shadow-sm border border-black/5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-app-accent/5 flex items-center justify-center text-app-accent">
              <item.icon size={20} />
            </div>
            <span className="font-bold text-app-text-header">{item.label}</span>
          </div>
          <span className="bg-app-accent/10 text-app-accent px-3 py-1 rounded-full text-xs font-bold">{item.count}</span>
        </div>
      ))}
    </div>
  </motion.div>
);

const NotificationToast = ({ notification, onClose, onClick }: { 
  notification: Notification, 
  onClose: () => void,
  onClick?: () => void
}) => (
  <motion.div
    initial={{ x: 400, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    exit={{ x: 400, opacity: 0 }}
    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    className="fixed top-6 right-6 z-[100] w-[320px]"
  >
    <div 
      onClick={onClick}
      className={cn(
        "bg-white/95 backdrop-blur-xl border border-black/5 shadow-2xl rounded-2xl p-4 flex items-center gap-4 relative",
        onClick && "cursor-pointer active:scale-[0.98] transition-transform"
      )}
    >
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-2 right-2 p-1 rounded-full hover:bg-black/5 text-gray-400 transition-colors"
      >
        <X size={14} />
      </button>
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm",
        notification.type === 'success' ? "bg-green-100 text-green-600" : 
        notification.type === 'reminder' ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"
      )}>
        <Bell size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-xs font-bold text-app-text-header truncate">{notification.title}</p>
          {notification.type === 'blog' && (
            <span className="px-1.5 py-0.5 rounded-full bg-app-accent/10 text-app-accent text-[8px] font-bold uppercase tracking-wider">Mới</span>
          )}
        </div>
        <p className="text-[11px] text-app-text-body/60 truncate">{notification.message}</p>
      </div>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }} 
        className="p-1 text-app-text-body/20 hover:text-app-text-body/60 transition-colors"
      >
        <X size={16} />
      </button>
    </div>
  </motion.div>
);

const NotificationCenter = ({ notifications, onClose, onRead, onAction }: { 
  notifications: Notification[], 
  onClose: () => void,
  onRead: (id: string) => void,
  onAction: (notification: Notification) => void
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60] flex justify-end"
    onClick={onClose}
  >
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="w-full max-w-[340px] bg-white h-full shadow-2xl flex flex-col border-l border-black/5"
      onClick={e => e.stopPropagation()}
    >
      <div className="px-6 pt-14 pb-6 border-b border-black/5 flex items-center justify-between">
        <h2 className="text-xl font-serif">Thông báo</h2>
        <button onClick={onClose} className="p-2 -mr-2 text-app-text-body/40">
          <X size={20} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full opacity-20">
            <Bell size={48} className="mb-4" />
            <p className="font-serif">Không có thông báo nào</p>
          </div>
        ) : (
          <>
            {notifications.map(n => (
              <button 
                key={n.id} 
                onClick={() => {
                  onRead(n.id);
                  onAction(n);
                }}
                className={cn(
                  "w-full text-left p-4 rounded-2xl border transition-all active:scale-[0.98]",
                  n.read ? "bg-white border-black/5 opacity-60" : "bg-app-accent/5 border-app-accent/10 shadow-sm"
                )}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-app-accent">{n.type}</span>
                  <span className="text-[9px] text-app-text-body/40">{n.time}</span>
                </div>
                <p className="text-sm font-bold text-app-text-header mb-1">{n.title}</p>
                <p className="text-xs text-app-text-body/60 line-clamp-2 leading-relaxed">{n.message}</p>
                {n.articleId && (
                  <div className="mt-2 flex items-center gap-1 text-[10px] font-bold text-app-accent">
                    Xem bài viết <ChevronLeft size={10} className="rotate-180" />
                  </div>
                )}
              </button>
            ))}
          </>
        )}
      </div>
    </motion.div>
  </motion.div>
);

const LandingPage = ({ onEnter, onShowPopup }: { onEnter: () => void, onShowPopup: () => void }) => {
  return (
    <div className="min-h-screen w-full bg-[#fdfcfb] flex flex-col items-center justify-center p-10 text-center relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-app-accent/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-app-accent/5 rounded-full blur-3xl animate-pulse delay-700" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10"
      >
        <div className="w-24 h-24 bg-app-accent rounded-[32px] mx-auto mb-8 flex items-center justify-center text-white shadow-2xl shadow-app-accent/30">
          <Sparkles size={48} />
        </div>
        <h1 className="text-5xl font-serif mb-6 tracking-tight text-app-text-header">Dương Nguyên Cấn</h1>
        <p className="text-xl text-app-text-body/60 font-serif italic mb-12 max-w-md mx-auto leading-relaxed">
          "Nơi những tâm hồn đồng điệu tìm thấy sự bình yên giữa dòng đời hối hả."
        </p>
        
        <button 
          onClick={onEnter}
          className="group relative px-10 py-5 bg-app-text-header text-white rounded-2xl font-bold text-lg overflow-hidden transition-all active:scale-95 shadow-xl hover:shadow-2xl"
        >
          <span className="relative z-10 flex items-center gap-3">
            Khám phá ngay
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-app-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </button>
      </motion.div>

      <div className="absolute bottom-10 left-0 right-0 text-center text-[10px] font-bold tracking-[0.3em] uppercase text-app-text-body/20">
        © 2026 • Crafted with Soul
      </div>
    </div>
  );
};

const WelcomePopup = ({ onClose }: { onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100] flex items-center justify-center p-6"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.9, opacity: 0, y: 20 }}
      className="bg-white w-full max-w-sm rounded-[40px] overflow-hidden shadow-2xl"
      onClick={e => e.stopPropagation()}
    >
      <div className="h-48 bg-app-accent relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
        <Sparkles size={80} className="text-white relative z-10 animate-pulse" />
      </div>
      <div className="p-10 text-center">
        <h2 className="text-3xl font-serif mb-4 text-app-text-header">Chào mừng bạn!</h2>
        <p className="text-app-text-body/60 mb-8 leading-relaxed font-serif italic">
          Chúng mình vừa cập nhật những bài viết mới nhất về hành trình chữa lành. Bạn đã sẵn sàng khám phá chưa?
        </p>
        <button 
          onClick={onClose}
          className="w-full bg-app-text-header text-white py-5 rounded-2xl font-bold text-lg shadow-xl active:scale-95 transition-transform"
        >
          Bắt đầu thôi ✨
        </button>
      </div>
    </motion.div>
  </motion.div>
);

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');
  const [showPopup, setShowPopup] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('lens');
  const [isWriting, setIsWriting] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: 'Nhắc nhở viết nhật ký',
      message: 'Đã đến lúc ghi lại những cảm xúc của ngày hôm nay rồi bạn ơi! 🥰',
      time: '10:00 AM',
      read: false,
      type: 'reminder'
    },
    {
      id: '2',
      title: 'Bài viết mới cho bạn',
      message: 'Khám phá năng lượng của kỳ Trăng Mới hôm nay trong mục Blog nhé.',
      time: '09:15 AM',
      read: true,
      type: 'info',
      articleId: '1'
    }
  ]);
  const [activeToast, setActiveToast] = useState<Notification | null>(null);

  const handleNotificationAction = (n: Notification) => {
    if (n.articleId) {
      const article = ARTICLES.find(a => a.id === n.articleId);
      if (article) {
        setSelectedArticle(article);
        setActiveTab('blog');
        setView('app');
        setIsNotificationsOpen(false);
        setActiveToast(null);
      }
    }
  };

  const triggerBlogNotification = () => {
    const newNotif: Notification = {
      id: 'blog-' + Date.now(),
      title: 'BÀI VIẾT MỚI 🌿',
      message: 'Khám phá "Năng lượng Trăng Mới" - Bài viết đặc biệt dành riêng cho bạn hôm nay.',
      time: 'Vừa xong',
      read: false,
      type: 'blog',
      articleId: '1'
    };
    setNotifications(prev => [newNotif, ...prev]);
    setActiveToast(newNotif);
    setTimeout(() => setActiveToast(null), 6000);
  };

  useEffect(() => {
    if (view === 'landing') {
      const timer = setTimeout(() => {
        setShowPopup(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const handleClosePopup = () => {
    setShowPopup(false);
    // Trigger notification after popup closes
    setTimeout(() => {
      triggerBlogNotification();
    }, 1000);
  };

  const handleEnterApp = () => {
    setView('app');
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const triggerDemoNotification = () => {
    const newNotif: Notification = {
      id: Date.now().toString(),
      title: 'Thành công!',
      message: 'Nhật ký của bạn đã được lưu an toàn. ✨',
      time: 'Vừa xong',
      read: false,
      type: 'success'
    };
    setNotifications(prev => [newNotif, ...prev]);
    setActiveToast(newNotif);
    setTimeout(() => setActiveToast(null), 4000);
  };

  useEffect(() => {
    if (selectedArticle || isWriting || isNotificationsOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedArticle, isWriting, isNotificationsOpen]);

  return (
    <div className="min-h-screen w-full bg-gray-50 flex justify-center overflow-x-hidden">
      <AnimatePresence>
        {view === 'landing' && (
          <motion.div 
            key="landing"
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100]"
          >
            <LandingPage onEnter={handleEnterApp} onShowPopup={() => setShowPopup(true)} />
            {showPopup && <WelcomePopup onClose={handleClosePopup} />}
          </motion.div>
        )}
      </AnimatePresence>

      {/* External Notifications (Outside Mobile Frame) */}
      <AnimatePresence>
        {activeToast && (
          <NotificationToast 
            notification={activeToast} 
            onClose={() => setActiveToast(null)} 
            onClick={() => handleNotificationAction(activeToast)}
          />
        )}
      </AnimatePresence>

      <div className="min-h-screen w-full max-w-md relative bg-app-bg flex flex-col shadow-2xl shadow-black/10 overflow-hidden">
        {/* Simulated Status Bar (Always Visible) */}
        <div className="px-6 pt-4 pb-2 shrink-0 safe-top z-[50] bg-app-bg/80 backdrop-blur-md">
          <div className="flex justify-between items-center text-[11px] font-bold text-app-text-header">
            <span>10:20</span>
            <div className="flex items-center gap-1.5">
              <div className="flex gap-0.5">
                <div className="w-0.5 h-1.5 bg-app-text-header rounded-full" />
                <div className="w-0.5 h-2 bg-app-text-header rounded-full" />
                <div className="w-0.5 h-2.5 bg-app-text-header rounded-full" />
                <div className="w-0.5 h-3 bg-app-text-header rounded-full" />
              </div>
              <div className="w-5 h-2.5 border border-app-text-header/30 rounded-[2px] relative">
                <div className="absolute inset-[1px] bg-app-text-header rounded-[1px] w-[70%]" />
                <div className="absolute -right-1 top-0.5 w-0.5 h-1 bg-app-text-header/30 rounded-r-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Header (Only on Diary/Profile) */}
        {activeTab === 'lens' && (
          <header className="px-6 pb-4 shrink-0">
            <div className="flex items-center justify-between mb-8 mt-4">
              <h1 className="text-2xl md:text-3xl font-serif font-medium tracking-tight truncate pr-4">
                Hi DƯƠNG NGUYÊN CẤ...
              </h1>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsNotificationsOpen(true)}
                  className="relative w-10 h-10 rounded-full bg-white shadow-sm border border-black/5 flex items-center justify-center text-app-text-body/60 active:scale-95 transition-transform"
                >
                  <Bell size={20} />
                  {notifications.some(n => !n.read) && (
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                  )}
                </button>
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-black border-2 border-white shadow-sm overflow-hidden shrink-0" />
              </div>
            </div>
            
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="font-serif italic text-app-text-body/50 text-base">Thurday • Mar 19, 2026</span>
              <button className="flex items-center gap-1 text-app-text-body/60 font-medium active:scale-95 transition-transform">
                Latest <ChevronDown size={14} />
              </button>
            </div>
          </header>
        )}

        {/* Main Content */}
        <main className="relative flex-1 w-full overflow-y-auto no-scrollbar pb-32">
          <AnimatePresence mode="wait">
            {activeTab === 'lens' && (
              <motion.div 
                key="lens" 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                className="w-full"
              >
                <div className="px-4">
                  <Calendar />
                </div>
                <DiaryHome />
              </motion.div>
            )}
            
            {activeTab === 'blog' && (
              <BlogFeed key="blog" onSelect={setSelectedArticle} />
            )}

            {activeTab === 'map' && (
              <motion.div 
                key="map"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center pt-32 px-12 text-center"
              >
                <div className="w-20 h-20 bg-app-accent/10 rounded-full flex items-center justify-center text-app-accent mb-6">
                  <MapIcon size={40} />
                </div>
                <p className="text-app-text-body/40 italic font-serif text-lg">Bản đồ sắp ra mắt...</p>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Overlays */}
        <AnimatePresence>
          {selectedArticle && (
            <BlogDetail 
              article={selectedArticle} 
              onBack={() => setSelectedArticle(null)} 
            />
          )}
          {isWriting && (
            <WriteDiary onBack={() => setIsWriting(false)} onSave={() => {
              setIsWriting(false);
              triggerDemoNotification();
            }} />
          )}
        </AnimatePresence>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-xl border-t border-black/5 px-8 py-4 pb-10 flex justify-between items-center z-40">
          {[
            { id: 'lens', label: 'Nhật ký', icon: LayoutGrid },
            { id: 'write', label: 'Viết', icon: Plus, isAction: true },
            { id: 'map', label: 'Bản đồ', icon: MapIcon },
            { id: 'blog', label: 'Blog', icon: Compass },
          ].map((item) => {
            if (item.isAction) {
              return (
                <button 
                  key={item.id}
                  onClick={() => setIsWriting(true)}
                  className="w-12 h-12 rounded-full bg-[#6B7280] text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform shrink-0"
                >
                  <Plus size={24} />
                </button>
              );
            }
            return (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={cn(
                  "flex flex-col items-center gap-1 transition-all w-12 h-12 rounded-full active:scale-95 flex items-center justify-center",
                  activeTab === item.id ? "bg-app-accent text-white shadow-lg shadow-app-accent/30" : "text-gray-400"
                )}
              >
                <item.icon size={24} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Notifications outside the mobile frame */}
      <AnimatePresence>
        {activeToast && (
          <NotificationToast 
            notification={activeToast} 
            onClose={() => setActiveToast(null)} 
            onClick={() => handleNotificationAction(activeToast)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isNotificationsOpen && (
          <NotificationCenter 
            notifications={notifications} 
            onClose={() => setIsNotificationsOpen(false)}
            onRead={markAsRead}
            onAction={handleNotificationAction}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
