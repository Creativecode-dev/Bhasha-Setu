import type { ServiceInfo } from '../types';

/**
 * Government facts are restricted to high-level, stable information that is
 * published on the three official portals below. Anything not confirmed there
 * is marked as `suggested` / unverified. No fees, deadlines or deep links are
 * invented — only the portal homepages are referenced.
 */
export const OFFICIAL_PORTALS = {
  digitalGujarat: 'https://www.digitalgujarat.gov.in/',
  gujaratIndia: 'https://gujaratindia.gov.in/',
  servicesIndia: 'https://www.services.india.gov.in/',
} as const;

export const SERVICES: Record<string, ServiceInfo> = {
  income: {
    id: 'income',
    name: {
      en: 'Income Certificate (Gujarat)',
      hi: 'आय प्रमाणपत्र (गुजरात)',
      gu: 'આવકનું પ્રમાણપત્ર (ગુજરાત)',
    },
    summary: {
      en: 'An income certificate states your annual income as certified by the government. In Gujarat it is applied for through the Digital Gujarat portal and is commonly used for scholarships, fee concessions and scheme benefits.',
      hi: 'आय प्रमाणपत्र सरकार द्वारा प्रमाणित आपकी वार्षिक आय बताता है। गुजरात में यह डिजिटल गुजरात पोर्टल से बनता है और आमतौर पर छात्रवृत्ति, फीस छूट और योजना लाभों के लिए उपयोग होता है।',
      gu: 'આવકનું પ્રમાણપત્ર સરકાર દ્વારા પ્રમાણિત તમારી વાર્ષિક આવક દર્શાવે છે. ગુજરાતમાં તે ડિજિટલ ગુજરાત પોર્ટલ થકી મળે છે અને સામાન્ય રીતે શિષ્યવૃત્તિ, ફી રાહત અને યોજના લાભો માટે વપરાય છે.',
    },
    eligibleStates: ['gujarat'],
    portalUrl: OFFICIAL_PORTALS.digitalGujarat,
    portalLabel: {
      en: 'Open the official Digital Gujarat portal',
      hi: 'आधिकारिक डिजिटल गुजरात पोर्टल खोलें',
      gu: 'સત્તાવાર ડિજિટલ ગુજરાત પોર્ટલ ખોલો',
    },
    eligibility: {
      en: [
        'You are a resident of Gujarat (domicile of the state).',
        'You need the certificate for a genuine purpose such as education, a scholarship or a government scheme.',
        'The income declared is the annual income of your household as per government rules.',
      ],
      hi: [
        'आप गुजरात के निवासी हैं (राज्य के मूलनिवासी)।',
        'प्रमाणपत्र शिक्षा, छात्रवृत्ति या सरकारी योजना जैसे वास्तविक उद्देश्य के लिए चाहिए।',
        'घोषित आय सरकारी नियमों के अनुसार आपके परिवार की वार्षिक आय है।',
      ],
      gu: [
        'તમે ગુજરાતના રહેવાસી છો (રાજ્યના મૂળનિવાસી)।',
        'પ્રમાણપત્ર શિક્ષણ, શિષ્યવૃત્તિ કે સરકારી યોજના જેવા વાસ્તવિક હેતુ માટે જોઈએ છે.',
        'જાહેર કરેલી આવક સરકારી નિયમો મુજબ તમારા પરિવારની વાર્ષિક આવક છે.',
      ],
    },
    officialDocuments: {
      en: [
        'Proof of identity (as accepted on the Digital Gujarat portal).',
        'Proof of residence in Gujarat.',
        'Proof of income / income-related documents as asked on the portal.',
        'Passport-size photograph (as per portal instructions).',
      ],
      hi: [
        'पहचान का प्रमाण (जैसा डिजिटल गुजरात पोर्टल पर स्वीकार्य हो)।',
        'गुजरात में निवास का प्रमाण।',
        'पोर्टल पर माँगे गए अनुसार आय संबंधी दस्तावेज़।',
        'पोर्टल निर्देश अनुसार पासपोर्ट-साइज़ फोटो।',
      ],
      gu: [
        'ઓળખનું પ્રમાણ (જેમ ડિજિટલ ગુજરાત પોર્ટલ પર સ્વીકાર્ય હોય)।',
        'ગુજરાતમાં રહેઠાણનું પ્રમાણ.',
        'પોર્ટલ પર માંગવામાં આવે તેમ આવક સંબંધિત દસ્તાવેજો.',
        'પોર્ટલ સૂચના મુજબ પાસપોર્ટ-સાઇઝ ફોટો.',
      ],
    },
    suggestedDocuments: {
      en: [
        'Ration card — often helpful to show household details.',
        'Electricity bill or property papers — commonly used as residence proof.',
        'Last year\u2019s income records such as salary slips or ITR, if available.',
        'School/college ID or admission letter if the certificate is for education.',
      ],
      hi: [
        'राशन कार्ड — परिवार की जानकारी दिखाने में अक्सर उपयोगी।',
        'बिजली बिल या संपत्ति के कागज़ — निवास प्रमाण के रूप में आम।',
        'पिछले वर्ष के आय रिकॉर्ड जैसे वेतन पर्चियाँ या ITR, यदि उपलब्ध हों।',
        'स्कूल/कॉलेज आईडी या प्रवेश पत्र, यदि प्रमाणपत्र शिक्षा के लिए है।',
      ],
      gu: [
        'રેશન કાર્ડ — પરિવારની વિગતો બતાવવા ઘણીવાર ઉપયોગી.',
        'ઇલેક્ટ્રિસિટી બિલ કે મિલકતના કાગળ — રહેઠાણ પુરાવા તરીકે સામાન્ય.',
        'ગયેલા વર્ષના આવક રેકોર્ડ જેમ કે પગાર પહોંચ કે ITR, જો ઉપલબ્ધ હોય.',
        'સ્કૂલ/કોલેજ આઈડી કે પ્રવેશ પત્રક, જો પ્રમાણપત્ર શિક્ષણ માટે હોય.',
      ],
    },
    steps: {
      en: [
        'Go to the official Digital Gujarat portal (link below).',
        'Create an account or log in, and choose the Income Certificate service.',
        'Fill in the online application form with your personal and income details.',
        'Upload the required documents and submit the application.',
        'Track your application on the portal and collect the certificate once approved.',
      ],
      hi: [
        'आधिकारिक डिजिटल गुजरात पोर्टल पर जाएँ (नीचे लिंक)।',
        'खाता बनाएँ या लॉग इन करें और आय प्रमाणपत्र सेवा चुनें।',
        'अपनी व्यक्तिगत और आय जानकारी के साथ ऑनलाइन आवेदन भरें।',
        'आवश्यक दस्तावेज़ अपलोड करें और आवेदन जमा करें।',
        'पोर्टल पर आवेदन ट्रैक करें और स्वीकृति के बाद प्रमाणपत्र लें।',
      ],
      gu: [
        'સત્તાવાર ડિજિટલ ગુજરાત પોર્ટલ પર જાઓ (નીચે લિંક)।',
        'ખાતું બનાવો કે લોગ ઇન કરો અને આવક પ્રમાણપત્ર સેવા પસંદ કરો.',
        'તમારી વ્યક્તિગત અને આવક વિગતો સાથે ઓનલાઇન અરજી ભરો.',
        'જરૂરી દસ્તાવેજો અપલોડ કરી અરજી રજૂ કરો.',
        'પોર્ટલ પર અરજી ટ્રેક કરો અને મંજૂરી પછી પ્રમાણપત્ર મેળવો.',
      ],
    },
    feesNote: {
      en: 'Fees are charged by the government portal itself. BhashaSetu does not state fee amounts — check the exact fee on the official portal before applying.',
      hi: 'शुल्क स्वयं सरकारी पोर्टल द्वारा लिया जाता है। भाषासेतु राशि नहीं बताता — आवेदन से पहले आधिकारिक पोर्टल पर सही शुल्क देखें।',
      gu: 'ફી સરકારી પોર્ટલ જ લે છે. ભાષાસેતુ રકમ જણાવતું નથી — અરજી પહેલાં સત્તાવાર પોર્ટલ પર સચોટ ફી જુઓ.',
    },
  },

  caste: {
    id: 'caste',
    name: {
      en: 'Caste Certificate',
      hi: 'जाति प्रमाणपत्र',
      gu: 'જાતિનું પ્રમાણપત્ર',
    },
    summary: {
      en: 'A caste certificate officially records your scheduled caste or tribe status. Exact rules, forms and issuing offices vary by state, so BhashaSetu explains the general process and points you to your state\u2019s official portal.',
      hi: 'जाति प्रमाणपत्र आपकी अनुसूचित जाति/जनजाति की स्थिति आधिकारिक रूप से दर्ज करता है। सटीक नियम, फॉर्म और जारी करने वाले कार्यालय राज्य अनुसार अलग होते हैं, इसलिए भाषासेतु सामान्य प्रक्रिया समझाकर राज्य के आधिकारिक पोर्टल पर भेजता है।',
      gu: 'જાતિ પ્રમાણપત્ર તમારી અનુસૂચિત જાતિ/જનજાતિની સ્થિતિ સત્તાવાર રીતે નોંધે છે. ચોક્કસ નિયમો, ફોર્મ અને બહાર પાડતા કચેરીઓ રાજ્ય પ્રમાણે બદલાય છે, એટલે ભાષાસેતુ સામાન્ય પ્રક્રિયા સમજાવી તમારા રાજ્યના સત્તાવાર પોર્ટલ પર મોકલે છે.',
    },
    portalUrl: OFFICIAL_PORTALS.servicesIndia,
    portalLabel: {
      en: 'Find the service on the National Government Services Portal',
      hi: 'राष्ट्रीय सरकारी सेवा पोर्टल पर सेवा खोजें',
      gu: 'રાષ્ટ્રીય સરકારી સેવા પોર્ટલ પર સેવા શોધો',
    },
    eligibility: {
      en: [
        'You belong to a caste or tribe listed in the official Central/State list.',
        'Requirements differ by state — the state portal gives the authoritative list.',
      ],
      hi: [
        'आप आधिकारिक केंद्र/राज्य सूची में शामिल जाति/जनजाति से हैं।',
        'आवश्यकताएँ राज्य अनुसार अलग हैं — राज्य पोर्टल पर अधिकारिक सूची मिलेगी।',
      ],
      gu: [
        'તમે સત્તાવાર કેન્દ્ર/રાજ્ય યાદીમાં સમાવિષ્ટ જાતિ/જનજાતિમાં આવો છો.',
        'જરૂરિયાતો રાજ્ય પ્રમાણે અલગ છે — રાજ્ય પોર્ટલ પર સત્તાવાર યાદી મળશે.',
      ],
    },
    officialDocuments: {
      en: [
        'Proof of identity as accepted by your state\u2019s portal.',
        'Proof of address in your state.',
        'Caste proof of parents/community as required by state rules (varies by state).',
      ],
      hi: [
        'आपके राज्य पोर्टल द्वारा स्वीकार्य पहचान प्रमाण।',
        'राज्य में पते का प्रमाण।',
        'राज्य नियमों अनुसार माता-पिता/समुदाय का जाति प्रमाण (राज्य अनुसार भिन्न)।',
      ],
      gu: [
        'તમારા રાજ્ય પોર્ટલ દ્વારા સ્વીકાર્ય ઓળખ પુરાવો.',
        'રાજ્યમાં સરનામાનું પ્રમાણ.',
        'રાજ્ય નિયમો મુજબ માતા-પિતા/સમુદાયનો જાતિ પુરાવો (રાજ્ય પ્રમાણે બદલાય)।',
      ],
    },
    suggestedDocuments: {
      en: [
        'School leaving certificate mentioning caste, if available.',
        'Relatives\u2019 caste certificates, if the state accepts them.',
        'Any older family documents that record the community.',
      ],
      hi: [
        'स्कूल छोड़ने का प्रमाणपत्र जिसमें जाति लिखी हो, यदि उपलब्ध हो।',
        'रिश्तेदारों के जाति प्रमाणपत्र, यदि राज्य स्वीकार करता हो।',
        'परिवार के पुराने दस्तावेज़ जिनमें समुदाय दर्ज हो।',
      ],
      gu: [
        'સ્કૂલ છોડવાનું પ્રમાણપત્ર જેમાં જાતિ લખાયેલી હોય, જો ઉપલબ્ધ હોય.',
        'સગપડાંના જાતિ પ્રમાણપત્રો, જો રાજ્ય સ્વીકારતું હોય.',
        'પરિવારના જૂના દસ્તાવેજો જેમાં સમુદાય નોંધાયેલો હોય.',
      ],
    },
    steps: {
      en: [
        'Identify your state\u2019s official portal for caste certificates (start from the National Government Services Portal, link below).',
        'Read your state\u2019s exact document list and application form.',
        'Submit the application at the designated office or online, as your state allows.',
        'Follow up with the issuing authority as instructed by the portal.',
      ],
      hi: [
        'अपने राज्य का जाति प्रमाणपत्र पोर्टल पहचानें (राष्ट्रीय सरकारी सेवा पोर्टल से शुरू करें, लिंक नीचे)।',
        'राज्य की सटीक दस्तावेज़ सूची और आवेदन फॉर्म पढ़ें।',
        'राज्य की प्रक्रिया अनुसार नियत कार्यालय या ऑनलाइन आवेदन जमा करें।',
        'पोर्टल के निर्देश अनुसार जारीकर्ता प्राधिकरण से फॉलो-अप करें।',
      ],
      gu: [
        'તમારા રાજ્યનો જાતિ પ્રમાણપત્રનો સત્તાવાર પોર્ટલ ઓળખો (રાષ્ટ્રીય સરકારી સેવા પોર્ટલથી શરૂ કરો, લિંક નીચે)।',
        'રાજ્યની ચોક્કસ દસ્તાવેજ યાદી અને અરજી ફોર્મ વાંચો.',
        'રાજ્યની પ્રક્રિયા મુજબ નિયત કચેરી કે ઓનલાઇન અરજી રજૂ કરો.',
        'પોર્ટલની સૂચના મુજબ બહાર પાડનાર સત્તાવાળા સાથે ફોલો-અપ કરો.',
      ],
    },
  },

  residence: {
    id: 'residence',
    name: {
      en: 'Residence / Domicile Certificate',
      hi: 'निवास / मूलनिवासी प्रमाणपत्र',
      gu: 'રહેઠાણ / મૂળનિવાસી પ્રમાણપત્ર',
    },
    summary: {
      en: 'A residence (domicile) certificate proves that you live in a particular state. It is often needed for admissions, state quotas and state welfare schemes. In Gujarat, applications are commonly made through the Digital Gujarat portal.',
      hi: 'निवास (मूलनिवासी) प्रमाणपत्र सिद्ध करता है कि आप किसी राज्य के निवासी हैं। यह अक्सर प्रवेश, राज्य कोटा और राज्य योजनाओं के लिए चाहिए। गुजरात में आवेदन आमतौर पर डिजिटल गुजरात पोर्टल से होता है।',
      gu: 'રહેઠાણ (મૂળનિવાસી) પ્રમાણપત્ર સાબિત કરે છે કે તમે ચોક્કસ રાજ્યના રહેવાસી છો. તે ઘણીવાર પ્રવેશ, રાજ્ય કોટા અને રાજ્ય યોજનાઓ માટે જરૂરી હોય છે. ગુજરાતમાં અરજી સામાન્ય રીતે ડિજિટલ ગુજરાત પોર્ટલ થકી થાય છે.',
    },
    eligibleStates: ['gujarat'],
    portalUrl: OFFICIAL_PORTALS.digitalGujarat,
    portalLabel: {
      en: 'Open the official Digital Gujarat portal',
      hi: 'आधिकारिक डिजिटल गुजरात पोर्टल खोलें',
      gu: 'સત્તાવાર ડિજિટલ ગુજરાત પોર્ટલ ખોલો',
    },
    eligibility: {
      en: [
        'You actually live in the state for which you are applying.',
        'Most states require a minimum period of residence — the state portal states the exact rule.',
      ],
      hi: [
        'आप जिस राज्य के लिए आवेदन कर रहे हैं, वहाँ वास्तव में रहते हैं।',
        'अधिकांश राज्य न्यूनतम निवास अवधि माँगते हैं — सटीक नियम राज्य पोर्टल पर है।',
      ],
      gu: [
        'તમે જે રાજ્ય માટે અરજી કરો છે ત્યાં ખરેખર રહેતા હોવા જોઈએ.',
        'મોટાભાગનાં રાજ્યો લઘુતમ રહેઠાણ સમયગાળો માંગે છે — ચોક્કસ નિયમ રાજ્ય પોર્ટલ પર છે.',
      ],
    },
    officialDocuments: {
      en: [
        'Proof of identity as accepted on the state portal.',
        'Proof of address (as accepted on the portal).',
        'Passport-size photograph, where asked.',
      ],
      hi: [
        'राज्य पोर्टल द्वारा स्वीकार्य पहचान प्रमाण।',
        'पते का प्रमाण (पोर्टल पर स्वीकार्य)।',
        'जहाँ माँगा गया हो, पासपोर्ट-साइज़ फोटो।',
      ],
      gu: [
        'રાજ્ય પોર્ટલ દ્વારા સ્વીકાર્ય ઓળખ પુરાવો.',
        'સરનામાનું પ્રમાણ (પોર્ટલ પર સ્વીકાર્ય)।',
        'જ્યાં માંગ્યું હોય ત્યાં પાસપોર્ટ-સાઇઝ ફોટો.',
      ],
    },
    suggestedDocuments: {
      en: [
        'Electricity bill or rent agreement in your name.',
        'Ration card showing the household address.',
        'Property tax receipt, if you own the home.',
      ],
      hi: [
        'आपके नाम पर बिजली बिल या किराया करार।',
        'परिवार का पता दिखाने वाला राशन कार्ड।',
        'संपत्ति कर रसीद, यदि घर आपका है।',
      ],
      gu: [
        'તમારા નામે ઇલેક્ટ્રિસિટી બિલ કે ભાડા કરાર.',
        'પરિવારનું સરનામું બતાવતું રેશન કાર્ડ.',
        'મિલકત વેરાની રસીદ, જો ઘર તમારું હોય.',
      ],
    },
    steps: {
      en: [
        'Open your state\u2019s official portal (for Gujarat, the link below).',
        'Select the Residence / Domicile Certificate service.',
        'Fill the form, upload documents and submit.',
        'Track the application and download/collect the certificate when issued.',
      ],
      hi: [
        'अपने राज्य का आधिकारिक पोर्टल खोलें (गुजरात के लिए नीचे लिंक)।',
        'निवास / मूलनिवासी प्रमाणपत्र सेवा चुनें।',
        'फॉर्म भरें, दस्तावेज़ अपलोड करें और जमा करें।',
        'आवेदन ट्रैक करें और जारी होने पर प्रमाणपत्र लें।',
      ],
      gu: [
        'તમારા રાજ્યનો સત્તાવાર પોર્ટલ ખોલો (ગુજરાત માટે નીચે લિંક)।',
        'રહેઠાણ / મૂળનિવાસી પ્રમાણપત્ર સેવા પસંદ કરો.',
        'ફોર્મ ભરો, દસ્તાવેજો અપલોડ કરો અને રજૂ કરો.',
        'અરજી ટ્રેક કરો અને બહાર પડે ત્યારે પ્રમાણપત્ર મેળવો.',
      ],
    },
  },

  schemes: {
    id: 'schemes',
    name: {
      en: 'Government Schemes',
      hi: 'सरकारी योजनाएँ',
      gu: 'સરકારી યોજનાઓ',
    },
    summary: {
      en: 'The central and state governments run many welfare schemes for students, farmers, women and families. The authoritative, always-current catalogue is the National Government Services Portal — BhashaSetu can point you there and help you check what documents to prepare.',
      hi: 'केंद्र और राज्य सरकारें छात्रों, किसानों, महिलाओं और परिवारों के लिए कई कल्याण योजनाएँ चलाती हैं। अधिकारिक और सदैव-सामयिक सूची राष्ट्रीय सरकारी सेवा पोर्टल है — भाषासेतु वहाँ भेजता है और दस्तावेज़ तैयार करने में मदद करता है।',
      gu: 'કેન્દ્ર અને રાજ્ય સરકારો વિદ્યાર્થીઓ, ખેડૂતો, મહિલાઓ અને પરિવારો માટે ઘણી કલ્યાણ યોજનાઓ ચલાવે છે. સત્તાવાર અને હંમેશા-વર્તમાન યાદી રાષ્ટ્રીય સરકારી સેવા પોર્ટલ છે — ભાષાસેતુ ત્યાં મોકલે છે અને દસ્તાવેજો તૈયાર કરવામાં મદદ કરે છે.',
    },
    portalUrl: OFFICIAL_PORTALS.servicesIndia,
    portalLabel: {
      en: 'Browse schemes on the National Government Services Portal',
      hi: 'राष्ट्रीय सरकारी सेवा पोर्टल पर योजनाएँ देखें',
      gu: 'રાષ્ટ્રીય સરકારી સેવા પોર્ટલ પર યોજનાઓ જુઓ',
    },
    eligibility: {
      en: [
        'Eligibility is different for every scheme (age, income, occupation, state).',
        'BhashaSetu does not state scheme-specific criteria — check the scheme page on the official portal.',
      ],
      hi: [
        'पात्रता हर योजना के लिए अलग है (उम्र, आय, व्यवसाय, राज्य)।',
        'भाषासेतु योजना-विशिष्ट मापदंड नहीं बताता — आधिकारिक पोर्टल पर योजना पृष्ठ देखें।',
      ],
      gu: [
        'લાયકાત દરેક યોજના માટે અલગ છે (ઉંમર, આવક, વ્યવસાય, રાજ્ય)।',
        'ભાષાસેતુ યોજના-વિશિષ્ટ માપદંડ જણાવતું નથી — સત્તાવાર પોર્ટલ પર યોજના પૃષ્ઠ જુઓ.',
      ],
    },
    officialDocuments: {
      en: [
        'Proof of identity — accepted formats are listed on the portal for each scheme.',
        'Proof of residence in your state.',
      ],
      hi: [
        'पहचान प्रमाण — स्वीकार्य प्रारूप पोर्टल पर प्रत्येक योजना के लिए दिए हैं।',
        'अपने राज्य में निवास का प्रमाण।',
      ],
      gu: [
        'ઓળખ પુરાવો — સ્વીકાર્ય પ્રકારો પોર્ટલ પર દરેક યોજના માટે આપેલા છે.',
        'તમારા રાજ્યમાં રહેઠાણનું પ્રમાણ.',
      ],
    },
    suggestedDocuments: {
      en: [
        'Income certificate, if the scheme is income-linked.',
        'Caste certificate, if the scheme targets specific communities.',
        'Bank passbook copy for benefit transfers, where the portal allows checking it yourself.',
      ],
      hi: [
        'आय प्रमाणपत्र, यदि योजना आय-आधारित है।',
        'जाति प्रमाणपत्र, यदि योजना विशेष समुदायों के लिए है।',
        'लाभ हस्तांतरण के लिए बैंक पासबुक की प्रति, जहाँ पोर्टल स्वयं जाँच की अनुमति दे।',
      ],
      gu: [
        'આવક પ્રમાણપત્ર, જો યોજના આવક-આધારિત હોય.',
        'જાતિ પ્રમાણપત્ર, જો યોજના ચોક્કસ સમુદાયો માટે હોય.',
        'લાભ ટ્રાન્સફર માટે બેંક પાસબુકની નકલ, જ્યાં પોર્ટલ જાતે ચકાસવાની પરવાનગી આપે.',
      ],
    },
    steps: {
      en: [
        'Open the National Government Services Portal (link below).',
        'Search for the scheme or browse by category (students, farmers, women, etc.).',
        'Read the scheme page for eligibility and the exact document list.',
        'Apply through the link given on the official scheme page.',
      ],
      hi: [
        'राष्ट्रीय सरकारी सेवा पोर्टल खोलें (नीचे लिंक)।',
        'योजना खोजें या श्रेणी से ब्राउज़ करें (छात्र, किसान, महिला आदि)।',
        'पात्रता और सटीक दस्तावेज़ सूची के लिए योजना पृष्ठ पढ़ें।',
        'आधिकारिक योजना पृष्ठ पर दिए लिंक से आवेदन करें।',
      ],
      gu: [
        'રાષ્ટ્રીય સરકારી સેવા પોર્ટલ ખોલો (નીચે લિંક)।',
        'યોજના શોધો કે શ્રેણી પ્રમાણે જુઓ (વિદ્યાર્થી, ખેડૂત, મહિલા વગેરે)।',
        'લાયકાત અને ચોક્કસ દસ્તાવેજ યાદી માટે યોજના પૃષ્ઠ વાંચો.',
        'સત્તાવાર યોજના પૃષ્ઠ પર આપેલ લિંકથી અરજી કરો.',
      ],
    },
  },
};

export const SERVICE_IDS = ['income', 'caste', 'residence', 'schemes'] as const;
