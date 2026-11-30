import type { ChatState, Lang } from '../types';
import { SERVICES, SERVICE_IDS } from './services';

interface Intent {
  id: string;
  keywords: { en: string[]; hi: string[]; gu: string[]; romanised?: string[] };
}

/**
 * Keyword lists cover Gujarati, Hindi (Devanagari) and common English/Hinglish
 * romanizations so mixed-language input like "income certificate kavya nu
 * joiye che" still matches. Matching is lowercase substring based.
 */
const INTENTS: Intent[] = [
  {
    id: 'greeting',
    keywords: {
      en: ['hello', 'hi ', 'hey', 'good morning', 'good evening', 'namaste', 'namaskar', 'start'],
      hi: ['नमस्ते', 'नमस्कार', 'हैलो', 'हेलो', 'प्रणाम', 'सुप्रभात', 'शुभ संध्या'],
      gu: ['નમસ્તે', 'નમસ્કાર', 'કેમ છો', 'હેલો', 'જય શ્રી કૃષ્ણ', 'જય જય ગરવી ગુજરાત', 'શુભ સવાર'],
    },
  },
  {
    id: 'income',
    keywords: {
      en: ['income certificate', 'income', 'salary certificate', 'avarage', 'revenue certificate'],
      hi: ['आय प्रमाणपत्र', 'आय प्रमाण', 'आय का प्रमाण', 'आय'],
      gu: ['આવક પ્રમાણપત્ર', 'આવકનું પ્રમાણપત્ર', 'આવક પ્રમાણ', 'આવક', 'આવકનો દાખલો', 'દાખલો', 'કઢાવવો'],
      romanised: ['aavak', 'aavadak', 'aay', 'aay praman', 'income praman', 'dakhlo', 'dalo kadhlva'],
    },
  },
  {
    id: 'caste',
    keywords: {
      en: ['caste certificate', 'cast certificate', 'caste', 'tribe certificate', 'sc certificate', 'st certificate'],
      hi: ['जाति प्रमाणपत्र', 'जाति का प्रमाण', 'जाति', 'अनुसूचित'],
      gu: ['જાતિ પ્રમાણપત્ર', 'જાતિનું પ્રમાણપત્ર', 'જાતિ', 'જાતિનો દાખલો'],
      romanised: ['jati praman', 'jati', 'jati no dakhlo'],
    },
  },
  {
    id: 'residence',
    keywords: {
      en: ['residence certificate', 'domicile', 'residence', 'address certificate', 'praman patra residence'],
      hi: ['निवास प्रमाणपत्र', 'मूलनिवासी', 'निवास', 'रहने का प्रमाण', 'पता प्रमाण'],
      gu: ['રહેઠાણ પ્રમાણપત્ર', 'મૂળનિવાસી', 'રહેઠાણ', 'રહેઠાણનું પ્રમાણપત્ર', 'રહેઠાણનો દાખલો'],
      romanised: ['rahethan', 'rehethan', 'mulnivasi'],
    },
  },
  {
    id: 'schemes',
    keywords: {
      en: ['scheme', 'schemes', 'yojana', 'yojna', 'welfare', 'subsidy', 'benefit', 'kalyan'],
      hi: ['योजना', 'योजनाएँ', 'योजनाएं', 'कल्याणकारी', 'सब्सिडी', 'लाभ'],
      gu: ['યોજના', 'યોજનાઓ', 'કલ્યાણ', 'સબસિડી', 'લાભ'],
      romanised: ['yojana', 'yojna'],
    },
  },
  {
    id: 'documents',
    keywords: {
      en: ['document', 'documents', 'paper', 'papers', 'what documents'],
      hi: ['दस्तावेज', 'दस्तावेज़', 'कागज', 'कागज़ात', 'कागजात'],
      gu: ['દસ્તાવેજ', 'દસ્તાવેજો', 'કાગળ', 'કાગળો'],
      romanised: ['kagad', 'kagaz', 'dastaved', 'joiye', 'joie', 'lagbe'],
    },
  },
  {
    id: 'eligibility',
    keywords: {
      en: ['eligible', 'eligibility', 'qualify', 'qualification', 'who can apply'],
      hi: ['पात्र', 'पात्रता', 'कौन आवेदन', 'योग्य'],
      gu: ['લાયકાત', 'પાત્રતા', 'લાયક', 'કોણ અરજી'],
      romanised: ['paatr', 'layak'],
    },
  },
  {
    id: 'steps',
    keywords: {
      en: ['how to apply', 'apply', 'application', 'process', 'procedure', 'steps', 'where to apply'],
      hi: ['कैसे आवेदन', 'आवेदन कैसे', 'प्रक्रिया', 'प्रक्रिया क्या', 'कहाँ आवेदन', 'अर्ज'],
      gu: ['કેવી રીતે અરજી', 'અરજી કેવી', 'પ્રક્રિયા', 'ક્યાં અરજી', 'અરજી ક્યાં'],
      romanised: ['kaise', 'kevi rite', 'kevi rity', 'arji keva', 'malse'],
    },
  },
  {
    id: 'portal',
    keywords: {
      en: ['portal', 'website', 'link', 'official site', 'online'],
      hi: ['पोर्टल', 'वेबसाइट', 'लिंक', 'ऑनलाइन'],
      gu: ['પોર્ટલ', 'વેબસાઇટ', 'લિંક', 'ઓનલાઇન'],
    },
  },
];

const STATE_PATTERNS: { state: string; patterns: string[] }[] = [
  {
    state: 'gujarat',
    patterns: ['gujarat', 'gugarat', 'gujrat', 'ગુજરાત', 'गुजरात'],
  },
];

const DISTRICT_HINTS = [
  'ahmedabad', 'surat', 'vadodara', 'rajkot', 'bhavnagar', 'jamnagar', 'junagadh',
  'gandhinagar', 'kutch', 'kachchh', 'patan', 'mehsana', 'banaskantha', 'sabarkantha',
  'amreli', 'bhuj', 'anand', 'kheda', 'panchmahal', 'dahod', 'navsari', 'valsad',
  'bharuch', 'surendranagar', 'morbi', 'botad', 'gir somnath', 'porbandar',
  'અમદાવાદ', 'સુરત', 'વડોદરા', 'રાજકોટ', 'ભાવનગર', 'જામનગર', 'જૂનાગઢ',
  'ગાંધીનગર', 'કચ્છ', 'પાટણ', 'મહેસાણા', 'બનાસકાંઠા', 'સાબરકાંઠા', 'અમરેલી',
  'આણંદ', 'ખેડા', 'પંચમહાલ', 'ડાહોદ', 'નવસારી', 'વલસાડ', 'ભરૂચ', 'સુરેંદ્રનગર',
  'મોરબી', 'બોટાદ', 'ગીર સોમનાથ', 'પોરબંદર',
  'अहमदाबाद', 'सूरत', 'वडोदरा', 'राजकोट', 'भावनगर', 'जामनगर', 'जूनागढ़',
  'गांधीनगर', 'कच्छ', 'पाटण', 'महेसाणा', 'आणंद', 'खेडा', 'नवसारी', 'वलसाड',
];

export function extractState(text: string): string | null {
  const lower = text.toLowerCase();
  for (const entry of STATE_PATTERNS) {
    if (entry.patterns.some((p) => lower.includes(p))) return entry.state;
  }
  return null;
}

export function extractDistrict(text: string): string | null {
  const lower = text.toLowerCase();
  for (const d of DISTRICT_HINTS) {
    if (lower.includes(d)) return d;
  }
  return null;
}

export function matchIntents(text: string): string[] {
  const lower = ` ${text.toLowerCase()} `;
  const matched: string[] = [];
  for (const intent of INTENTS) {
    const words = [
      ...intent.keywords.en,
      ...intent.keywords.hi,
      ...intent.keywords.gu,
      ...(intent.keywords.romanised ?? []),
    ];
    if (words.some((w) => lower.includes(w))) matched.push(intent.id);
  }
  return matched;
}

function pick<T>(lists: Record<Lang, T>, lang: Lang): T {
  return lists[lang];
}

function serviceOverview(serviceId: string, lang: Lang): string {
  const s = SERVICES[serviceId];
  return pick(s.summary, lang);
}

function listLines(items: string[]): string {
  return items.map((item, i) => `${i + 1}. ${item}`).join('\n');
}

function serviceHeader(serviceId: string, lang: Lang): string {
  const s = SERVICES[serviceId];
  return `**${pick(s.name, lang)}**`;
}

function buildIncomeAnswer(lang: Lang, district: string | null): string {
  const s = SERVICES.income;
  const lines: string[] = [];
  lines.push(`${serviceHeader('income', lang)}\n`);
  lines.push(serviceOverview('income', lang));
  if (district) {
    const dName = district.charAt(0).toUpperCase() + district.slice(1);
    if (lang === 'gu') lines.push(`\n📍 તમારો જિલ્લો: **${dName}** — અરજી ડિજિટલ ગુજરાત પોર્ટલ થકી ઓનલાઇન કરી શકાય છે.`);
    else if (lang === 'hi') lines.push(`\n📍 आपका ज़िला: **${dName}** — आवेदन डिजिटल गुजरात पोर्टल से ऑनलाइन किया जा सकता है।`);
    else lines.push(`\n📍 Your district: **${dName}** — you can apply online through the Digital Gujarat portal.`);
  }
  lines.push('');
  if (lang === 'gu') {
    lines.push(`✅ **લાયકાત**\n${listLines(s.eligibility.gu)}`);
    lines.push(`\n📋 **જરૂરી દસ્તાવેજો (સત્તાવાર રીતે ચકાસાયેલ)**\n${listLines(s.officialDocuments.gu)}`);
    lines.push(`\n🧾 **તૈયારી માટે ઉપયોગી (સત્તાવાર રીતે ચકાસાયેલ નથી)**\n${listLines(s.suggestedDocuments.gu)}`);
    lines.push(`\n🪜 **અરજીનાં પગલાં**\n${listLines(s.steps.gu)}`);
  } else if (lang === 'hi') {
    lines.push(`✅ **पात्रता**\n${listLines(s.eligibility.hi)}`);
    lines.push(`\n📋 **आवश्यक दस्तावेज़ (आधिकारिक रूप से सत्यापित)**\n${listLines(s.officialDocuments.hi)}`);
    lines.push(`\n🧾 **तैयारी के लिए उपयोगी (आधिकारिक रूप से सत्यापित नहीं)**\n${listLines(s.suggestedDocuments.hi)}`);
    lines.push(`\n🪜 **आवेदन के चरण**\n${listLines(s.steps.hi)}`);
  } else {
    lines.push(`✅ **Eligibility**\n${listLines(s.eligibility.en)}`);
    lines.push(`\n📋 **Required documents (officially verified)**\n${listLines(s.officialDocuments.en)}`);
    lines.push(`\n🧾 **Useful to prepare (not officially verified)**\n${listLines(s.suggestedDocuments.en)}`);
    lines.push(`\n🪜 **Application steps**\n${listLines(s.steps.en)}`);
  }
  if (s.feesNote) lines.push(`\n💰 ${pick(s.feesNote, lang)}`);
  if (s.portalUrl) lines.push(`\n🔗 ${pick(s.portalLabel!, lang)}: ${s.portalUrl}`);
  lines.push(
    lang === 'gu'
      ? '\nનોંધ: ભાષાસેતુ માર્ગદર્શન આપે છે; અરજી તમારે જાતે સત્તાવાર પોર્ટલ પર કરવાની રહેશે.'
      : lang === 'hi'
        ? '\nनोट: भाषासेतु केवल मार्गदर्शन करता है; आवेदन आपको स्वयं आधिकारिक पोर्टल पर करना है।'
        : '\nNote: BhashaSetu provides guidance only; you must apply yourself on the official portal.'
  );
  return lines.join('\n');
}

function buildGenericServiceAnswer(serviceId: string, lang: Lang): string {
  const s = SERVICES[serviceId];
  const lines: string[] = [];
  lines.push(`${serviceHeader(serviceId, lang)}\n`);
  lines.push(serviceOverview(serviceId, lang));
  lines.push('');
  if (lang === 'gu') {
    lines.push(`✅ **લાયકાત**\n${listLines(s.eligibility.gu)}`);
    lines.push(`\n📋 **દસ્તાવેજો (સત્તાવાર)**\n${listLines(s.officialDocuments.gu)}`);
    lines.push(`\n🪜 **પગલાં**\n${listLines(s.steps.gu)}`);
  } else if (lang === 'hi') {
    lines.push(`✅ **पात्रता**\n${listLines(s.eligibility.hi)}`);
    lines.push(`\n📋 **दस्तावेज़ (आधिकारिक)**\n${listLines(s.officialDocuments.hi)}`);
    lines.push(`\n🪜 **चरण**\n${listLines(s.steps.hi)}`);
  } else {
    lines.push(`✅ **Eligibility**\n${listLines(s.eligibility.en)}`);
    lines.push(`\n📋 **Documents (official)**\n${listLines(s.officialDocuments.en)}`);
    lines.push(`\n🪜 **Steps**\n${listLines(s.steps.en)}`);
  }
  if (s.portalUrl) lines.push(`\n🔗 ${pick(s.portalLabel!, lang)}: ${s.portalUrl}`);
  return lines.join('\n');
}

function serviceDocsAnswer(serviceId: string, lang: Lang): string {
  const s = SERVICES[serviceId];
  const lines: string[] = [];
  lines.push(serviceHeader(serviceId, lang));
  if (lang === 'gu') {
    lines.push(`\n📋 **જરૂરી દસ્તાવેજો (સત્તાવાર રીતે ચકાસાયેલ)**\n${listLines(s.officialDocuments.gu)}`);
    lines.push(`\n🧾 **તૈયારી માટે ઉપયોગી (ચકાસાયેલ નથી)**\n${listLines(s.suggestedDocuments.gu)}`);
  } else if (lang === 'hi') {
    lines.push(`\n📋 **आवश्यक दस्तावेज़ (आधिकारिक रूप से सत्यापित)**\n${listLines(s.officialDocuments.hi)}`);
    lines.push(`\n🧾 **तैयारी के लिए उपयोगी (सत्यापित नहीं)**\n${listLines(s.suggestedDocuments.hi)}`);
  } else {
    lines.push(`\n📋 **Required documents (officially verified)**\n${listLines(s.officialDocuments.en)}`);
    lines.push(`\n🧾 **Useful to prepare (not officially verified)**\n${listLines(s.suggestedDocuments.en)}`);
  }
  if (s.portalUrl) lines.push(`\n🔗 ${pick(s.portalLabel!, lang)}: ${s.portalUrl}`);
  return lines.join('\n');
}

function serviceEligibilityAnswer(serviceId: string, lang: Lang): string {
  const s = SERVICES[serviceId];
  const items = pick(s.eligibility, lang);
  return `${serviceHeader(serviceId, lang)}\n\n✅ ${lang === 'gu' ? 'લાયકાત' : lang === 'hi' ? 'पात्रता' : 'Eligibility'}\n${listLines(items)}`;
}

function serviceStepsAnswer(serviceId: string, lang: Lang): string {
  const s = SERVICES[serviceId];
  const items = pick(s.steps, lang);
  const label = lang === 'gu' ? 'અરજીનાં પગલાં' : lang === 'hi' ? 'आवेदन के चरण' : 'Application steps';
  let out = `${serviceHeader(serviceId, lang)}\n\n🪜 **${label}**\n${listLines(items)}`;
  if (s.portalUrl) out += `\n\n🔗 ${pick(s.portalLabel!, lang)}: ${s.portalUrl}`;
  out +=
    lang === 'gu'
      ? '\n\nભાષાસેતુ માર્ગદર્શન આપે છે; અરજી તમારે જાતે કરવાની રહેશે.'
      : lang === 'hi'
        ? '\n\nभाषासेतु केवल मार्गदर्शन करता है; आवेदन आपको स्वयं करना है।'
        : '\n\nBhashaSetu provides guidance only; you apply yourself on the portal.';
  return out;
}

function servicePortalAnswer(serviceId: string, lang: Lang): string {
  const s = SERVICES[serviceId];
  if (!s.portalUrl) {
    return lang === 'gu'
      ? 'આ સેવા માટે હું કોઈ ચોક્કસ લિંક બતાવી શકતો નથી. સત્તાવાર રાષ્ટ્રીય પોર્ટલ: https://www.services.india.gov.in/'
      : lang === 'hi'
        ? 'इस सेवा के लिए मैं कोई विशेष लिंक नहीं दिखा सकता। आधिकारिक राष्ट्रीय पोर्टल: https://www.services.india.gov.in/'
        : 'I cannot show a specific link for this service. Official national portal: https://www.services.india.gov.in/';
  }
  return `${serviceHeader(serviceId, lang)}\n\n🔗 ${pick(s.portalLabel!, lang)}: ${s.portalUrl}`;
}

function greetingAnswer(lang: Lang): string {
  if (lang === 'gu')
    return 'નમસ્તે! હું ભાષાસેતુ છું. 🙏\n\nહું સરકારી સેવાઓ વિશે ગુજરાતી, હિન્દી કે અંગ્રેજીમાં મદદ કરી શકું છું:\n\n1. આવકનું પ્રમાણપત્ર\n2. જાતિ પ્રમાણપત્ર\n3. રહેઠાણ પ્રમાણપત્ર\n4. સરકારી યોજનાઓ\n\nતમારો પ્રશ્ન પૂછો — બોલીને કે લખીને.';
  if (lang === 'hi')
    return 'नमस्ते! मैं भाषासेतु हूँ। 🙏\n\nमैं सरकारी सेवाओं के बारे में गुजराती, हिन्दी या अंग्रेज़ी में मदद कर सकता हूँ:\n\n1. आय प्रमाणपत्र\n2. जाति प्रमाणपत्र\n3. निवास प्रमाणपत्र\n4. सरकारी योजनाएँ\n\nअपना प्रश्न पूछें — बोलकर या लिखकर।';
  return 'Hello! I am BhashaSetu. 🙏\n\nI can help with government services in Gujarati, Hindi or English:\n\n1. Income Certificate\n2. Caste Certificate\n3. Residence Certificate\n4. Government Schemes\n\nAsk your question — by voice or by typing.';
}

function askStateAnswer(lang: Lang): string {
  if (lang === 'gu')
    return 'તમે કયા રાજ્યના છો? (દા.ત. ગુજરાત)\n\nસરકારી નિયમો રાજ્ય પ્રમાણે બદલાય છે, એટલે સાચી માહિતી માટે રાજ્ય જરૂરી છે.';
  if (lang === 'hi')
    return 'आप किस राज्य के हैं? (जैसे गुजरात)\n\nसरकारी नियम राज्य अनुसार बदलते हैं, इसलिए सही जानकारी के लिए राज्य ज़रूरी है।';
  return 'Which state are you from? (e.g. Gujarat)\n\nGovernment rules differ by state, so I need your state to give accurate guidance.';
}

function askDistrictAnswer(serviceId: string, lang: Lang): string {
  const sName = pick(SERVICES[serviceId].name, lang);
  if (lang === 'gu') return `${sName} માટે મદદ કરી શકું. તમારો જિલ્લો કયો છે? (દા.ત. અમદાવાદ, સુરત)`;
  if (lang === 'hi') return `${sName} के लिए मदद कर सकता हूँ। आपका ज़िला कौन सा है? (जैसे अहमदाबाद, सूरत)`;
  return `I can help with the ${sName}. Which district are you in? (e.g. Ahmedabad, Surat)`;
}

function fallbackAnswer(lang: Lang): string {
  if (lang === 'gu')
    return 'માફ કરશો, હું આ પ્રશ્નનો ચોક્કસ જવાબ નથી જાણતો, અને હું સરકારી માહિતી અંદાજથી નથી બનાવતો. 🙏\n\nમેં આમાં મદદ કરી શકું:\n\n1. આવકનું પ્રમાણપત્ર\n2. જાતિ પ્રમાણપત્ર\n3. રહેઠાણ પ્રમાણપત્ર\n4. સરકારી યોજનાઓ\n5. લાયકાત કે દસ્તાવેજો\n\nઆ વિષયોમાંથી કોઈ એક વિશે પૂછો.';
  if (lang === 'hi')
    return 'क्षमा करें, इस प्रश्न का सटीक उत्तर मुझे नहीं पता, और मैं सरकारी जानकारी अंदाज़ से नहीं बनाता। 🙏\n\nमैं इनमें मदद कर सकता हूँ:\n\n1. आय प्रमाणपत्र\n2. जाति प्रमाणपत्र\n3. निवास प्रमाणपत्र\n4. सरकारी योजनाएँ\n5. पात्रता या दस्तावेज़\n\nइनमें से किसी विषय के बारे में पूछें।';
  return "Sorry, I don't have a verified answer for that, and I never invent government information. 🙏\n\nI can help with:\n\n1. Income Certificate\n2. Caste Certificate\n3. Residence Certificate\n4. Government Schemes\n5. Eligibility or documents\n\nAsk me about one of these topics.";
}

export interface EngineResult {
  reply: string;
  /** Service to attach to the assistant message (drives the checklist UI). */
  serviceId?: string;
  nextState: ChatState;
}

function replyWithState(
  reply: string,
  state: ChatState,
  serviceId?: string
): EngineResult {
  return { reply, nextState: state, serviceId };
}

export function respond(
  text: string,
  lang: Lang,
  state: ChatState
): EngineResult {
  const intents = matchIntents(text);
  const matchedState = extractState(text);
  const matchedDistrict = extractDistrict(text);
  const serviceIntentIds = ['income', 'caste', 'residence', 'schemes'];

  // 1) Greeting when nothing else was asked
  if (intents.length === 1 && intents[0] === 'greeting') {
    return replyWithState(greetingAnswer(lang), state);
  }

  const serviceIntent = intents.find((i) => serviceIntentIds.includes(i));

  // 2) User is answering a pending state question (e.g. "Gujarat")
  if (state.awaitingStateFor && !serviceIntent) {
    const serviceId = state.awaitingStateFor;
    if (matchedState) {
      return replyWithState(askDistrictAnswer(serviceId, lang), {
        ...state,
        awaitingStateFor: null,
        awaitingDistrictFor: serviceId,
        lastServiceId: serviceId,
      }, serviceId);
    }
    // Not a state name; ask again rather than guessing.
    return replyWithState(askStateAnswer(lang), state);
  }

  // 3) User is answering a pending district question (e.g. "Surat")
  if (state.awaitingDistrictFor && !serviceIntent) {
    const serviceId = state.awaitingDistrictFor;
    if (matchedDistrict || matchedState || text.trim().length <= 30) {
      const district = matchedDistrict ?? state.district ?? null;
      const newState: ChatState = {
        ...state,
        awaitingDistrictFor: null,
        district,
        lastServiceId: serviceId,
      };
      if (serviceId === 'income') {
        return replyWithState(buildIncomeAnswer(lang, district), newState, serviceId);
      }
      return replyWithState(buildGenericServiceAnswer(serviceId, lang), newState, serviceId);
    }
    return replyWithState(askDistrictAnswer(serviceId, lang), state);
  }

  // 4) A service was explicitly asked about
  if (serviceIntent) {
    const serviceId = serviceIntent;
    const s = SERVICES[serviceId];

    // Income certificate flow: needs state + district before answering
    if (serviceId === 'income' && !state.district && !matchedDistrict) {
      if (!matchedState && !state.lastServiceId) {
        return replyWithState(askStateAnswer(lang), {
          ...state,
          lastServiceId: serviceId,
          awaitingStateFor: serviceId,
        });
      }
      return replyWithState(askDistrictAnswer(serviceId, lang), {
        ...state,
        awaitingDistrictFor: serviceId,
        lastServiceId: serviceId,
        district: matchedDistrict ?? null,
      });
    }

    const newState: ChatState = {
      ...state,
      lastServiceId: serviceId,
      district: matchedDistrict ?? state.district,
      awaitingDistrictFor: null,
    };

    const wantsDocs = intents.includes('documents');
    const wantsEligibility = intents.includes('eligibility');
    const wantsSteps = intents.includes('steps');
    const wantsPortal = intents.includes('portal');

    if (wantsDocs) return replyWithState(serviceDocsAnswer(serviceId, lang), newState, serviceId);
    if (wantsEligibility) return replyWithState(serviceEligibilityAnswer(serviceId, lang), newState, serviceId);
    if (wantsSteps) return replyWithState(serviceStepsAnswer(serviceId, lang), newState, serviceId);
    if (wantsPortal) return replyWithState(servicePortalAnswer(serviceId, lang), newState, serviceId);

    if (serviceId === 'income') {
      return replyWithState(buildIncomeAnswer(lang, newState.district ?? null), newState, serviceId);
    }
    return replyWithState(buildGenericServiceAnswer(serviceId, lang), newState, serviceId);
  }

  // 5) Follow-up questions about the last service in context
  const lastId = state.lastServiceId;
  if (lastId && (intents.includes('documents') || intents.includes('eligibility') || intents.includes('steps') || intents.includes('portal'))) {
    if (intents.includes('documents')) return replyWithState(serviceDocsAnswer(lastId, lang), state, lastId);
    if (intents.includes('eligibility')) return replyWithState(serviceEligibilityAnswer(lastId, lang), state, lastId);
    if (intents.includes('steps')) return replyWithState(serviceStepsAnswer(lastId, lang), state, lastId);
    if (intents.includes('portal')) return replyWithState(servicePortalAnswer(lastId, lang), state, lastId);
  }

  // 6) Clarify which service is meant instead of guessing
  if (intents.includes('documents') || intents.includes('eligibility') || intents.includes('steps')) {
    const label =
      lang === 'gu'
        ? 'કયા પ્રમાણપત્ર વિશે જાણવું છે? (આવક, જાતિ, રહેઠાણ) અથવા સરકારી યોજનાઓ?'
        : lang === 'hi'
          ? 'किस प्रमाणपत्र के बारे में जानना चाहेंगे? (आय, जाति, निवास) या सरकारी योजनाएँ?'
          : 'Which certificate is this about? (income, caste, residence) or government schemes?';
    return replyWithState(label, state);
  }

  return replyWithState(fallbackAnswer(lang), state);
}

export const KNOWN_SERVICE_IDS: readonly string[] = SERVICE_IDS;
