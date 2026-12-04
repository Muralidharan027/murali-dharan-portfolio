export const languages = { en: 'English', ta: 'தமிழ்', hi: 'हिन्दी' } as const
export type Language = keyof typeof languages

export interface Copy {
  name: string
  hello: string
  greeting: string
  email: string
  status: string
  journal: string
  journalTitle: string
  role: string
  focus: string
  contact: string
  collaborate: string
  openToWork: string
  dark: string
  light: string
  works: string
  viewWorks: string
  about: string
  aboutTitle: string
  knowMe: string
  tagline: readonly string[]
  expertise: string
  expertiseTitle: string
  creative: string
  creativeTitle: string
  language: string
  navigation: string
  portfolio: string
  portraitPlaceholder: string
  backHome: string
}

export const translations: Record<Language, Copy> = {
  en: {
    name: 'Murali Dharan',
    hello: 'Hello!',
    greeting: 'Hello, I’m',
    email: 'Email',
    status: 'Status',
    journal: 'Journal',
    journalTitle: 'Ideas, projects & process.',
    role: 'Digital marketing & content professional',
    focus: 'I research markets and audiences, support campaigns, and turn ideas into content and creative assets.',
    contact: 'Say hello',
    collaborate: 'Let’s connect',
    openToWork: 'Available',
    dark: 'Switch to dark mode',
    light: 'Switch to light mode',
    works: 'Works',
    viewWorks: 'View my work',
    about: 'About',
    aboutTitle: 'About',
    knowMe: 'Know me better',
    tagline: ['Creative Strategy', 'Content', 'Growth'],
    expertise: 'Resources',
    expertiseTitle: 'Marketing & research',
    creative: 'Tools I use',
    creativeTitle: 'My daily stack',
    language: 'Language',
    navigation: 'Portfolio navigation',
    portfolio: 'Murali Dharan’s portfolio',
    portraitPlaceholder: 'Portrait coming soon',
    backHome: 'Back to portfolio',
  },
  ta: {
    hello: 'வணக்கம்!',
    knowMe: 'என்னைப் பற்றி மேலும்',
    tagline: ['படைப்பு உத்தி', 'உள்ளடக்கம்', 'வளர்ச்சி'],
    name: 'முரளி தரன்',
    greeting: 'வணக்கம், நான்',
    email: 'மின்னஞ்சல்',
    status: 'நிலை',
    journal: 'குறிப்பேடு',
    journalTitle: 'யோசனைகளும் திட்டங்களும்',
    role: 'டிஜிட்டல் மார்க்கெட்டிங் மற்றும் உள்ளடக்க நிபுணர்',
    focus: 'சந்தையையும் பார்வையாளர்களையும் ஆய்வு செய்து, விளம்பரப் பணிகளில் உதவி செய்து, யோசனைகளை உள்ளடக்கமாக உருவாக்குகிறேன்.',
    contact: 'வணக்கம்',
    collaborate: 'தொடர்புகொள்ளுங்கள்',
    openToWork: 'பணிக்குத் தயார்',
    dark: 'இருண்ட தோற்றம்',
    light: 'ஒளிரும் தோற்றம்',
    works: 'தேர்ந்தெடுத்த படைப்புகள்',
    viewWorks: 'திட்டங்களைப் பாருங்கள்',
    about: 'சுயவிவரம்',
    aboutTitle: 'என்னைப் பற்றி',
    expertise: 'திறன்கள்',
    expertiseTitle: 'மார்க்கெட்டிங் மற்றும் ஆய்வு',
    creative: 'படைப்புப் பணிகள்',
    creativeTitle: 'உள்ளடக்கம் மற்றும் வீடியோ',
    language: 'மொழி',
    navigation: 'படைப்புத் தொகுப்பு வழிசெலுத்தல்',
    portfolio: 'முரளி தரனின் படைப்புத் தொகுப்பு',
    portraitPlaceholder: 'புகைப்படம் விரைவில்',
    backHome: 'முகப்புக்குத் திரும்பு',
  },
  hi: {
    hello: 'नमस्ते!',
    knowMe: 'मेरे बारे में जानें',
    tagline: ['रचनात्मक रणनीति', 'कंटेंट', 'विकास'],
    name: 'मुरली धरन',
    greeting: 'नमस्ते, मैं',
    email: 'ईमेल',
    status: 'स्थिति',
    journal: 'जर्नल',
    journalTitle: 'विचार, प्रोजेक्ट और प्रक्रिया',
    role: 'डिजिटल मार्केटिंग और कंटेंट प्रोफ़ेशनल',
    focus: 'मैं बाज़ार और दर्शकों पर शोध करता हूँ, कैंपेन में सहयोग देता हूँ और विचारों को कंटेंट में बदलता हूँ।',
    contact: 'नमस्ते कहें',
    collaborate: 'आइए जुड़ें',
    openToWork: 'काम के लिए उपलब्ध',
    dark: 'डार्क मोड चालू करें',
    light: 'लाइट मोड चालू करें',
    works: 'चुने हुए प्रोजेक्ट',
    viewWorks: 'केस स्टडी देखें',
    about: 'प्रोफ़ाइल',
    aboutTitle: 'मेरे बारे में',
    expertise: 'कौशल',
    expertiseTitle: 'मार्केटिंग और शोध',
    creative: 'क्रिएटिव प्रोडक्शन',
    creativeTitle: 'कंटेंट और वीडियो',
    language: 'भाषा',
    navigation: 'पोर्टफ़ोलियो नेविगेशन',
    portfolio: 'मुरली धरन का पोर्टफ़ोलियो',
    portraitPlaceholder: 'तस्वीर जल्द आएगी',
    backHome: 'पोर्टफ़ोलियो पर लौटें',
  },
}

export function getLanguage(): Language {
  const requested = new URLSearchParams(window.location.search).get('lang')
  if (requested === 'ta' || requested === 'hi') return requested
  return 'en'
}
