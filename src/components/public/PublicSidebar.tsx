import React, { useState, useRef, useEffect } from 'react';
import { Volume2, Square, Play, Pause, User, BookOpen } from 'lucide-react';
import { Language, SiteSettings } from '../../types';
import { getPortalStrings } from '../../i18n/portalStrings';
import { formatNumber } from '../../i18n/translations';
import { startAnthemFallbackSynth, AnthemSynthController } from '../../utils/anthemFallbackSynth';

const OFFICIAL_ANTHEM_MP3 =
  'https://upload.wikimedia.org/wikipedia/commons/transcoded/b/bc/Amar_Sonar_Bangla_-_official_vocal_music_of_the_National_anthem_of_Bangladesh.ogg/Amar_Sonar_Bangla_-_official_vocal_music_of_the_National_anthem_of_Bangladesh.ogg.mp3';
const OFFICIAL_ANTHEM_OGG =
  'https://upload.wikimedia.org/wikipedia/commons/b/bc/Amar_Sonar_Bangla_-_official_vocal_music_of_the_National_anthem_of_Bangladesh.ogg';

const ANTHEM_LYRICS_BN = [
  'আমার সোনার বাংলা, আমি তোমায় ভালোবাসি।',
  'চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি॥',
  'ও মা, ফাগুনে তোর আমের বনে ঘ্রাণে পাগল করে,',
  'মরি হায়, হায় রে—',
  'ও মা, অঘ্রাণে তোর ভরা ক্ষেতে আমি কী দেখেছি মধুর হাসি॥',
  'কী শোভা, কী ছায়া গো, কী স্নেহ, কী মায়া গো—',
  'কী আঁচল বিছায়েছ বটের মূলে, নদীর কূলে কূলে।',
  'মা, তোর মুখের বাণী আমার কানে লাগে সুধার মতো,',
  'মরি হায়, হায় রে—',
  'মা, তোর বদনখানি মলিন হলে, ও মা, আমি নয়নজলে ভাসি॥'
];

const ANTHEM_LYRICS_EN = [
  'My Bengal of gold, I love you.',
  'Forever your skies, your air set my heart in tune as if it were a flute.',
  'In spring, O mother mine, the fragrance from your mango groves makes me wild with joy,',
  'Ah, what a thrill!',
  'In autumn, O mother mine, in the full blossomed paddy fields I have seen spread all over sweet smiles.',
  'Ah, what beauty, what shades, what an affection, and what a tenderness!',
  'What a quilt have you spread at the feet of banyan trees and along the banks of rivers!',
  'O mother mine, words from your lips are like nectar to my ears.',
  'Ah, what a thrill!',
  'If sadness, O mother mine, casts a gloom on your face, my eyes are filled with tears!'
];

interface PublicSidebarProps {
  lang: Language;
  siteSettings: SiteSettings;
  onReadLeaderMessage: (role: 'chairman' | 'superintendent') => void;
}

export const PublicSidebar: React.FC<PublicSidebarProps> = ({
  lang,
  siteSettings,
  onReadLeaderMessage
}) => {
  const p = getPortalStrings(lang);
  const [isPlayingAnthem, setIsPlayingAnthem] = useState(false);
  const [isSynthFallback, setIsSynthFallback] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showLyrics, setShowLyrics] = useState(false);
  const [chairmanImgErr, setChairmanImgErr] = useState(false);
  const [superImgErr, setSuperImgErr] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<AnthemSynthController | null>(null);

  const stopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (synthRef.current) {
      synthRef.current.stop();
      synthRef.current = null;
    }
    setIsPlayingAnthem(false);
    setIsSynthFallback(false);
    setCurrentTime(0);
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (synthRef.current) {
        synthRef.current.stop();
      }
    };
  }, []);

  const launchSynthFallback = async () => {
    try {
      if (synthRef.current) {
        synthRef.current.stop();
      }
      const ctrl = await startAnthemFallbackSynth(() => {
        setIsPlayingAnthem(false);
        setIsSynthFallback(false);
        synthRef.current = null;
      });
      synthRef.current = ctrl;
      setIsSynthFallback(true);
      setIsPlayingAnthem(true);
    } catch {
      setIsPlayingAnthem(false);
    }
  };

  const togglePlayPause = async () => {
    if (isPlayingAnthem) {
      if (isSynthFallback) {
        stopAllAudio();
      } else if (audioRef.current) {
        audioRef.current.pause();
        setIsPlayingAnthem(false);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      await launchSynthFallback();
      return;
    }

    try {
      setIsSynthFallback(false);
      await audio.play();
      setIsPlayingAnthem(true);
    } catch {
      await launchSynthFallback();
    }
  };

  const formatTimer = (sec: number) => {
    const safe = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
    const mins = String(Math.floor(safe / 60)).padStart(2, '0');
    const rem = String(safe % 60).padStart(2, '0');
    return `${formatNumber(mins, lang)}:${formatNumber(rem, lang)}`;
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const chairman = {
    nameBn: siteSettings.chairmanNameBn,
    nameEn: siteSettings.chairmanNameEn,
    titleBn: siteSettings.chairmanTitleBn,
    titleEn: siteSettings.chairmanTitleEn,
    image: siteSettings.chairmanImage,
    shortBn: siteSettings.chairmanShortBn,
    shortEn: siteSettings.chairmanShortEn
  };
  const superintendent = {
    nameBn: siteSettings.superNameBn,
    nameEn: siteSettings.superNameEn,
    titleBn: siteSettings.superTitleBn,
    titleEn: siteSettings.superTitleEn,
    image: siteSettings.superImage,
    shortBn: siteSettings.superShortBn,
    shortEn: siteSettings.superShortEn
  };

  return (
    <aside className="space-y-6">
      {/* 1. Chairman Message Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
        <div className="bg-[#0F5132] text-white px-4 py-2.5 text-sm font-bold">
          {p.chairmanMessageTitle}
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            {!chairmanImgErr ? (
              <img
                src={chairman.image}
                alt={lang === 'bn' ? chairman.nameBn : chairman.nameEn}
                referrerPolicy="no-referrer"
                onError={() => setChairmanImgErr(true)}
                className="w-16 h-16 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-[#0F5132] dark:text-emerald-400 shrink-0">
                <User className="w-7 h-7" />
              </div>
            )}
            <div className="min-w-0">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {lang === 'bn' ? chairman.nameBn : chairman.nameEn}
              </h4>
              <p className="text-xs text-[#0F5132] dark:text-emerald-400 font-medium">
                {lang === 'bn' ? chairman.titleBn : chairman.titleEn}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'bn' ? chairman.shortBn : chairman.shortEn}
          </p>
          <button
            type="button"
            onClick={() => onReadLeaderMessage('chairman')}
            className="text-xs font-semibold text-[#D97706] hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer"
          >
            {p.readFullMessageBtn} →
          </button>
        </div>
      </div>

      {/* 2. Principal Message Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
        <div className="bg-[#14532D] text-white px-4 py-2.5 text-sm font-bold">
          {p.superMessageTitle}
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            {!superImgErr ? (
              <img
                src={superintendent.image}
                alt={lang === 'bn' ? superintendent.nameBn : superintendent.nameEn}
                referrerPolicy="no-referrer"
                onError={() => setSuperImgErr(true)}
                className="w-16 h-16 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-[#0F5132] dark:text-emerald-400 shrink-0">
                <User className="w-7 h-7" />
              </div>
            )}
            <div className="min-w-0">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                {lang === 'bn' ? superintendent.nameBn : superintendent.nameEn}
              </h4>
              <p className="text-xs text-[#0F5132] dark:text-emerald-400 font-medium">
                {lang === 'bn' ? superintendent.titleBn : superintendent.titleEn}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {lang === 'bn' ? superintendent.shortBn : superintendent.shortEn}
          </p>
          <button
            type="button"
            onClick={() => onReadLeaderMessage('superintendent')}
            className="text-xs font-semibold text-[#D97706] hover:text-amber-700 dark:hover:text-amber-300 transition-colors cursor-pointer"
          >
            {p.readFullMessageBtn} →
          </button>
        </div>
      </div>

      {/* 3. National Anthem (Official Recording + Offline Melody Fallback + Full Lyrics) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
        <div className="bg-[#14532D] text-white px-4 py-2.5 text-sm font-bold flex items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-amber-300" />
            <span>{p.anthemTitle}</span>
          </span>
          <span className="text-[10px] font-medium text-emerald-200">
            {lang === 'bn' ? 'আমার সোনার বাংলা' : 'Amar Sonar Bangla'}
          </span>
        </div>

        <audio
          ref={audioRef}
          preload="none"
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
          onEnded={() => stopAllAudio()}
          onError={() => {
            if (isPlayingAnthem && !isSynthFallback) {
              void launchSynthFallback();
            }
          }}
        >
          <source src={OFFICIAL_ANTHEM_MP3} type="audio/mpeg" />
          <source src={OFFICIAL_ANTHEM_OGG} type="audio/ogg" />
        </audio>

        <div className="p-4 space-y-3">
          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0F5132] dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${isSynthFallback ? 100 : progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10px] font-numeric text-slate-500 dark:text-slate-400">
              <span>
                {isSynthFallback
                  ? lang === 'bn'
                    ? 'অফলাইন যন্ত্রসংগীত চালু'
                    : 'Offline instrumental active'
                  : formatTimer(currentTime)}
              </span>
              <span>{duration > 0 ? formatTimer(duration) : formatTimer(175)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={togglePlayPause}
              className={`flex-1 min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                isPlayingAnthem
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : 'bg-[#0F5132] hover:bg-[#14532D] text-white'
              }`}
            >
              {isPlayingAnthem ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'বিরতি' : 'Pause'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{p.anthemPlayBtn}</span>
                </>
              )}
            </button>

            {isPlayingAnthem && (
              <button
                type="button"
                onClick={stopAllAudio}
                className="min-h-[40px] px-3 py-2 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
                aria-label={p.anthemStopBtn}
              >
                <Square className="w-3 h-3" />
                <span>{p.anthemStopBtn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowLyrics((prev) => !prev)}
              className="min-h-[40px] px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{p.anthemLyricsBtn}</span>
            </button>
          </div>

          {showLyrics && (
            <div className="p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 leading-relaxed space-y-1 max-h-60 overflow-y-auto">
              {(lang === 'bn' ? ANTHEM_LYRICS_BN : ANTHEM_LYRICS_EN).map((line, idx) => (
                <p
                  key={idx}
                  className={idx < 2 ? 'font-semibold text-[#0F5132] dark:text-emerald-400' : ''}
                >
                  {line}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
