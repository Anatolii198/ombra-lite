/* The menu. One list, three languages, plain numbers for prices.
   Every count on the page — positions, categories, the strip of facts —
   is worked out from this file, so nothing has to be kept in step by hand. */
const MENU = [
  {
    id: 'coffee',
    photo: 'img/cat-coffee.jpg',
    t: { en: 'Coffee', pl: 'Kawa', uk: 'Кава' },
    note: {
      en: 'Roasted on Tuesdays, poured until it runs out.',
      pl: 'Palona we wtorki, nalewana aż się skończy.',
      uk: 'Смажимо у вівторок, наливаємо поки є.'
    },
    items: [
      { price: 14, veg: false,
        t: { en: 'Espresso', pl: 'Espresso', uk: 'Еспресо' },
        d: { en: 'Brazil, Cerrado. Cocoa and baked apple.',
             pl: 'Brazylia, Cerrado. Kakao i pieczone jabłko.',
             uk: 'Бразилія, Серрадо. Какао й печене яблуко.' } },
      { price: 17, veg: false,
        t: { en: 'Flat white', pl: 'Flat white', uk: 'Флет вайт' },
        d: { en: 'Two shots, steamed milk, no foam to speak of.',
             pl: 'Dwa shoty, mleko, prawie bez pianki.',
             uk: 'Два шоти, молоко, майже без піни.' } },
      { price: 19, veg: false,
        t: { en: 'Filter of the week', pl: 'Filter tygodnia', uk: 'Фільтр тижня' },
        d: { en: 'Ethiopia, Guji. Bergamot, apricot, long finish.',
             pl: 'Etiopia, Guji. Bergamotka, morela, długi finisz.',
             uk: 'Ефіопія, Ґуджі. Бергамот, абрикос, довге післясмак.' } },
      { price: 21, veg: false,
        t: { en: 'Cardamom latte', pl: 'Latte z kardamonem', uk: 'Лате з кардамоном' },
        d: { en: 'Ground fresh at the bar. Honey optional.',
             pl: 'Mielony przy barze. Miód opcjonalnie.',
             uk: 'Мелемо біля стійки. Мед за бажанням.' } }
    ]
  },
  {
    id: 'brunch',
    photo: 'img/cat-brunch.jpg',
    t: { en: 'All day brunch', pl: 'Brunch cały dzień', uk: 'Бранч цілий день' },
    note: {
      en: 'Served from open to close. Yes, at 18:40 as well.',
      pl: 'Od otwarcia do zamknięcia. Tak, o 18:40 też.',
      uk: 'Від відкриття до закриття. Так, і о 18:40 теж.'
    },
    items: [
      { price: 32, veg: true,
        t: { en: 'Eggs on sourdough', pl: 'Jajka na zakwasie', uk: 'Яйця на заквасці' },
        d: { en: 'Soft scramble, cultured butter, chives.',
             pl: 'Jajecznica, masło, szczypiorek.',
             uk: 'Ніжна яєчня, вершкове масло, зелена цибуля.' } },
      { price: 38, veg: false,
        t: { en: 'Smoked trout toast', pl: 'Tost z wędzonym pstrągiem', uk: 'Тост з копченою фореллю' },
        d: { en: 'Horseradish cream, pickled cucumber, dill.',
             pl: 'Chrzan, ogórek kiszony, koper.',
             uk: 'Хріновий крем, квашений огірок, кріп.' } },
      { price: 29, veg: true,
        t: { en: 'Porridge, baked plum', pl: 'Owsianka z pieczoną śliwką', uk: 'Каша з печеною сливою' },
        d: { en: 'Oats cooked in oat milk. Toasted seeds.',
             pl: 'Owies na mleku owsianym. Prażone pestki.',
             uk: 'Овес на вівсяному молоці. Підсмажене насіння.' } },
      { price: 41, veg: false,
        t: { en: 'Ombra plate', pl: 'Talerz Ombra', uk: 'Тарілка Ombra' },
        d: { en: 'Everything above, smaller, for two to argue over.',
             pl: 'Wszystko powyżej, mniejsze, dla dwojga.',
             uk: 'Усе вище, менше, щоб ділити на двох.' } }
    ]
  },
  {
    id: 'pastry',
    photo: 'img/cat-pastry.jpg',
    t: { en: 'Pastry', pl: 'Wypieki', uk: 'Випічка' },
    note: {
      en: 'Baked next door at six. When it is gone, it is gone.',
      pl: 'Pieczone obok o szóstej. Jak się skończy, to koniec.',
      uk: 'Печуть поряд о шостій. Скінчилось — то скінчилось.'
    },
    items: [
      { price: 12, veg: false,
        t: { en: 'Butter croissant', pl: 'Croissant maślany', uk: 'Масляний круасан' },
        d: { en: 'Two days of folding, eleven minutes of eating.',
             pl: 'Dwa dni składania, jedenaście minut jedzenia.',
             uk: 'Два дні складання, одинадцять хвилин їсти.' } },
      { price: 15, veg: false,
        t: { en: 'Cardamom bun', pl: 'Bułka kardamonowa', uk: 'Булочка з кардамоном' },
        d: { en: 'Sticky at the bottom. That is on purpose.',
             pl: 'Lepka na spodzie. Tak ma być.',
             uk: 'Липка знизу. Так і задумано.' } },
      { price: 18, veg: false,
        t: { en: 'Basque cheesecake', pl: 'Sernik baskijski', uk: 'Баскський чизкейк' },
        d: { en: 'Burnt on top, barely set in the middle.',
             pl: 'Przypieczony z wierzchu, płynny w środku.',
             uk: 'Підгорілий зверху, текучий усередині.' } },
      { price: 16, veg: false,
        t: { en: 'Rye chocolate cookie', pl: 'Ciastko żytnie z czekoladą', uk: 'Житнє печиво з шоколадом' },
        d: { en: 'Dark rye, 70% chocolate, flaky salt.',
             pl: 'Ciemne żyto, czekolada 70%, sól.',
             uk: 'Темне жито, шоколад 70%, пластівці солі.' } }
    ]
  }
];

/* What people say. Replace with your own — and only with real ones. */
const PLACE = { seats: 12, roastKg: 12 };
