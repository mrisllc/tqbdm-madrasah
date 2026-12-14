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

const LEGACY_CHAIRMAN_NAME_BN = 'আলহাজ্ব মাওলানা নুরুল হুদা';
const LEGACY_SUPER_NAME_BN = 'মাওলানা রফিকুল ইসলাম';

export const settingsRepo = {
  getSettings: (): SiteSettings => {
    const saved = loadState<SiteSettings>(SETTINGS_KEY, DEFAULT_SITE_SETTINGS);
    const needsChairmanMigration = saved.chairmanNameBn === LEGACY_CHAIRMAN_NAME_BN;
    const needsSuperMigration = saved.superNameBn === LEGACY_SUPER_NAME_BN;

    if (needsChairmanMigration || needsSuperMigration) {
      const migrated: SiteSettings = {
        ...saved,
        ...(needsChairmanMigration
          ? {
              chairmanNameBn: DEFAULT_SITE_SETTINGS.chairmanNameBn,
              chairmanNameEn: DEFAULT_SITE_SETTINGS.chairmanNameEn,
              chairmanTitleBn: DEFAULT_SITE_SETTINGS.chairmanTitleBn,
              chairmanTitleEn: DEFAULT_SITE_SETTINGS.chairmanTitleEn,
              chairmanShortBn: DEFAULT_SITE_SETTINGS.chairmanShortBn,
              chairmanShortEn: DEFAULT_SITE_SETTINGS.chairmanShortEn,
              chairmanFullBn: DEFAULT_SITE_SETTINGS.chairmanFullBn,
              chairmanFullEn: DEFAULT_SITE_SETTINGS.chairmanFullEn
            }
          : {}),
        ...(needsSuperMigration
          ? {
              superNameBn: DEFAULT_SITE_SETTINGS.superNameBn,
              superNameEn: DEFAULT_SITE_SETTINGS.superNameEn,
              superTitleBn: DEFAULT_SITE_SETTINGS.superTitleBn,
              superTitleEn: DEFAULT_SITE_SETTINGS.superTitleEn,
              superShortBn: DEFAULT_SITE_SETTINGS.superShortBn,
              superShortEn: DEFAULT_SITE_SETTINGS.superShortEn,
              superFullBn: DEFAULT_SITE_SETTINGS.superFullBn,
              superFullEn: DEFAULT_SITE_SETTINGS.superFullEn
            }
          : {})
      };
      saveState(SETTINGS_KEY, migrated);
      return migrated;
    }
    return saved;
  },
  saveSettings: (settings: SiteSettings) => saveState(SETTINGS_KEY, settings),
  resetSettings: (): SiteSettings => {
    saveState(SETTINGS_KEY, DEFAULT_SITE_SETTINGS);
    return DEFAULT_SITE_SETTINGS;
  }
};
