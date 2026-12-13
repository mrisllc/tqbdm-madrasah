import { SiteSettings } from '../types';
import { institutionProfile, leadershipMessages } from '../data/institutionalData';
import { loadState, saveState } from './storageService';

const SETTINGS_KEY = 'tqbm_v2_site_settings';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  madrasahNameBn: institutionProfile.nameBn,
  madrasahNameEn: institutionProfile.nameEn,
  logoUrl: '',
  phone: institutionProfile.phone,
  phoneBn: institutionProfile.officePhoneBn,
  email: institutionProfile.email,
  addressBn: institutionProfile.addressBn,
  addressEn: institutionProfile.addressEn,
  chairmanNameBn: leadershipMessages.chairman.nameBn,
  chairmanNameEn: leadershipMessages.chairman.nameEn,
  chairmanTitleBn: leadershipMessages.chairman.titleBn,
  chairmanTitleEn: leadershipMessages.chairman.titleEn,
  chairmanImage: leadershipMessages.chairman.image,
  chairmanShortBn: leadershipMessages.chairman.shortBn,
  chairmanShortEn: leadershipMessages.chairman.shortEn,
  chairmanFullBn: leadershipMessages.chairman.fullBn,
  chairmanFullEn: leadershipMessages.chairman.fullEn,
  superNameBn: leadershipMessages.superintendent.nameBn,
  superNameEn: leadershipMessages.superintendent.nameEn,
  superTitleBn: leadershipMessages.superintendent.titleBn,
  superTitleEn: leadershipMessages.superintendent.titleEn,
  superImage: leadershipMessages.superintendent.image,
  superShortBn: leadershipMessages.superintendent.shortBn,
  superShortEn: leadershipMessages.superintendent.shortEn,
  superFullBn: leadershipMessages.superintendent.fullBn,
  superFullEn: leadershipMessages.superintendent.fullEn
};

export const settingsRepo = {
  getSettings: (): SiteSettings => loadState<SiteSettings>(SETTINGS_KEY, DEFAULT_SITE_SETTINGS),
  saveSettings: (settings: SiteSettings) => saveState(SETTINGS_KEY, settings),
  resetSettings: (): SiteSettings => {
    saveState(SETTINGS_KEY, DEFAULT_SITE_SETTINGS);
    return DEFAULT_SITE_SETTINGS;
  }
};
