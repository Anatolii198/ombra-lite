/* Interface words only. The menu itself lives in js/menu.js, so a translator
   can work here without ever opening the programme, and the other way round. */
const I18N = {
  en: {
    langName: 'English',
    nav: { menu: 'Menu', place: 'Visit' },
    hero: {
      kicker: 'Warsaw · since 2019',
      title: 'A small dark room<br>and very good coffee',
      lead: 'Twelve seats, one roaster, a bar you can lean on. We open before the office does and we close when the last cup is finished.',
      cta: 'See the menu',
      cta2: 'How to find us'
    },
    open: { now: 'Open now', until: 'until {time}', closing: 'closing in {left}', shut: 'Closed', opens: 'opens {day} at {time}', today: 'today', tomorrow: 'tomorrow' },
    facts: { items: 'things on the menu', cats: 'parts to the menu', seats: 'seats inside', roast: 'roasted on site' , kg: 'kg' },
    menu: { title: 'The menu', lead: 'It changes when the coffee does. Prices include everything; we do not add a service charge.', veg: 'vegetarian', from: 'from' },
    place: {
      title: 'Come in',
      hours: 'Opening hours', address: 'Address', phone: 'Telephone', route: 'Open in maps',
      closed: 'closed',
      days: { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' },
      short: { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' }
    },
    foot: { rights: 'All rights reserved', made: 'Template by NovaWeb Design', theme: 'Theme', top: 'Back to top' }
  },

  pl: {
    langName: 'Polski',
    nav: { menu: 'Menu', place: 'Dojazd' },
    hero: {
      kicker: 'Warszawa · od 2019',
      title: 'Mała ciemna sala<br>i bardzo dobra kawa',
      lead: 'Dwanaście miejsc, jeden piec, bar, o który można się oprzeć. Otwieramy się przed biurami i zamykamy, gdy kończy się ostatnia filiżanka.',
      cta: 'Zobacz menu',
      cta2: 'Jak trafić'
    },
    open: { now: 'Otwarte', until: 'do {time}', closing: 'zamykamy za {left}', shut: 'Zamknięte', opens: 'otwieramy {day} o {time}', today: 'dziś', tomorrow: 'jutro' },
    facts: { items: 'pozycji w menu', cats: 'części menu', seats: 'miejsc w środku', roast: 'palone na miejscu' , kg: 'kg' },
    menu: { title: 'Menu', lead: 'Zmienia się razem z kawą. Ceny zawierają wszystko, nie doliczamy serwisu.', veg: 'wegetariańskie', from: 'od' },
    place: {
      title: 'Wpadnij',
      hours: 'Godziny otwarcia', address: 'Adres', phone: 'Telefon', route: 'Otwórz w mapach',
      closed: 'zamknięte',
      days: { mon: 'Poniedziałek', tue: 'Wtorek', wed: 'Środa', thu: 'Czwartek', fri: 'Piątek', sat: 'Sobota', sun: 'Niedziela' },
      short: { mon: 'Pon', tue: 'Wt', wed: 'Śr', thu: 'Czw', fri: 'Pt', sat: 'Sob', sun: 'Nd' }
    },
    foot: { rights: 'Wszelkie prawa zastrzeżone', made: 'Szablon: NovaWeb Design', theme: 'Motyw', top: 'Do góry' }
  },

  uk: {
    langName: 'Українська',
    nav: { menu: 'Меню', place: 'Як дійти' },
    hero: {
      kicker: 'Варшава · з 2019',
      title: 'Маленька темна зала<br>і дуже добра кава',
      lead: 'Дванадцять місць, один ростер, стійка, на яку можна спертися. Ми відчиняємось раніше за офіси й зачиняємось, коли допито останню чашку.',
      cta: 'Подивитись меню',
      cta2: 'Як нас знайти'
    },
    open: { now: 'Зараз відчинено', until: 'до {time}', closing: 'зачиняємось через {left}', shut: 'Зачинено', opens: 'відчиняємось {day} о {time}', today: 'сьогодні', tomorrow: 'завтра' },
    facts: { items: 'позицій у меню', cats: 'частини меню', seats: 'місць усередині', roast: 'смажимо на місці' , kg: 'кг' },
    menu: { title: 'Меню', lead: 'Змінюється разом із кавою. Ціни остаточні, сервіс не додаємо.', veg: 'вегетаріанське', from: 'від' },
    place: {
      title: 'Заходьте',
      hours: 'Години роботи', address: 'Адреса', phone: 'Телефон', route: 'Відкрити на карті',
      closed: 'зачинено',
      days: { mon: 'Понеділок', tue: 'Вівторок', wed: 'Середа', thu: 'Четвер', fri: 'П’ятниця', sat: 'Субота', sun: 'Неділя' },
      short: { mon: 'Пн', tue: 'Вт', wed: 'Ср', thu: 'Чт', fri: 'Пт', sat: 'Сб', sun: 'Нд' }
    },
    foot: { rights: 'Усі права захищені', made: 'Шаблон: NovaWeb Design', theme: 'Тема', top: 'Нагору' }
  }
};
