// DRAFT: must be checked by a tajwid teacher with sanad. Hafs 'an 'Asim.
// Source: Belajar Tajwid dari Nol, Jilid 1, Bab 3 and 5; exceptions added for teacher review.
const RULES=[
{name:"Izhar Halqi",letters:"ء ه ع ح غ خ",how:"Nun sukun atau tanwin dibaca jelas.",ex:["مِنْ هَادٍ","أَنْعَمْتَ","مِنْ خَيْرٍ","عَلِيمٌ حَكِيمٌ"]},
{name:"Idgham Bighunnah",letters:"ي ن م و",how:"Dilebur dengan dengung, antar dua kata.",ex:["مَنْ يَقُولُ","مِنْ نِعْمَةٍ","مِنْ مَالٍ","مِنْ وَالٍ"]},
{name:"Idgham Bilaghunnah",letters:"ل ر",how:"Dilebur tanpa dengung.",ex:["مِنْ رَبِّهِمْ","مِنْ لَدُنْهُ"]},
{name:"Iqlab",letters:"ب",how:"Menjadi bunyi mim samar, disertai dengung.",ex:["مِنْ بَعْدِ","سَمِيعٌ بَصِيرٌ"]},
{name:"Ikhfa' Haqiqi",letters:"ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",how:"Disamarkan, disertai dengung.",ex:["مِنْ قَبْلِ","مِنْ شَرِّ","أَنْتُمْ","مِنْ فَضْلِ","رِيحًا صَرْصَرًا"]},
{name:"Izhar Mutlaq",letters:"ي و",how:"Dalam satu kata, nun tetap dibaca jelas.",ex:["الدُّنْيَا","بُنْيَانٌ","صِنْوَانٌ","قِنْوَانٌ"]}
];
// Riwayat Hafs, jalur Syathibiyyah.
const EXCEPTIONS=[
"يٰسٓ وَالْقُرْآنِ (36:1–2): nun pada “Sin” dibaca jelas saat disambung.",
"نٓ وَالْقَلَمِ (68:1): nun dibaca jelas saat disambung.",
"مَنْ رَاقٍ (75:27): saktah (jeda singkat tanpa napas), tanpa idgham."
];
const AREAS={"Halq (tenggorokan)":"ء ه ع ح غ خ","Lisan (lidah)":"ق ك ج ش ي ض ل ن ر ط د ت ص ز س ظ ذ ث","Syafatain (bibir)":"ف ب م و"};
// Game points are a design choice, not a tajwid ruling.
const POINTS={1:"ب ي و ر ن م ل ا",2:"ف ع ح د ه ك س ت",3:"غ خ ذ ط ق ص ش ج",5:"ء ظ ض ز ث"};
