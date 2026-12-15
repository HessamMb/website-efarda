import type { companies } from "./companies";

export const boardRoles = {
  ceo: { fa: "مدیرعامل", en: "CEO" },
  ceoMember: { fa: "مدیرعامل و عضو هیئت‌مدیره", en: "CEO and Board Member" },
  ceoViceChair: { fa: "مدیرعامل و نایب‌رئیس هیئت‌مدیره", en: "CEO and Board Vice Chair" },
  chair: { fa: "رئیس هیئت‌مدیره", en: "Board Chair" },
  viceChair: { fa: "نایب‌رئیس هیئت‌مدیره", en: "Board Vice Chair" },
  member: { fa: "عضو هیئت‌مدیره", en: "Board Member" },
};

type Member = [fa: string, en: string, role: keyof typeof boardRoles, portrait?: string];

// Portrait filenames refer to the original slides, independently of the current board order.
export const boardMembers: Record<(typeof companies)[number]["slug"], Member[]> = {
  timcheh: [],
  lendo: [
    ["سیدحسین سیداصفهانی", "Seyed Hossein Seyed Esfahani", "chair"],
    ["هادی امینی هراتی", "Hadi Amini Herati", "viceChair"],
    ["علیرضا قنادان", "Alireza Ghanadan", "ceo"],
  ],
  damavand: [],
  "nedaye-pardakht": [
    ["محمد کوچکی پهنه‌کلائی", "Mohammad Kouchaki Pahneh Kalaei", "chair"],
    ["آزاده سادات سنگ‌سفیدی", "Azadeh Sadat Sangsafidi", "viceChair"],
    ["آرمان امینی", "Arman Amini", "ceoMember"],
  ],
  "ertebat-farda": [
    ["سید مهدی رضائی", "Seyed Mehdi Rezaei", "chair", "3-4"],
    ["مهدی باستان", "Mehdi Bastan", "ceoViceChair", "3-5"],
    ["وجیه‌اله زارع", "Vajihollah Zare", "member", "3-2"],
    ["حمیدرضا محبعلی مزلقانی", "Hamidreza Mohebali Mazlaghani", "member", "3-1"],
    ["محمد ربیع‌زاده", "Mohammad Rabizadeh", "member", "3-3"],
  ],
  "bamdad-roshan": [
    ["محمد کوچکی پهنه‌کلائی", "Mohammad Kouchaki Pahneh Kalaei", "chair"],
    ["سید مهدی رضائی", "Seyed Mehdi Rezaei", "viceChair", "8-2"],
    ["حمیدرضا محبعلی مزلقانی", "Hamidreza Mohebali Mazlaghani", "member", "8-1"],
    ["فرشید اردوانی", "Farshid Ardavani", "ceo", "8-4"],
  ],
  "razi-insurance": [
    ["صدیقه باصفا", "Sedigheh Basafa", "chair"],
    ["پارسا مرادپور", "Parsa Moradpour", "ceoMember"],
    ["محسن امیری", "Mohsen Amiri", "viceChair"],
  ],
  infono: [
    ["صادق نوری", "Sadegh Nouri", "chair"],
    ["سمیرا رحیمی آلوقره", "Samira Rahimi Alughareh", "viceChair"],
    ["وحید ناجی", "Vahid Naji", "member"],
    ["عادل اشراقی", "Adel Eshraghi", "ceo"],
  ],
  pipa: [
    ["مهدی باستان", "Mehdi Bastan", "chair", "5-3"],
    ["یوسف پناهی گرجی‌محله", "Yousef Panahi Gorji Mahalleh", "viceChair", "5-2"],
    ["محمدرضا بهرامی", "Mohammadreza Bahrami", "member", "5-1"],
    ["صدرا بابائی", "Sadra Babaei", "ceo", "5-4"],
  ],
  segal: [
    ["محمد صالحی‌فر", "Mohammad Salehifar", "viceChair"],
    ["محمد گودرزی", "Mohammad Goudarzi", "chair"],
    ["محمد عباسی", "Mohammad Abbasi", "member"],
    ["یاسر حسن‌زاده رحیم‌آبادی", "Yaser Hassanzadeh Rahimabadi", "ceo"],
  ],
  "behin-farda": [
    ["سیدعلی جلالی نظری", "Seyed Ali Jalali Nazari", "chair", "4-2"],
    ["پویان عطاآبادی", "Pouyan Ataabadi", "ceoMember", "4-3"],
    ["مهدی باستان", "Mehdi Bastan", "viceChair", "4-1"],
  ],
  finnotech: [
    ["علی بنیادی نائینی", "Ali Bonyadi Naeini", "chair"],
    ["صدرا بابائی", "Sadra Babaei", "viceChair", "5-4"],
    ["محمدجعفر عبدی", "Mohammadjafar Abdi", "member"],
    ["هومن ملک لی", "Houman Malek Li", "ceo"],
  ],
  finnova: [
    ["مهدی باستان", "Mehdi Bastan", "chair", "6-2"],
    ["صدرا بابائی", "Sadra Babaei", "viceChair", "5-4"],
    ["یاسر خانی کشمرزی", "Yaser Khani Kashmarzi", "ceoMember", "6-3"],
  ],
};
