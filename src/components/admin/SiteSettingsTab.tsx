import React, { useState } from 'react';
import { Save, RotateCcw, CheckCircle2, Upload } from 'lucide-react';
import { Language, SiteSettings } from '../../types';
import { validatePhotoFile } from '../../services/admissionService';
import { getPortalModulesStrings } from '../../i18n/portalModulesStrings';

interface SiteSettingsTabProps {
  lang: Language;
  settings: SiteSettings;
  onSaveSettings: (updated: SiteSettings) => void;
  onResetSettings: () => void;
}

export const SiteSettingsTab: React.FC<SiteSettingsTabProps> = ({
  lang,
  settings,
  onSaveSettings,
  onResetSettings
}) => {
  const m = getPortalModulesStrings(lang);
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [saved, setSaved] = useState(false);
  const [imgErr, setImgErr] = useState<string | null>(null);

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'logoUrl' | 'chairmanImage' | 'superImage'
  ) => {
    setImgErr(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await validatePhotoFile(file, lang);
    if (!res.valid || !res.dataUrl) {
      setImgErr(res.error || 'Invalid image');
      return;
    }
    setDraft((prev) => ({ ...prev, [field]: res.dataUrl }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <h3 className="text-sm font-bold text-[#0F5132]">{m.settingsTitle}</h3>
        <button
          type="button"
          onClick={() => {
            onResetSettings();
            setSaved(true);
          }}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{m.resetSettingsBtn}</span>
        </button>
      </div>

      {imgErr && <div className="p-2.5 bg-rose-50 border border-rose-200 rounded text-xs text-rose-700">{imgErr}</div>}
      {saved && (
        <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{m.settingsSavedMsg}</span>
        </div>
      )}

      {/* Institution Identity & Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          value={draft.madrasahNameBn}
          onChange={(e) => setDraft({ ...draft, madrasahNameBn: e.target.value })}
          placeholder={lang === 'bn' ? 'মাদ্রাসার নাম (বাংলা)' : 'Madrasah Name (BN)'}
          className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
        />
        <input
          type="text"
          value={draft.madrasahNameEn}
          onChange={(e) => setDraft({ ...draft, madrasahNameEn: e.target.value })}
          placeholder={lang === 'bn' ? 'মাদ্রাসার নাম (ইংরেজি)' : 'Madrasah Name (EN)'}
          className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
        />
        <input
          type="text"
          value={draft.phoneBn}
          onChange={(e) => setDraft({ ...draft, phoneBn: e.target.value })}
          placeholder={lang === 'bn' ? 'মোবাইল নম্বর (বাংলা)' : 'Phone (BN)'}
          className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
        />
        <input
          type="text"
          value={draft.phone}
          onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
          placeholder={lang === 'bn' ? 'মোবাইল নম্বর (ইংরেজি)' : 'Phone (EN)'}
          className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
        />
        <input
          type="email"
          value={draft.email}
          onChange={(e) => setDraft({ ...draft, email: e.target.value })}
          placeholder="Email"
          className="px-3 py-2 text-xs font-numeric border border-slate-300 rounded-lg"
        />
        <label className="px-3 py-2 text-xs border border-dashed border-slate-300 rounded-lg bg-slate-50 flex items-center justify-between cursor-pointer">
          <span className="flex items-center gap-1.5 font-semibold text-slate-700">
            <Upload className="w-3.5 h-3.5 text-[#0F5132]" />
            <span>{lang === 'bn' ? 'লোগো আপলোড (JPG/PNG)' : 'Upload Logo (JPG/PNG)'}</span>
          </span>
          <input type="file" accept=".jpg,.jpeg,.png" onChange={(e) => handleImageUpload(e, 'logoUrl')} className="hidden" />
        </label>
        <input
          type="text"
          value={draft.addressBn}
          onChange={(e) => setDraft({ ...draft, addressBn: e.target.value })}
          placeholder={lang === 'bn' ? 'ঠিকানা (বাংলা)' : 'Address (BN)'}
          className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
        />
        <input
          type="text"
          value={draft.addressEn}
          onChange={(e) => setDraft({ ...draft, addressEn: e.target.value })}
          placeholder={lang === 'bn' ? 'ঠিকানা (ইংরেজি)' : 'Address (EN)'}
          className="px-3 py-2 text-xs border border-slate-300 rounded-lg"
        />
      </div>

      {/* Chairman & Superintendent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-[#0F5132]">{lang === 'bn' ? 'সভাপতির তথ্য ও বাণী' : 'Chairman Info & Message'}</h4>
            <label className="text-[11px] font-semibold text-[#D97706] cursor-pointer">
              {lang === 'bn' ? 'ছবি পরিবর্তন' : 'Change Photo'}
              <input type="file" accept=".jpg,.jpeg,.png" onChange={(e) => handleImageUpload(e, 'chairmanImage')} className="hidden" />
            </label>
          </div>
          <input
            type="text"
            value={draft.chairmanNameBn}
            onChange={(e) => setDraft({ ...draft, chairmanNameBn: e.target.value })}
            placeholder="Chairman Name (BN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
          <input
            type="text"
            value={draft.chairmanNameEn}
            onChange={(e) => setDraft({ ...draft, chairmanNameEn: e.target.value })}
            placeholder="Chairman Name (EN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
          <textarea
            rows={2}
            value={draft.chairmanShortBn}
            onChange={(e) => setDraft({ ...draft, chairmanShortBn: e.target.value })}
            placeholder="Message (BN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
          <textarea
            rows={2}
            value={draft.chairmanShortEn}
            onChange={(e) => setDraft({ ...draft, chairmanShortEn: e.target.value })}
            placeholder="Message (EN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-[#0F5132]">{lang === 'bn' ? 'সুপারিনটেনডেন্টের তথ্য ও বাণী' : 'Superintendent Info & Message'}</h4>
            <label className="text-[11px] font-semibold text-[#D97706] cursor-pointer">
              {lang === 'bn' ? 'ছবি পরিবর্তন' : 'Change Photo'}
              <input type="file" accept=".jpg,.jpeg,.png" onChange={(e) => handleImageUpload(e, 'superImage')} className="hidden" />
            </label>
          </div>
          <input
            type="text"
            value={draft.superNameBn}
            onChange={(e) => setDraft({ ...draft, superNameBn: e.target.value })}
            placeholder="Superintendent Name (BN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
          <input
            type="text"
            value={draft.superNameEn}
            onChange={(e) => setDraft({ ...draft, superNameEn: e.target.value })}
            placeholder="Superintendent Name (EN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
          <textarea
            rows={2}
            value={draft.superShortBn}
            onChange={(e) => setDraft({ ...draft, superShortBn: e.target.value })}
            placeholder="Message (BN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
          <textarea
            rows={2}
            value={draft.superShortEn}
            onChange={(e) => setDraft({ ...draft, superShortEn: e.target.value })}
            placeholder="Message (EN)"
            className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded bg-white"
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold bg-[#0F5132] hover:bg-[#14532D] text-white rounded-lg cursor-pointer"
      >
        <Save className="w-4 h-4" />
        <span>{m.saveSettingsBtn}</span>
      </button>
    </form>
  );
};
