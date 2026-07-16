// بيانات الأبراج المشتركة — تُستخدم في أدوات الحاسبة التفاعلية
const ZODIAC = [
  { slug:"aries", name:"الحمل", symbol:"♈", element:"fire", start:[3,21], end:[4,19], quality:"cardinal" },
  { slug:"taurus", name:"الثور", symbol:"♉", element:"earth", start:[4,20], end:[5,20], quality:"fixed" },
  { slug:"gemini", name:"الجوزاء", symbol:"♊", element:"air", start:[5,21], end:[6,20], quality:"mutable" },
  { slug:"cancer", name:"السرطان", symbol:"♋", element:"water", start:[6,21], end:[7,22], quality:"cardinal" },
  { slug:"leo", name:"الأسد", symbol:"♌", element:"fire", start:[7,23], end:[8,22], quality:"fixed" },
  { slug:"virgo", name:"العذراء", symbol:"♍", element:"earth", start:[8,23], end:[9,22], quality:"mutable" },
  { slug:"libra", name:"الميزان", symbol:"♎", element:"air", start:[9,23], end:[10,22], quality:"cardinal" },
  { slug:"scorpio", name:"العقرب", symbol:"♏", element:"water", start:[10,23], end:[11,21], quality:"fixed" },
  { slug:"sagittarius", name:"القوس", symbol:"♐", element:"fire", start:[11,22], end:[12,21], quality:"mutable" },
  { slug:"capricorn", name:"الجدي", symbol:"♑", element:"earth", start:[12,22], end:[1,19], quality:"cardinal" },
  { slug:"aquarius", name:"الدلو", symbol:"♒", element:"air", start:[1,20], end:[2,18], quality:"fixed" },
  { slug:"pisces", name:"الحوت", symbol:"♓", element:"water", start:[2,19], end:[3,20], quality:"mutable" },
];

const ELEMENT_COLOR = { fire:"#ff6b4a", earth:"#7c9a5c", air:"#5dbedb", water:"#5b8fd6" };
const ELEMENT_NAME = { fire:"النار", earth:"التراب", air:"الهواء", water:"الماء" };

function findSignByDate(month, day) {
  for (const s of ZODIAC) {
    const [sm, sd] = s.start, [em, ed] = s.end;
    if (sm > em) { // يمتد عبر نهاية السنة (الجدي)
      if ((month === sm && day >= sd) || (month === em && day <= ed)) return s;
    } else {
      if ((month === sm && day >= sd) || (month === em && day <= ed) || (month > sm && month < em)) return s;
    }
  }
  return null;
}

function signBySlug(slug) { return ZODIAC.find(s => s.slug === slug) || null; }
