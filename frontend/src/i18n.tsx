import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'en' | 'de' | 'ar';

const translations = {
  en: {
    login: 'Login', logout: 'Logout', register: 'Register', cancel: 'Cancel',
    welcome: 'Welcome to JAT',
    tagline: 'Organize and track your job applications effortlessly!',
    signInPrompt: 'Please sign in to continue:',
    username: 'Enter username', password: 'Enter password',
    createAccount: 'Create an Account',
    loginFailed: 'Login failed. Please try again.',
    registerFailed: 'Registration failed. Please try again.',
    name: 'Enter name', email: 'Enter email',
    passwordMin: 'Enter password (min. 8 characters)',
    newCompany: 'New Company',
    companyName: 'Enter company name', contactPerson: 'Enter contact person',
    jobTitle: 'Enter job title', phone: 'Enter phone number',
    companyWebPage: 'Enter company web page', status: 'Status',
    pending: 'Pending', waiting: 'Waiting', negative: 'Negative', positive: 'Positive',
    moreInfoPlaceholder: 'Enter additional information about the company',
    meetingDate: 'Meeting Date', addCompany: 'Add Company',
    couldNotAdd: 'Could not add company.',
    welcomeBack: 'Welcome back!',
    welcomeSubtitle: "You're just a few steps away from landing your dream job. Keep track, stay organized, and make every application count. Let's make some progress today!",
    findAddress: 'Find the Address:', enterAddress: 'Enter an address', search: 'Search',
    enterAddressAlert: 'Please enter an address to search.',
    companyList: 'Company List',
    pendingCompany: 'Pending Company', waitingCompany: 'Waiting Company',
    negativeCompany: 'Negative Company', positiveCompany: 'Positive Company',
    editCompany: 'Edit Company Information',
    lblCompanyName: 'Company Name', lblContactPerson: 'Contact Person',
    lblJobTitle: 'Job Title', lblPhone: 'Phone Number', lblEmail: 'Email',
    lblWebPage: 'Web Page', lblDate: 'Date', lblMoreInfo: 'More Info',
    delete: 'Delete', save: 'Save',
    rights: 'All Rights Reserved.',
  },
  de: {
    login: 'Anmelden', logout: 'Abmelden', register: 'Registrieren', cancel: 'Abbrechen',
    welcome: 'Willkommen bei JAT',
    tagline: 'Organisieren und verfolgen Sie Ihre Bewerbungen mühelos!',
    signInPrompt: 'Bitte melden Sie sich an, um fortzufahren:',
    username: 'Benutzername eingeben', password: 'Passwort eingeben',
    createAccount: 'Konto erstellen',
    loginFailed: 'Anmeldung fehlgeschlagen. Bitte erneut versuchen.',
    registerFailed: 'Registrierung fehlgeschlagen. Bitte erneut versuchen.',
    name: 'Name eingeben', email: 'E-Mail eingeben',
    passwordMin: 'Passwort eingeben (mind. 8 Zeichen)',
    newCompany: 'Neues Unternehmen',
    companyName: 'Firmenname eingeben', contactPerson: 'Ansprechpartner eingeben',
    jobTitle: 'Stellenbezeichnung eingeben', phone: 'Telefonnummer eingeben',
    companyWebPage: 'Firmen-Webseite eingeben', status: 'Status',
    pending: 'Ausstehend', waiting: 'Wartend', negative: 'Negativ', positive: 'Positiv',
    moreInfoPlaceholder: 'Zusätzliche Informationen zum Unternehmen eingeben',
    meetingDate: 'Gesprächstermin', addCompany: 'Unternehmen hinzufügen',
    couldNotAdd: 'Unternehmen konnte nicht hinzugefügt werden.',
    welcomeBack: 'Willkommen zurück!',
    welcomeSubtitle: 'Sie sind nur wenige Schritte von Ihrem Traumjob entfernt. Behalten Sie den Überblick, bleiben Sie organisiert und machen Sie jede Bewerbung zählbar. Machen wir heute Fortschritte!',
    findAddress: 'Adresse finden:', enterAddress: 'Adresse eingeben', search: 'Suchen',
    enterAddressAlert: 'Bitte geben Sie eine Adresse für die Suche ein.',
    companyList: 'Firmenliste',
    pendingCompany: 'Ausstehende Firmen', waitingCompany: 'Wartende Firmen',
    negativeCompany: 'Negative Firmen', positiveCompany: 'Positive Firmen',
    editCompany: 'Firmeninformationen bearbeiten',
    lblCompanyName: 'Firmenname', lblContactPerson: 'Ansprechpartner',
    lblJobTitle: 'Stellenbezeichnung', lblPhone: 'Telefonnummer', lblEmail: 'E-Mail',
    lblWebPage: 'Webseite', lblDate: 'Datum', lblMoreInfo: 'Weitere Infos',
    delete: 'Löschen', save: 'Speichern',
    rights: 'Alle Rechte vorbehalten.',
  },
  ar: {
    login: 'تسجيل الدخول', logout: 'تسجيل الخروج', register: 'إنشاء حساب', cancel: 'إلغاء',
    welcome: 'مرحباً بك في JAT',
    tagline: 'نظّم طلبات التوظيف وتابعها بسهولة!',
    signInPrompt: 'يرجى تسجيل الدخول للمتابعة:',
    username: 'أدخل اسم المستخدم', password: 'أدخل كلمة المرور',
    createAccount: 'إنشاء حساب جديد',
    loginFailed: 'فشل تسجيل الدخول. حاول مرة أخرى.',
    registerFailed: 'فشل إنشاء الحساب. حاول مرة أخرى.',
    name: 'أدخل الاسم', email: 'أدخل البريد الإلكتروني',
    passwordMin: 'أدخل كلمة المرور (8 أحرف على الأقل)',
    newCompany: 'شركة جديدة',
    companyName: 'أدخل اسم الشركة', contactPerson: 'أدخل الشخص المسؤول',
    jobTitle: 'أدخل المسمّى الوظيفي', phone: 'أدخل رقم الهاتف',
    companyWebPage: 'أدخل موقع الشركة', status: 'الحالة',
    pending: 'قيد الانتظار', waiting: 'بانتظار الرد', negative: 'سلبي', positive: 'إيجابي',
    moreInfoPlaceholder: 'أدخل معلومات إضافية عن الشركة',
    meetingDate: 'موعد المقابلة', addCompany: 'إضافة شركة',
    couldNotAdd: 'تعذّرت إضافة الشركة.',
    welcomeBack: 'مرحباً بعودتك!',
    welcomeSubtitle: 'أنت على بُعد خطوات قليلة من وظيفة أحلامك. تابع ونظّم واجعل كل طلب يُحتسب. لنحرز تقدّماً اليوم!',
    findAddress: 'ابحث عن العنوان:', enterAddress: 'أدخل عنواناً', search: 'بحث',
    enterAddressAlert: 'يرجى إدخال عنوان للبحث.',
    companyList: 'قائمة الشركات',
    pendingCompany: 'شركات قيد الانتظار', waitingCompany: 'شركات بانتظار الرد',
    negativeCompany: 'شركات سلبية', positiveCompany: 'شركات إيجابية',
    editCompany: 'تعديل معلومات الشركة',
    lblCompanyName: 'اسم الشركة', lblContactPerson: 'الشخص المسؤول',
    lblJobTitle: 'المسمّى الوظيفي', lblPhone: 'رقم الهاتف', lblEmail: 'البريد الإلكتروني',
    lblWebPage: 'الموقع الإلكتروني', lblDate: 'التاريخ', lblMoreInfo: 'معلومات إضافية',
    delete: 'حذف', save: 'حفظ',
    rights: 'جميع الحقوق محفوظة.',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  setLang: () => undefined,
  t: (key) => translations.en[key],
});

const STORAGE_KEY = 'jat-lang';

function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === 'de' || saved === 'ar' || saved === 'en' ? saved : 'en';
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const value: I18nContextValue = {
    lang,
    setLang: setLangState,
    t: (key) => translations[lang][key] ?? translations.en[key],
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);

export const LanguageSwitcher: React.FC = () => {
  const { lang, setLang } = useI18n();
  const options: { code: Lang; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
    { code: 'ar', label: 'AR' },
  ];
  return (
    <span className="d-inline-flex align-items-center gap-1 me-2" role="group" aria-label="Language">
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          onClick={() => setLang(option.code)}
          aria-pressed={lang === option.code}
          className={`btn btn-sm ${lang === option.code ? 'btn-light' : 'btn-outline-light'}`}
        >
          {option.label}
        </button>
      ))}
    </span>
  );
};
