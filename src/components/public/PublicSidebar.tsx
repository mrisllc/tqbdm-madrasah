import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink, PhoneCall, Volume2, Square, User, BookOpen } from 'lucide-react';
import { Language, SiteSettings } from '../../types';
import { govtLinks, emergencyHotlines } from '../../data/institutionalData';
import { getPortalStrings } from '../../i18n/portalStrings';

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
  const [showLyrics, setShowLyrics] = useState(false);
  const [chairmanImgErr, setChairmanImgErr] = useState(false);
  const [superImgErr, setSuperImgErr] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const stopAnthem = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlayingAnthem(false);
  };

  const playAnthem = () => {
    if (isPlayingAnthem) {
      stopAnthem();
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      setIsPlayingAnthem(true);

      // Opening instrumental motif of "Amar Sonar Bangla"
      const notes = [
        { freq: 261.63, dur: 0.45 },
        { freq: 293.66, dur: 0.45 },
        { freq: 329.63, dur: 0.6 },
        { freq: 329.63, dur: 0.45 },
        { freq: 392.0, dur: 0.5 },
        { freq: 349.23, dur: 0.45 },
        { freq: 329.63, dur: 0.6 },
        { freq: 293.66, dur: 0.45 },
        { freq: 261.63, dur: 0.8 }
      ];

      let time = ctx.currentTime + 0.05;
      notes.forEach((n) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.freq, time);
        gain.gain.setValueAtTime(0.001, time);
        gain.gain.exponentialRampToValueAtTime(0.12, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, time + n.dur - 0.02);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(time);
        osc.stop(time + n.dur);
        time += n.dur;
      });

      timerRef.current = window.setTimeout(() => {
        stopAnthem();
      }, 4800);
    } catch {
      setIsPlayingAnthem(false);
    }
  };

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
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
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
                className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#0F5132] shrink-0">
                <User className="w-7 h-7" />
              </div>
            )}
            <div className="min-w-0">
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                {lang === 'bn' ? chairman.nameBn : chairman.nameEn}
              </h4>
              <p className="text-xs text-[#0F5132] font-medium">
                {lang === 'bn' ? chairman.titleBn : chairman.titleEn}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === 'bn' ? chairman.shortBn : chairman.shortEn}
          </p>
          <button
            onClick={() => onReadLeaderMessage('chairman')}
            className="text-xs font-semibold text-[#D97706] hover:text-amber-700 transition-colors cursor-pointer"
          >
            {p.readFullMessageBtn} →
          </button>
        </div>
      </div>

      {/* 2. Superintendent Message Card */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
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
                className="w-16 h-16 rounded-lg object-cover border border-slate-200 shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#0F5132] shrink-0">
                <User className="w-7 h-7" />
              </div>
            )}
            <div className="min-w-0">
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                {lang === 'bn' ? superintendent.nameBn : superintendent.nameEn}
              </h4>
              <p className="text-xs text-[#0F5132] font-medium">
                {lang === 'bn' ? superintendent.titleBn : superintendent.titleEn}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            {lang === 'bn' ? superintendent.shortBn : superintendent.shortEn}
          </p>
          <button
            onClick={() => onReadLeaderMessage('superintendent')}
            className="text-xs font-semibold text-[#D97706] hover:text-amber-700 transition-colors cursor-pointer"
          >
            {p.readFullMessageBtn} →
          </button>
        </div>
      </div>

      {/* 3. Important Government Links */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="bg-[#0F5132] text-white px-4 py-2.5 text-sm font-bold">
          {p.govtLinksTitle}
        </div>
        <ul className="divide-y divide-slate-100">
          {govtLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 text-xs font-medium text-slate-700 hover:bg-emerald-50/70 hover:text-[#0F5132] transition-colors"
              >
                <span>{lang === 'bn' ? link.titleBn : link.titleEn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* 4. National Anthem & Emergency Hotlines */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
        <div className="bg-[#14532D] text-white px-4 py-2.5 text-sm font-bold">
          {p.anthemTitle}
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <button
              onClick={playAnthem}
              className={`flex-1 min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isPlayingAnthem
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-[#0F5132] hover:bg-[#14532D] text-white'
              }`}
            >
              {isPlayingAnthem ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-4 h-4" />}
              <span>{isPlayingAnthem ? p.anthemStopBtn : p.anthemPlayBtn}</span>
            </button>
            <button
              onClick={() => setShowLyrics(!showLyrics)}
              className="min-h-[40px] px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{p.anthemLyricsBtn}</span>
            </button>
          </div>
          {showLyrics && (
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 leading-relaxed space-y-1">
              {lang === 'bn' ? (
                <>
                  <p className="font-semibold text-[#0F5132]">আমার সোনার বাংলা, আমি তোমায় ভালোবাসি।</p>
                  <p>চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি॥</p>
                </>
              ) : (
                <>
                  <p className="font-semibold text-[#0F5132]">Amar Sonar Bangla, Ami Tomay Bhalobashi.</p>
                  <p>Chirodin tomar akash, tomar batash, amar prane bajay banshi.</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Hotlines */}
        <div className="border-t border-slate-200 px-4 py-3 bg-slate-50/70">
          <h4 className="text-xs font-bold text-[#0F5132] mb-2.5 flex items-center gap-1.5">
            <PhoneCall className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{p.hotlinesTitle}</span>
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {emergencyHotlines.map((hot) => (
              <div
                key={hot.id}
                className="p-2.5 bg-white border border-slate-200 rounded-lg flex flex-col"
              >
                <span className="text-base font-bold font-numeric text-[#0F5132]">
                  {lang === 'bn' ? hot.codeBn : hot.codeEn}
                </span>
                <span className="text-[11px] text-slate-600 leading-tight mt-0.5">
                  {lang === 'bn' ? hot.labelBn : hot.labelEn}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
