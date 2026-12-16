const translations = {
  ru: {
    title: 'ALA TOO — Кыргызстан ближе, чем кажется',
    languageLabel: 'Язык',
    description: 'Откройте Кыргызстан: путешествия к Иссык-Кулю, Сон-Кулю и вершинам Тянь-Шаня.',
    home: 'ALA TOO — главная',
    menu: 'Открыть меню',
    nav: ['Главная', 'Туры', 'О нас', 'Партнёрам', 'Впечатления', 'Контакты', 'Спланировать поездку ↗'],
    hero: ['Там, где начинается свобода', 'Кыргызстан.<br>Ближе к горам.<br><em>Ближе к себе.</em>', 'Тропы Тянь-Шаня, тишина высокогорных озёр и тепло кочевого гостеприимства. Найдите своё путешествие.', 'Открыть маршруты', 'Центральная Азия · Кыргызстан', 'Впечатления, которые останутся с вами', 'Листайте, чтобы почувствовать ↓'],
    strip: ['Горы и неторопливые дороги', 'Знакомство с культурой', 'Маршруты в своём ритме', 'От озёр до перевалов'],
    toursIntro: ['Выберите своё приключение', 'У каждого пути —<br>своя история', 'Первые шаги в горах или неделя вдали от суеты — начните с того, что вам близко.'],
    filters: ['Все маршруты', 'Озёра и отдых', 'Походы в горы', 'Культура кочевников'],
    routes: {
      lake: { badge: 'Вода, горы и ничего лишнего', duration: '◷ 5 дней', pace: '○ Спокойный ритм', title: 'Вокруг Иссык-Куля', description: 'Берега большого озера, ущелья и прогулки по окрестностям Каракола.', season: 'Июнь — сентябрь', aria: 'Подробнее о маршруте вокруг Иссык-Куля', detail: 'Путешествие для знакомства с озером и природой его окрестностей.', days: ['Выезд из Бишкека и дорога к озеру.', 'Прогулки по северному берегу.', 'Переезд в Каракол и знакомство с городом.', 'Южный берег: пейзажи и остановки по пути.', 'Возвращение в Бишкек.'] },
      mountain: { badge: 'Для тех, кого зовут вершины', duration: '◷ 3 дня', pace: '△ Активный маршрут', title: 'Тропами Ала-Арчи', description: 'Хвойный воздух, горные реки и пешие маршруты среди вершин.', season: 'Июнь — сентябрь', aria: 'Подробнее о маршруте по Ала-Арче', detail: 'Несколько дней с базой в Бишкеке и выездами в горы. Конкретные тропы выбираются по подготовке группы.', days: ['Приезд, подготовка и знакомство с маршрутом.', 'Выезд в Ала-Арчу и прогулка по долине.', 'Дополнительный пеший маршрут по силам группы и возвращение.'] },
      culture: { badge: 'Почувствовать другой ритм', duration: '◷ 4 дня', pace: '○ Вдали от города', title: 'Под небом Сон-Куля', description: 'Высокогорное озеро, ночёвки в юрте и знакомство с жизнью на жайлоо.', season: 'Июль — август', aria: 'Подробнее о маршруте на Сон-Куль', detail: 'Неспешный маршрут к высокогорному озеру с ночёвкой в юрточном лагере.', days: ['Дорога из Бишкека в Кочкор.', 'Переезд к Сон-Кулю при подходящих дорожных условиях.', 'День у озера и знакомство с бытом на жайлоо.', 'Возвращение в Бишкек.'] },
      jyrgalan: { badge: 'Пешие походы по долине Джыргалан', duration: '◷ 5 дней', pace: '△ Пешие походы', title: 'Пешком по Джыргалану', description: 'Пятидневный маршрут с пешими прогулками по долине Джыргалан.', season: 'Июнь — октябрь', aria: 'Подробнее о маршруте Пешком по Джыргалану', detail: 'Пятидневный маршрут с пешими прогулками по долине Джыргалан.', start: 'Джыргалан', price: 'Цена по запросу', days: [] },
    },
    routeNote: 'Организуем индивидуальные и небольшие групповые поездки. Маршрут, темп и состав услуг согласовываются с учётом сезона и подготовки.',
    story: ['Горный пейзаж', 'Больше природы. Больше настоящего.', 'Страна, которую чувствуешь', 'Здесь роскошь —<br>это пространство', 'Проснуться от света за полотном юрты. Разделить горячий чай после дороги. Остановиться у озера просто потому, что не хочется ехать дальше.', 'Кыргызстан приглашает замедлиться: пройти по горной тропе, познакомиться с традициями и увидеть, сколько разного может вместить одно путешествие.', 'Озёра, ущелья и открытые горизонты', 'Юрты, местная кухня и живые традиции', 'Время для открытий и для себя'],
    planning: {
      intro: ['Первый шаг к путешествию', 'Каким будет<br>ваш Кыргызстан?', 'Расскажите о формате и датах поездки. Мы подберём маршрут, программу и вариант размещения под вашу компанию.', 'Оставьте контакт для расчёта и уточнения программы. Заявка не является подтверждением бронирования.'],
      name: 'Как к вам обращаться', email: 'Email', contact: 'Email, Telegram или телефон', interest: 'Выберите тур', travellers: 'Число путешественников', topic: 'Тема заявки', month: 'Когда хотите поехать?', message: 'Комментарий (необязательно)', consent: 'Согласен(на) на передачу контакта организатору для ответа на заявку.',
      namePlaceholder: 'Ваше имя', contactPlaceholder: '@username или +996...',
      interests: ['Вокруг Иссык-Куля', 'Тропами Ала-Арчи', 'Под небом Сон-Куля', 'Джыргалан'],
      months: ['Пока выбираю', 'Июнь', 'Июль', 'Август', 'Сентябрь'],
      submit: 'Отправить заявку', sending: 'Отправляем заявку...', success: 'Заявка отправлена организатору. Мы свяжемся с вами для расчёта и уточнения маршрута.', error: 'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.', download: 'Скачать программу ↓', memoNote: 'Итоговая программа составляется по датам поездки с учётом погоды, подготовки группы и доступности маршрута. Бронирование подтверждается отдельно.',
    },
    faq: ['Перед дорогой', 'Хорошо знать заранее', ['Как выбрать подходящий маршрут?', 'Ориентируйтесь на свою подготовку и привычный темп. Для первого знакомства подойдёт поездка вокруг Иссык-Куля с короткими прогулками. Горные походы требуют отдельного обсуждения нагрузки, высоты и снаряжения с гидом.'], ['Что взять с собой в горы?', 'Удобную обувь с цепкой подошвой, тёплый слой, защиту от дождя, головной убор, солнцезащитные очки и личные необходимые вещи. Уточните окончательный список у организатора: он зависит от сезона, высоты и ночёвок.'], ['Можно ли изменить программу под себя?', 'Эти маршруты — отправная точка для планирования. Перед бронированием с выбранным организатором согласуйте темп, транспорт, проживание, питание и запасные варианты на случай погоды.']],
    footer: ['Организация индивидуальных и групповых путешествий по Кыргызстану.<br>Маршруты, гиды, транспорт и проживание.', 'Наверх ↑'],
    dialog: ['Закрыть', 'Итоговая программа составляется по датам поездки с учётом погоды, подготовки группы и доступности маршрута.', 'Уточнить стоимость'],
  },
  en: {
    title: 'ALA TOO — Kyrgyzstan is closer than you think',
    languageLabel: 'Language',
    description: 'Discover Kyrgyzstan: travel to Issyk-Kul, Song-Kul and the peaks of the Tian Shan.',
    home: 'ALA TOO — home',
    menu: 'Open menu',
    nav: ['Home', 'Tours', 'About us', 'For partners', 'Experiences', 'Contacts', 'Plan your trip ↗'],
    hero: ['Where freedom begins', 'Kyrgyzstan.<br>Closer to the mountains.<br><em>Closer to yourself.</em>', 'Tian Shan trails, quiet alpine lakes and the warmth of nomadic hospitality. Find a journey of your own.', 'Explore routes', 'Central Asia · Kyrgyzstan', 'Memories that stay with you', 'Scroll to explore ↓'],
    strip: ['Mountains and unhurried roads', 'A glimpse of local culture', 'Journeys at your own pace', 'From lakes to mountain passes'],
    toursIntro: ['Choose your adventure', 'Every path has<br>a story', 'From your first mountain walk to a week away from the crowds, start with what feels right.'],
    filters: ['All routes', 'Lakes & relaxation', 'Mountain hikes', 'Nomadic culture'],
    routes: {
      lake: { badge: 'Water, mountains and room to breathe', duration: '◷ 5 days', pace: '○ Easy pace', title: 'Around Issyk-Kul', description: 'The lakeshore, mountain gorges and walks around Karakol.', season: 'June — September', aria: 'More about the Issyk-Kul route', detail: 'A trip to discover the lake and the landscapes around it.', days: ['Depart Bishkek and travel to the lake.', 'Explore the northern shore.', 'Travel to Karakol and discover the town.', 'Take in the southern shore and stop along the way.', 'Return to Bishkek.'] },
      mountain: { badge: 'For those drawn to the peaks', duration: '◷ 3 days', pace: '△ Active route', title: 'Trails of Ala-Archa', description: 'Pine-scented air, mountain streams and hiking beneath the peaks.', season: 'June — September', aria: 'More about the Ala-Archa route', detail: 'Several days based in Bishkek with trips into the mountains. Trails are chosen to suit the group.', days: ['Arrive, prepare and review the route.', 'Visit Ala-Archa and walk through the valley.', 'Take an additional hike suited to the group, then return.'] },
      culture: { badge: 'Find a different rhythm', duration: '◷ 4 days', pace: '○ Far from the city', title: 'Under the skies of Song-Kul', description: 'An alpine lake, a night in a yurt and a glimpse of life on the jailoo.', season: 'July — August', aria: 'More about the Song-Kul route', detail: 'An unhurried trip to a high-altitude lake, with a night at a yurt camp.', days: ['Travel from Bishkek to Kochkor.', 'Continue to Song-Kul when road conditions allow.', 'Spend a day by the lake and discover life on the jailoo.', 'Return to Bishkek.'] },
      jyrgalan: { badge: 'Hiking through the Jyrgalan valley', duration: '◷ 5 days', pace: '△ Hiking', title: 'Hiking Jyrgalan', description: 'A five-day route with hiking walks through the Jyrgalan valley.', season: 'June — October', aria: 'More about the Hiking Jyrgalan route', detail: 'A five-day route with hiking walks through the Jyrgalan valley.', start: 'Jyrgalan', price: 'Price on request', days: [] },
    },
    routeNote: 'We organize private and small-group trips. The route, pace and services are tailored to the season and the group’s experience.',
    story: ['Mountain landscape', 'More nature. More real.', 'A country you can feel', 'Here, luxury is<br>having space', 'Wake to light through a yurt wall. Share hot tea after the road. Stop by a lake simply because you do not want to leave yet.', 'Kyrgyzstan invites you to slow down: walk a mountain trail, meet local traditions and discover how much one journey can hold.', 'Lakes, gorges and open horizons', 'Yurts, local food and living traditions', 'Time to explore and time for yourself'],
    planning: {
      intro: ['The first step of your journey', 'What will<br>your Kyrgyzstan be?', 'Tell us the dates and format of your trip. We will tailor the route, itinerary and accommodation to your group.', 'Leave your contact for a quote and itinerary details. This request is not a booking confirmation.'],
      name: 'What should we call you?', email: 'Email', contact: 'Email, Telegram or phone', interest: 'Choose a tour', travellers: 'Number of travellers', topic: 'Request topic', month: 'When would you like to go?', message: 'Comment (optional)', consent: 'I agree to share my contact details with the organizer so they can reply to my request.',
      namePlaceholder: 'Your name', contactPlaceholder: '@username or phone number',
      interests: ['Around Issyk-Kul', 'Trails of Ala-Archa', 'Under the skies of Song-Kul', 'Jyrgalan'],
      months: ['Still deciding', 'June', 'July', 'August', 'September'],
      submit: 'Send request', sending: 'Sending your request...', success: 'Your request has been sent to the organizer. We will contact you to prepare a quote and confirm the route.', error: 'Could not send your request. Check your connection and try again.', download: 'Download itinerary ↓', memoNote: 'The final itinerary is prepared for your travel dates, considering weather, group experience and route availability. A separate booking confirmation is required.',
    },
    faq: ['Before you go', 'Good to know', ['How do I choose the right route?', 'Consider your fitness and preferred pace. A trip around Issyk-Kul with short walks is a gentle introduction. Discuss exertion, altitude and equipment with a guide before a mountain trek.'], ['What should I bring to the mountains?', 'Bring sturdy shoes, warm layers, rain protection, a hat, sunglasses and personal essentials. Confirm the final packing list with the organizer; it depends on season, altitude and overnight stays.'], ['Can I tailor the itinerary?', 'These routes are a starting point. Before booking, agree on pace, transport, lodging, meals and weather alternatives with your chosen organizer.']],
    footer: ['Private and small-group journeys across Kyrgyzstan.<br>Routes, guides, transport and accommodation.', 'Back to top ↑'],
    dialog: ['Close', 'The final itinerary is prepared for your travel dates, considering weather, group experience and route availability.', 'Ask about pricing'],
  },
  ky: {
    title: 'ALA TOO — Кыргызстан сиз ойлогондон да жакын',
    languageLabel: 'Тил',
    description: 'Кыргызстанды ачыңыз: Ысык-Көлгө, Соң-Көлгө жана Тянь-Шандын чокуларына саякаттаңыз.',
    home: 'ALA TOO — башкы бет',
    menu: 'Менюну ачуу',
    nav: ['Башкы бет', 'Саякаттар', 'Биз жөнүндө', 'Өнөктөштөргө', 'Көз карандылыктар', 'Байланыштар', 'Саякатты пландоо ↗'],
    hero: ['Эркиндик башталган жер', 'Кыргызстан.<br>Тоолорго жакын.<br><em>Өзүңүзгө жакын.</em>', 'Тянь-Шандын жолдору, бийик тоолуу көлдөрдүн тынчтыгы жана көчмөн меймандостугу. Өзүңүзгө ылайык саякатты табыңыз.', 'Маршруттарды көрүү', 'Борбордук Азия · Кыргызстан', 'Эсте кала турган көз ирмемдер', 'Улантуу үчүн ылдый жылдырыңыз ↓'],
    strip: ['Тоолор жана жай жолдор', 'Маданият менен таанышуу', 'Өз ыргагыңыздагы маршруттар', 'Көлдөрдөн ашууларга чейин'],
    toursIntro: ['Өзүңүзгө ылайык саякатты тандаңыз', 'Ар бир жолдун<br>өз баяны бар', 'Тоодогу алгачкы сейилден тартып, бир жумалык сапарга чейин — өзүңүзгө жакынынан баштаңыз.'],
    filters: ['Бардык маршруттар', 'Көлдөр жана эс алуу', 'Тоого жөө жүрүштөр', 'Көчмөндөр маданияты'],
    routes: {
      lake: { badge: 'Суу, тоолор жана бейпилдик', duration: '◷ 5 күн', pace: '○ Жай темп', title: 'Ысык-Көл айланасы', description: 'Көл жээги, капчыгайлар жана Караколдун айланасындагы сейилдер.', season: 'Июнь — сентябрь', aria: 'Ысык-Көл маршруту тууралуу кененирээк', detail: 'Көл жана анын айланасындагы жаратылыш менен таанышуу сапары.', days: ['Бишкектен көлгө жол тартуу.', 'Түндүк жээкти кыдыруу.', 'Караколго барып, шаар менен таанышуу.', 'Түштүк жээктеги кооз жерлерге токтоо.', 'Бишкекке кайтуу.'] },
      mountain: { badge: 'Чокуларга умтулгандар үчүн', duration: '◷ 3 күн', pace: '△ Активдүү маршрут', title: 'Ала-Арча жолдору', description: 'Ийне жалбырактуу токойдун абасы, тоо суулары жана чокулар арасындагы жөө жолдор.', season: 'Июнь — сентябрь', aria: 'Ала-Арча маршруту тууралуу кененирээк', detail: 'Бишкекте жайгашып, тоого бир нече жолу чыгуу. Жолдор топтун даярдыгына жараша тандалат.', days: ['Келүү, даярдык жана маршрут менен таанышуу.', 'Ала-Арчага барып, өрөөндө сейилдөө.', 'Топтун мүмкүнчүлүгүнө жараша жөө жүрүш жана кайтуу.'] },
      culture: { badge: 'Башка ыргакты сезиңиз', duration: '◷ 4 күн', pace: '○ Шаардан алыс', title: 'Соң-Көл асманында', description: 'Бийик тоолуу көл, боз үйдөгү түнөк жана жайлоодогу жашоо менен таанышуу.', season: 'Июль — август', aria: 'Соң-Көл маршруту тууралуу кененирээк', detail: 'Бийик тоолуу көлгө шашпай саякат жана боз үй лагеринде түнөө.', days: ['Бишкектен Кочкорго жол тартуу.', 'Жол шарттары ылайыктуу болсо, Соң-Көлгө чыгуу.', 'Көл жээгинде эс алып, жайлоо турмушу менен таанышуу.', 'Бишкекке кайтуу.'] },
      jyrgalan: { badge: 'Жыргалан өрөөнүндө жөө жүрүш', duration: '◷ 5 күн', pace: '△ Жөө жүрүштөр', title: 'Жыргаланга жөө барып', description: 'Жыргалан өрөөнүндө жөө сейилдөө менен беш күндүк маршрут.', season: 'Июнь — октябрь', aria: 'Жыргаланга жөө бара турган маршрут тууралуу', detail: 'Жыргалан өрөөнүндө жөө сейилдөө менен беш күндүк маршрут.', start: 'Жыргалан', price: 'Баасы суроо-талап боюнча', days: [] },
    },
    routeNote: 'Жекече жана чакан топтук сапарларды уюштурабыз. Маршрут, темп жана кызматтар мезгилге жана топтун даярдыгына жараша түзүлөт.',
    story: ['Тоолуу көрүнүш', 'Көбүрөөк жаратылыш. Көбүрөөк чыныгы сезим.', 'Жүрөккө жакын өлкө', 'Бул жерде байлык —<br>кең мейкиндик', 'Боз үйдүн түндүгүнөн түшкөн жарыкка ойгонуу. Жолдон кийин ысык чай ичүү. Көл жээгинде дагы калгыңыз келген үчүн токтоо.', 'Кыргызстан шашпай эс алууга чакырат: тоо жолу менен басып, салттар менен таанышып, бир саякатка канча таасир батарына күбө болуңуз.', 'Көлдөр, капчыгайлар жана кең мейкиндик', 'Боз үйлөр, жергиликтүү тамак жана салттар', 'Жаңы нерселерди көрүүгө жана өзүңүзгө убакыт'],
    planning: {
      intro: ['Саякатка алгачкы кадам', 'Сиздин Кыргызстаныңыз<br>кандай болот?', 'Сапардын форматын жана күндөрүн айткыла. Маршрут, программа жана түнөө вариантын топко ылайыкташтырабыз.', 'Баасын эсептеп, программаны тактоо үчүн байланыш маалыматыңызды калтырыңыз. Бул өтүнүч брондоо ырастоосу эмес.'],
      name: 'Сизге кантип кайрылалы?', email: 'Email', contact: 'Email, Telegram же телефон', interest: 'Саякатты тандаңыз', travellers: 'Саякатчылардын саны', topic: 'Өтүнүч темасы', month: 'Качан барууну каалайсыз?', message: 'Комментарий (милдеттүү эмес)', consent: 'Өтүнүчүмө жооп берүү үчүн байланыш маалыматымды уюштуруучуга берүүгө макулмун.',
      namePlaceholder: 'Атыңыз', contactPlaceholder: '@username же телефон номери',
      interests: ['Ысык-Көл айланасы', 'Ала-Арча жолдору', 'Соң-Көл асманында', 'Жыргалан'],
      months: ['Азырынча тандай элекмин', 'Июнь', 'Июль', 'Август', 'Сентябрь'],
      submit: 'Өтүнүч жөнөтүү', sending: 'Өтүнүч жөнөтүлүүдө...', success: 'Өтүнүч уюштуруучуга жөнөтүлдү. Баасы жана маршрут боюнча сиз менен байланышабыз.', error: 'Өтүнүч жөнөтүлгөн жок. Интернет байланышын текшерип, кайра аракет кылыңыз.', download: 'Программаны жүктөө ↓', memoNote: 'Акыркы программа сапардын күндөрүнө, аба ырайына, топтун даярдыгына жана маршруттун жеткиликтүүлүгүнө жараша түзүлөт. Брондоо өзүнчө ырасталат.',
    },
    faq: ['Жолго чыгарда', 'Алдын ала билип алыңыз', ['Өзүмө ылайыктуу маршрутту кантип тандайм?', 'Даярдыгыңызды жана өзүңүзгө ыңгайлуу темпти эске алыңыз. Алгачкы сапар үчүн Ысык-Көлдү кыска сейилдер менен айланып чыгуу ылайыктуу. Тоого жөө жүрүүдөн мурда жүктөмдү, бийиктикти жана жабдууларды гид менен тактаңыз.'], ['Тоого эмне ала баруу керек?', 'Тайгаланбаган бут кийим, жылуу кийим, жамгырдан коргонуу, баш кийим, күндөн коргоочу көз айнек жана керектүү жеке буюмдарды алыңыз. Акыркы тизмени уюштуруучу менен тактаңыз: ал мезгилге, бийиктикке жана түнөөгө жараша болот.'], ['Программаны өзгөртүүгө болобу?', 'Бул маршруттар пландоого баштапкы үлгү болот. Брондоодон мурда темпти, транспортту, түнөөнү, тамакты жана аба ырайы начарлаганда эмне кылууну уюштуруучу менен макулдашыңыз.']],
    footer: ['Кыргызстан боюнча жекече жана чакан топтук сапарлар.<br>Маршруттар, гиддер, транспорт жана түнөө.', 'Жогору ↑'],
    dialog: ['Жабуу', 'Акыркы программа сапардын күндөрүнө, аба ырайына, топтун даярдыгына жана маршруттун жеткиликтүүлүгүнө жараша түзүлөт.', 'Баасын тактоо'],
  },
};

const routeDetails = {
  ru: {
    labels: { stops: 'Остановки и путь', activity: 'Активность', lodging: 'Ночёвки' },
    price: { title: 'Стоимость и состав', value: 'Индивидуальный расчёт', note: 'Стоимость рассчитывается по датам, размеру группы и выбранным услугам: транспорт, проживание, питание, гид и билеты согласовываются до бронирования.' },
    routes: {
      lake: { stops: 'Бишкек → северный берег → Каракол → южный берег → Бишкек', activity: 'Спокойные прогулки и переезды с остановками.', lodging: 'Размещение подбирается по программе и бюджету поездки.' },
      mountain: { stops: 'Бишкек → ущелье Ала-Арча → Бишкек', activity: 'Пешие прогулки; сложность троп подбирается по подготовке группы.', lodging: 'Базирование в Бишкеке; размещение необходимо согласовать.' },
      culture: { stops: 'Бишкек → Кочкор → Сон-Куль → Бишкек', activity: 'Переезды по горным дорогам и прогулки у озера; маршрут зависит от условий.', lodging: 'Ночёвка в юрточном лагере.' },
      jyrgalan: { stops: 'Джыргалан', activity: 'Пешие походы по долине Джыргалан.', lodging: 'Уточняется' },
    },
  },
  en: {
    labels: { stops: 'Route & stops', activity: 'Activity', lodging: 'Overnight stay' },
    price: { title: 'Price & included services', value: 'Price on request', note: 'The quote is based on dates, group size and selected services. Transport, accommodation, meals, guiding and entrance fees are confirmed before booking.' },
    routes: {
      lake: { stops: 'Bishkek → north shore → Karakol → south shore → Bishkek', activity: 'Easy walks and scenic drives with stops.', lodging: 'Accommodation is selected based on the itinerary and budget.' },
      mountain: { stops: 'Bishkek → Ala-Archa gorge → Bishkek', activity: 'Hiking; trail difficulty is chosen to match the group.', lodging: 'Based in Bishkek; accommodation needs to be confirmed.' },
      culture: { stops: 'Bishkek → Kochkor → Song-Kul → Bishkek', activity: 'Mountain-road transfers and walks by the lake; route depends on conditions.', lodging: 'Overnight at a yurt camp.' },
      jyrgalan: { stops: 'Jyrgalan', activity: 'Hiking through the Jyrgalan valley.', lodging: 'To be confirmed' },
    },
  },
  ky: {
    labels: { stops: 'Жол жана аялдамалар', activity: 'Иш-аракеттер', lodging: 'Түнөө' },
    price: { title: 'Баасы жана кызматтардын курамы', value: 'Баасы суроо-талап боюнча', note: 'Баа күндөргө, топтун көлөмүнө жана тандалган кызматтарга жараша эсептелет. Транспорт, түнөө, тамак-аш, гид жана кирүү акылары брондоодон мурда такталат.' },
    routes: {
      lake: { stops: 'Бишкек → түндүк жээк → Каракол → түштүк жээк → Бишкек', activity: 'Жай сейилдөө жана кооз жерлерге токтоп жол жүрүү.', lodging: 'Проживание түрү программага жана бюджетке жараша тандалат.' },
      mountain: { stops: 'Бишкек → Ала-Арча капчыгайы → Бишкек', activity: 'Жөө жүрүштөр; жолдордун татаалдыгы топтун даярдыгына жараша тандалат.', lodging: 'Бишкекте жайгашуу; түнөө шарттарын тактоо керек.' },
      culture: { stops: 'Бишкек → Кочкор → Соң-Көл → Бишкек', activity: 'Тоолуу жолдордо жүрүү жана көл жээгинде сейилдөө; маршрут шартка жараша өзгөрөт.', lodging: 'Боз үй лагеринде түнөө.' },
      jyrgalan: { stops: 'Жыргалан', activity: 'Жыргалан өрөөнүндө жөө жүрүштөр.', lodging: 'Тактоого муктаж' },
    },
  },
};

const routePrices = {
  lake: 25000,
  mountain: 18000,
  culture: 22000,
  jyrgalan: null,
};
let estimateUsdRate = null;

const languageSelect = document.getElementById('language');
const languageStyle = document.createElement('style');
languageStyle.textContent = `.language{width:auto;border:1px solid #a6b1a8;border-radius:20px;background:transparent;color:var(--ink);padding:9px 10px;font-size:12px;font-weight:700;cursor:pointer}
#tourDialog .route-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 20px;margin:20px 0}
#tourDialog .route-facts>div{border-top:1px solid #e6e8df;padding:12px 0}
#tourDialog .route-facts dt{color:#697b72;font-size:10px;font-weight:700;text-transform:uppercase}
#tourDialog .route-facts dd{font-size:12px;line-height:1.6;margin:6px 0 0;overflow-wrap:anywhere}
#tourDialog .route-price{border-top:1px solid #e6e8df;border-bottom:1px solid #e6e8df;margin:16px 0;padding:16px 0}
#tourDialog .route-price h4{font-size:15px;margin:0 0 10px}
#tourDialog .route-price p{font-size:12px;line-height:1.6;margin:6px 0}
#tourDialog .route-price strong{color:var(--orange);font-size:15px}
header nav a,.hero-bottom a,footer .outline{transition:color .2s ease}
header nav a:hover,header nav a:focus-visible,.hero-bottom a:hover,.hero-bottom a:focus-visible,footer .outline:hover,footer .outline:focus-visible{color:var(--orange)}
.card h3{transform-origin:left center;transition:color .2s ease,transform .2s ease}
.card:hover h3,.card:focus-within h3{color:var(--orange);transform:translateX(4px)}
.faq summary{transition:color .2s ease}
.faq summary:hover,.faq summary:focus-visible{color:var(--orange)}
.hero h1 em{transition:color .2s ease}
.hero h1 em:hover{color:#fff}
@media(max-width:100rem){header .contact-bar{display:none}header .logo{margin-right:auto}header nav{display:none;position:absolute;top:100%;max-height:70vh;overflow-y:auto;left:0;right:0;padding:25px;background:var(--paper);z-index:5;flex-direction:column}header nav.open{display:flex}header>.outline{display:none}.menu{display:block!important;background:transparent;border:0;font-size:24px;color:var(--ink)}}
@media(max-width:600px){#tourDialog .route-facts{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){header nav a,.hero-bottom a,footer .outline,.card h3,.faq summary,.hero h1 em{transition:none}.card:hover h3,.card:focus-within h3{transform:none}}`;
document.head.append(languageStyle);

function setLeadingText(element, value) {
  const textNode = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE);
  if (textNode) textNode.nodeValue = `${value} `;
}

function setTrailingText(element, value) {
  const textNodes = [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE);
  if (textNodes.length) textNodes[textNodes.length - 1].nodeValue = ` ${value}`;
}

function mergeEnglishFallback(language) {
  if (language === 'en') return translations.en;
  const merge = (fallback, override) => {
    if (Array.isArray(fallback)) return Array.isArray(override) ? override.map((value, index) => value ?? fallback[index]) : fallback;
    if (fallback && typeof fallback === 'object') {
      const result = {};
      Object.keys(fallback).forEach(key => {
        result[key] = override && override[key] !== undefined
          ? merge(fallback[key], override[key])
          : fallback[key];
      });
      Object.keys(override || {}).forEach(key => { if (result[key] === undefined) result[key] = override[key]; });
      return result;
    }
    return override ?? fallback;
  };
  return merge(translations.en, translations[language] || {});
}

function applyLanguage(language) {
  const copy = mergeEnglishFallback(language);
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelector('.logo').setAttribute('aria-label', copy.home);
  document.querySelector('.menu').setAttribute('aria-label', copy.menu);
  languageSelect.setAttribute('aria-label', copy.languageLabel);
  const navLinks = ['/', '/tours', '/about', '/partners', '/experiences', '/contacts'];
  document.querySelector('.account-link').textContent = language === 'en' ? 'Client account' : language === 'ky' ? 'Жеке кабинет' : 'Личный кабинет';
  document.querySelectorAll('nav a:not(.account-link)').forEach((el, index) => {
    el.textContent = copy.nav[index];
    el.setAttribute('href', navLinks[index]);
  });
  setLeadingText(document.querySelector('header>.outline'), copy.nav[6]);

  const hero = copy.hero;
  document.querySelector('.hero .eyebrow').textContent = hero[0];
  document.querySelector('.hero h1').innerHTML = hero[1];
  document.querySelector('.hero p').textContent = hero[2];
  setLeadingText(document.querySelector('.hero .btn'), hero[3]);
  document.querySelectorAll('.hero-bottom span').forEach((el, index) => setTrailingText(el, hero[4 + index]));
  document.querySelector('.hero-bottom a').textContent = hero[6];
  document.querySelectorAll('.strip span').forEach((el, index) => setTrailingText(el, copy.strip[index]));

  document.querySelector('#tours .section-head .eyebrow').textContent = copy.toursIntro[0];
  document.querySelector('#tours h2').innerHTML = copy.toursIntro[1];
  document.querySelector('#tours .sub').textContent = copy.toursIntro[2];
  document.querySelectorAll('.filter').forEach((el, index) => { el.textContent = copy.filters[index]; });
  document.querySelectorAll('.filter').forEach((el, index) => { el.textContent = copy.filters[index]; });
    document.querySelector('.filters').setAttribute('aria-label', copy.filters[0]);
  document.querySelectorAll('.card').forEach((card, index) => {
    const id = card.querySelector('[data-tour]').dataset.tour;
    const route = copy.routes[id];
    card.querySelector('.tour-pricing strong').textContent = priceLabel(id, language);
    card.querySelector('.badge').textContent = route.badge || '';
    card.querySelector('.meta').children[0].textContent = route.duration;
    card.querySelector('.meta').children[1].textContent = route.pace || '';
    card.querySelector('h3').textContent = route.title;
    card.querySelector('.card-body>p').textContent = route.description;
    card.querySelector('.card-foot>span').textContent = route.season || '';
    card.querySelector('[data-tour]').setAttribute('aria-label', route.aria);
    const startPlace = route.start || 'Бишкек';
    const startLabel = language === 'en' ? 'Starts in' : language === 'ky' ? 'Баштапкы пункт' : 'Старт';
    card.querySelector('.tour-start').textContent = `${startLabel}: ${startPlace === 'Бишкек' && language === 'en' ? 'Bishkek' : startPlace === 'Бишкек' && language === 'ky' ? 'Бишкек' : startPlace}`;
  });
  document.querySelector('.note').textContent = copy.routeNote;

  const story = copy.story;
  document.querySelector('.story-image').setAttribute('aria-label', story[0]);
  document.querySelector('.story-image span').textContent = story[1];
  document.querySelector('.story-copy .eyebrow').textContent = story[2];
  document.querySelector('.story-copy h2').innerHTML = story[3];
  document.querySelectorAll('.story-copy>p').forEach((el, index) => { el.textContent = story[4 + index]; });
  document.querySelectorAll('.fact').forEach((el, index) => setTrailingText(el, story[6 + index]));

  const planning = copy.planning;
  document.querySelector('.planning .eyebrow').textContent = planning.intro[0];
  document.querySelector('.planning h2').innerHTML = planning.intro[1];
  document.querySelector('.planning>div>p').textContent = planning.intro[2];
  document.querySelector('.planning>div>p+ p').textContent = planning.intro[3];
  document.querySelector('label[for="name"]').textContent = planning.name;
  document.querySelector('label[for="contact"]').textContent = planning.contact;
  document.querySelector('label[for="interest"]').textContent = planning.interest;
  document.querySelector('label[for="travellers"]').textContent = planning.travellers;
  document.querySelector('label[for="topic"]').textContent = planning.topic;
  document.querySelector('label[for="month"]').textContent = planning.month;
  document.querySelector('label[for="message"]').textContent = planning.message;
  document.querySelector('#name').placeholder = planning.namePlaceholder;
  document.querySelector('#contact').placeholder = 'name@example.com, @username, +996…';
  document.querySelector('#message').placeholder = language === 'en'
    ? 'Tell us your preferences'
    : language === 'ky'
      ? 'Сиздин каалоолоруңузду айтып бериңиз'
      : 'Расскажите о пожеланиях';
  const noTourText = language === 'en' ? 'No tour selected' : language === 'ky' ? 'Саякат тандалган жок' : 'Тур не выбран';
  const topicTexts = language === 'en'
    ? ['Tour', 'Partnership', 'Experience', 'Other question']
    : language === 'ky'
      ? ['Саякат', 'Өнөктөштүк', 'Көз карандылык', 'Башка суроо']
      : ['Тур', 'Партнёрство', 'Впечатление', 'Другой вопрос'];
  document.querySelectorAll('#interest option').forEach((el, index) => { el.textContent = index === 0 ? noTourText : copy.routes[el.value].title; });
  document.querySelectorAll('#topic option').forEach((el, index) => { el.textContent = topicTexts[index]; });
  document.querySelectorAll('#month option').forEach((el, index) => { el.textContent = planning.months[index]; });
  setTrailingText(document.querySelector('label[for="consent"]'), planning.consent);
  setLeadingText(document.querySelector('#planner .btn'), planning.submit);
  document.querySelector('#download').textContent = planning.download;

  document.querySelector('.faq .eyebrow').textContent = copy.faq[0];
  document.querySelector('.faq h2').textContent = copy.faq[1];
  document.querySelectorAll('.faq details').forEach((el, index) => {
    el.querySelector('summary').textContent = copy.faq[index + 2][0];
    el.querySelector('p').textContent = copy.faq[index + 2][1];
  });
  document.querySelector('footer p').innerHTML = copy.footer[0];
  document.querySelector('footer .outline').textContent = copy.footer[1];
  const extraCopy = language === 'en'
    ? {
        departuresEyebrow: 'Small group departures', departuresTitle: 'Upcoming groups', departuresButton: 'Request dates ↗',
        availability: 'Availability to confirm', companyEyebrow: 'About us', companyTitle: 'Travel with clear terms',
        companyLabels: ['Experience', 'Guides', 'Documents', 'Insurance & guarantees'],
        companyText: ['Routes are planned around seasonal conditions and the pace of your group.', 'Local guides and coordinators know the roads and route-specific conditions.', 'Licenses and registration documents are available on request before a contract is signed.', 'Insurance is arranged separately. Services, payment and cancellation terms are set out in the contract.'],
        contact: 'Contact', phone: 'Phone: +996 502 707 232', whatsapp: 'WhatsApp: message us', telegram: 'Telegram: @AlaTooTourBot',
        hoursTitle: 'Office hours', hours: 'Mon–Fri: 09:00–18:00<br>Sat: 10:00–14:00<br>Sun: closed',
        places: 'Availability by request', dates: 'Availability to confirm', requestPrice: 'Price on request', noTour: 'No tour selected', topics: ['Tour', 'Partnership', 'Experience', 'Other question'], perLabel: 'Starting price per person', totalLabel: 'Estimated total in USD', noTourEstimate: '—', start: 'Starts in', resultCount: 'Showing {visible} of {total} tours', noResults: 'No tours match this filter.', partnerTitle: 'Build a route together', experienceTitle: 'What stays with you', partnerEyebrow: 'For partners', partnerCards: [['Guest houses','Accommodation and joint programs for traveler groups.'],['Yurt camps','Seasonal stays, hospitality programs and local activities.'],['Guides and drivers','Safe routes and tailored programs for individual guests.'],['Become a partner','Tell us about your service and partnership options.']], partnerButton: 'Propose partnership', experienceEyebrow: 'Experiences', experienceCards: [['Horse riding','Quiet valley rides and a first look at riding traditions.'],['Yurt stay','An overnight on the jailoo with a warm welcome and starry sky.'],['Local cuisine','Beshbarmak, tea and seasonal products around a shared table.'],['Trekking','Routes of different difficulty to lakes, passes and mountain valleys.']], experienceButton: 'Ask about this experience'
      }
    : language === 'ky'
    ? {
        departuresEyebrow: 'Топтук сапарлар', departuresTitle: 'Жакынкы топтор', departuresButton: 'Күндөрдү сурашуу ↗',
        availability: 'Орундарды тактоо керек', companyEyebrow: 'Биз жөнүндө', companyTitle: 'Түшүнүктүү шарттар менен саякат',
        companyLabels: ['Тажрыйба', 'Гиддер', 'Документтер', 'Страхование жана кепилдиктер'],
        companyText: ['Маршруттар мезгилге, топтун даярдыгына жана кызыкчылыгына жараша пландаштырылат.', 'Жергиликтүү гиддер жана уюштуруучулар жолдорду жана маршрут шарттарын жакшы билет.', 'Лицензия жана каттоо документтери келишимге чейин суроо боюнча берилет.', 'Медициналык страховка өзүнчө талкууланат. Кызматтар, төлөм жана жокко чыгаруу договордо көрсөтүлөт.'],
        contact: 'Байланыш', phone: 'Телефон: +996 502 707 232', whatsapp: 'WhatsApp: жазуу', telegram: 'Telegram: @AlaTooTourBot',
        hoursTitle: 'Иштөө убактысы', hours: 'Дш–Жм: 09:00–18:00<br>Ишемби: 10:00–14:00<br>Жекшемби: дем алыш',
        places: 'Орундарды сурашат', dates: 'Орундарды тактоо керек', requestPrice: 'Баасы суроо-талап боюнча', noTour: 'Саякат тандалган жок', topics: ['Саякат', 'Өнөктөштүк', 'Көз карандылык', 'Башка суроо'], perLabel: 'Бир адам үчүн баштапкы баа', totalLabel: 'USD менен болжолдуу сумма', noTourEstimate: '—', start: 'Баштапкы пункт', resultCount: '{visible} / {total} сапар көрсөтүлдү', noResults: 'Бул фильтрге дал келген маршрут табылган жок.', partnerTitle: 'Маршрутту чогуу түзөлү', experienceTitle: 'Сиз менен кала турган таасирлер', partnerEyebrow: 'Өнөктөштөргө', partnerCards: [['Конокуйлар','Жолдоочулар үчүн жайгашуу жана жалпы программалар.'],['Боз үй лагерьлери','Мезгилдик жөөкөрүү жана жергиликтүү иш-чаралар.'],['Гиддер жана айдоочулар','Коопсуз маршруттар жана жекече коноктор үчүн программалар.'],['Өнөктөш болуу','Кызматыңызды жана кызматташуу мүмкүнчүлүктөрүн айтып бериңиз.']], partnerButton: 'Кызматташуу сунуштоо', experienceEyebrow: 'Көз карандылыктар', experienceCards: [['Ат менен сейилдөө','Өрөөндөрдө атка ынгайлуу жол жана атчылык салттары.'],['Боз үйдө түнөө','Жайлоо аялдамасы, жылы каршылык жана жылдыздуу асман.'],['Жергиликтүү тамак','Бешбармак, чай жана жалпы столдогу мезгил тамактары.'],['Треккинг','Көлгө, ашууга жана тоо өрөөндөрүнө ар түрдүү кыйынчылыктагы маршруттар.']], experienceButton: 'Көз карандылыкты тактоо'
      }
    : {
        departuresEyebrow: 'Групповые выезды', departuresTitle: 'Ближайшие наборы', departuresButton: 'Запросить дату ↗',
        availability: 'места уточняются', companyEyebrow: 'О нас', companyTitle: 'Путешествие с понятными правилами',
        companyLabels: ['Опыт', 'Гиды', 'Документы', 'Страхование и гарантии'],
        companyText: ['Маршруты создаются по сезонным условиям с учётом подготовки, времени и интересов группы.', 'Локальные гиды и организаторы знают дороги и природные особенности маршрута.', 'Лицензии и регистрационные документы предоставляем по запросу до заключения договора.', 'Расходы на медстраховку обсуждаются отдельно. Условия услуги, оплата и отмена фиксируются договором.'],
        contact: 'Связаться', phone: 'Телефон: +996 502 707 232', whatsapp: 'WhatsApp: написать', telegram: 'Telegram: @AlaTooTourBot',
        hoursTitle: 'Рабочие часы', hours: 'Пн–Пт: 09:00–18:00<br>Сб: 10:00–14:00<br>Вс: выходной',
        places: 'места по запросу', dates: 'места уточняются', requestPrice: 'Цена по запросу', noTour: 'Тур не выбран', topics: ['Тур', 'Партнёрство', 'Впечатление', 'Другой вопрос'], perLabel: 'Цена от за человека', totalLabel: 'Ориентировочная сумма в USD', noTourEstimate: '—', start: 'Старт', resultCount: 'Показано {visible} из {total} маршрутов', noResults: 'Маршруты по этому фильтру не найдены.', partnerTitle: 'Создадим маршрут вместе', experienceTitle: 'То, что останется с вами', partnerEyebrow: 'Для партнёров', partnerCards: [['Гостевые дома','Размещение и совместные программы для групп путешественников.'],['Юрточные лагеря','Сезонные заезды, программы гостеприимства и локальные активности.'],['Гиды и водители','Безопасные маршруты и программы для индивидуальных гостей.'],['Стать партнёром','Расскажите о своём сервисе и возможностях сотрудничества.']], partnerButton: 'Предложить сотрудничество', experienceEyebrow: 'Впечатления', experienceCards: [['Конные прогулки','Спокойные выезды по долинам и знакомство с традициями верховой езды.'],['Проживание в юрте','Ночь на жайлоо с теплою встречей и видом на звёздное небо.'],['Местная кухня','Бешбармак, чай и сезонные продукты за общим столом.'],['Трекинг','Маршруты разной сложности к озёрам, перевалам и горным долинам.']], experienceButton: 'Уточнить впечатление'
      };
  document.querySelector('.departures .eyebrow').textContent = extraCopy.departuresEyebrow;
  document.querySelector('.departures h2').textContent = extraCopy.departuresTitle;
  document.querySelector('.departures .outline').textContent = extraCopy.departuresButton;
  document.querySelectorAll('.availability').forEach(el => el.textContent = extraCopy.availability);
  document.querySelectorAll('.tour-pricing span:last-child strong').forEach(el => el.textContent = extraCopy.places);
  document.querySelector('.company .eyebrow').textContent = extraCopy.companyEyebrow;
  document.querySelector('.company h2').textContent = extraCopy.companyTitle;
  document.querySelectorAll('.company-card').forEach((el, index) => { el.querySelector('b').textContent = extraCopy.companyLabels[index]; el.querySelector('p').textContent = extraCopy.companyText[index]; });
  document.querySelector('.footer-contact strong').textContent = extraCopy.contact;
  document.querySelectorAll('.footer-contact a').forEach((el, index) => { el.textContent = [extraCopy.phone, extraCopy.whatsapp, extraCopy.telegram][index]; });
  document.querySelector('.footer-hours').innerHTML = `<strong style="font-size:11px;text-transform:uppercase;letter-spacing:1.2px">${extraCopy.hoursTitle}</strong><br>${extraCopy.hours}`;
  document.querySelector('.partners h2').textContent = translations[language].partnerTitle || extraCopy.partnerTitle;
  document.querySelector('.experiences h2').textContent = translations[language].experienceTitle || extraCopy.experienceTitle;
  document.querySelector('.partners>.eyebrow').textContent = extraCopy.partnerEyebrow;
  document.querySelector('.experiences>.eyebrow').textContent = extraCopy.experienceEyebrow;
  document.querySelectorAll('.partner-card').forEach((card,index)=>{const [title,text]=extraCopy.partnerCards[index];card.querySelector('b').textContent=title;card.querySelector('p').textContent=text});
  document.querySelectorAll('.experience-card').forEach((card,index)=>{const [title,text]=extraCopy.experienceCards[index];card.querySelector('b').textContent=title;card.querySelector('p').textContent=text});
  document.querySelector('.partnership-theme').textContent = `${extraCopy.partnerButton} ↗`;
  document.querySelector('.experience-theme').textContent = `${extraCopy.experienceButton} ↗`;
  document.querySelector('#estimatePerLabel').childNodes[0].nodeValue = `${extraCopy.perLabel} `;
  document.querySelector('#estimateTotalLabel').childNodes[0].nodeValue = `${extraCopy.totalLabel} `;
  document.querySelector('#noResults').textContent = extraCopy.noResults;
  document.querySelector('#resultsCount').textContent = extraCopy.resultCount.replace('{visible}', document.querySelectorAll('.card:not([hidden])').length).replace('{total}', document.querySelectorAll('.card').length);
  document.querySelector('.close').setAttribute('aria-label', copy.dialog[0]);
  document.querySelector('#tourDialog>p[style]').textContent = copy.dialog[1];
  setLeadingText(document.getElementById('chooseTour'), copy.dialog[2]);
  languageSelect.value = language;
  updateEstimate();
  try { localStorage.setItem('ala-too-language', language); } catch {}
}

function priceLabel(id, language) {
  const price = routePrices[id];
  if (price == null) return {ru:'Цена по запросу', en:'Price on request', ky:'Баасы суроо-талап боюнча'}[language];
  return price.toLocaleString(language) + ' KGS';
}

function updateEstimate() {
  const tour = document.getElementById('interest').value;
  const travellers = Number(document.getElementById('travellers').value);
  const perPerson = routePrices[tour];
  if (tour && perPerson == null) {
    const requestPrice = languageSelect.value === 'en' ? 'Price on request' : languageSelect.value === 'ky' ? 'Баасы суроо-талап боюнча' : 'Цена по запросу';
    document.getElementById('estimatePerPerson').textContent = requestPrice;
    document.getElementById('estimateTotal').textContent = '—';
    return;
  }
  if (!perPerson || !Number.isInteger(travellers) || travellers < 1 || travellers > 20) {
    document.getElementById('estimatePerPerson').textContent = '—';
    document.getElementById('estimateTotal').textContent = '—';
    return;
  }
  document.getElementById('estimatePerPerson').textContent = `${perPerson.toLocaleString('ru-RU')} сом`;
  if (!estimateUsdRate) {
    const unavailable = languageSelect.value === 'en'
      ? 'USD estimate unavailable'
      : languageSelect.value === 'ky'
        ? 'USD болжолдуу баасы жеткиликтүү эмес'
        : 'USD-оценка недоступна';
    document.getElementById('estimateTotal').textContent = unavailable;
    return;
  }
  const usdTotal = Math.round(perPerson * travellers / estimateUsdRate);
  document.getElementById('estimatePerPerson').textContent = `${perPerson.toLocaleString('ru-RU')} сом`;
  document.getElementById('estimateTotal').textContent = `≈ $${usdTotal.toLocaleString('en-US')} USD`;
}

document.getElementById('interest').addEventListener('change', updateEstimate);
document.getElementById('travellers').addEventListener('input', updateEstimate);
fetch('/api/site-config').then(response => response.ok ? response.json() : {}).then(config => {
  const rate = Number(config.usdRate);
  estimateUsdRate = Number.isFinite(rate) && rate > 0 ? rate : null;
  updateEstimate();
}).catch(() => updateEstimate());
updateEstimate();

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visible = 0;
    document.querySelectorAll('.card').forEach(card => {
      const show = filter === 'all' || card.dataset.type === filter;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const language = languageSelect.value;
    const countCopy = language === 'en'
      ? 'Showing {visible} of {total} tours'
      : language === 'ky'
        ? '{visible} / {total} сапар көрсөтүлдү'
        : 'Показано {visible} из {total} маршрутов';
    const total = document.querySelectorAll('.card').length;
    document.getElementById('resultsCount').textContent = countCopy.replace('{visible}', visible).replace('{total}', total);
    document.getElementById('noResults').style.display = visible === 0 ? 'block' : 'none';
  });
});

document.querySelectorAll('.partnership-theme').forEach(button => button.addEventListener('click', () => {
  document.getElementById('topic').value = 'partner';
  document.getElementById('plan').scrollIntoView({ behavior: 'smooth' });
}));
document.querySelectorAll('.experience-theme').forEach(button => button.addEventListener('click', () => {
  document.getElementById('topic').value = 'experience';
  document.getElementById('plan').scrollIntoView({ behavior: 'smooth' });
}));

function bindTour(button) {
  button.onclick = () => {
    selected = button.dataset.tour;
    const language = languageSelect.value;
    const route = translations[language].routes[button.dataset.tour];
    const details = routeDetails[language];
    const routeDetail = details.routes[button.dataset.tour];
    document.getElementById('dialogTitle').textContent = route.title;

    document.getElementById('dialogText').textContent = route.detail;
    document.getElementById('stopsLabel').textContent = details.labels.stops;
    document.querySelector('#tourDialog .route-facts').hidden = !routeDetail;
    document.querySelector('#tourDialog .route-facts').style.display = routeDetail ? '' : 'none';
    document.getElementById('routeStops').textContent = routeDetail?.stops || '';
    document.getElementById('activityLabel').textContent = details.labels.activity;
    document.getElementById('routeActivity').textContent = routeDetail?.activity || '';
    document.getElementById('lodgingLabel').textContent = details.labels.lodging;
    document.getElementById('routeLodging').textContent = routeDetail?.lodging || '';
    document.getElementById('priceTitle').textContent = details.price.title;
    document.getElementById('routePrice').textContent = priceLabel(selected, language);
    document.getElementById('priceNote').textContent = details.price.note;
    document.getElementById('dialogDays').replaceChildren(...route.days.map(day => {
      const item = document.createElement('li');
      item.textContent = day;
      return item;
    }));
    document.getElementById('tourDialog').showModal();
  };
}
document.querySelectorAll('[data-tour]').forEach(bindTour);

document.getElementById('chooseTour').onclick = () => {
  document.getElementById('interest').value = selected;
  document.getElementById('topic').value = 'tour';
  clientRequestId = '';
  updateEstimate();
  dialog.close();
  document.getElementById('plan').scrollIntoView({behavior: 'smooth'});
};
document.getElementById('contact').addEventListener('input', event => event.target.setCustomValidity(''));
let clientRequestId = '';
document.getElementById('planner').addEventListener('input', () => { clientRequestId = ''; });
document.getElementById('planner').onsubmit = async event => {
  event.preventDefault();
  const language = languageSelect.value;
  const copy = translations[language];
  const planning = copy.planning;
  const name = document.getElementById('name').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const isEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact);
  const isTelegram = /^@[A-Za-z0-9_]{1,32}$/.test(contact);
  const phoneDigits = contact.replace(/[^0-9]/g, '');
  if (!isEmail && !isTelegram && !(/^\+?[0-9 ()-]+$/.test(contact) && phoneDigits.length >= 7 && phoneDigits.length <= 15)) {
    const field = document.getElementById('contact');
    field.setCustomValidity({ru:'Введите email, @имя в Telegram или номер телефона.', en:'Enter an email, Telegram @username or phone number.', ky:'Email, Telegram @аты же телефон номерин киргизиңиз.'}[language]);
    field.reportValidity();
    return;
  }
  const travellers = Number(document.getElementById('travellers').value);
  const topic = document.getElementById('topic').value;
  const message = document.getElementById('message').value.trim();
  if (!name || !contact || !Number.isInteger(travellers) || travellers < 1 || travellers > 20) return;

  const planner = document.getElementById('planner');
  const submit = planner.querySelector('[type="submit"]');
  const result = document.getElementById('result');
  const download = document.getElementById('download');
  const interest = document.getElementById('interest').value;
  const monthIndex = document.getElementById('month').selectedIndex;
  const apiMonth = translations.ru.planning.months[monthIndex];
  const route = copy.routes[interest];
  submit.disabled = true;
  download.classList.add('hidden');
  result.textContent = planning.sending;

  try {
    const response = await fetch('/api/telegram-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        contact: isEmail ? undefined : contact,
        email: isEmail ? contact : undefined,
        interest,
        travellers,
        topic,
        message,
        month: apiMonth,
        consent: document.getElementById('consent').checked,
        website: document.getElementById('website').value,
        idempotencyKey: clientRequestId || (clientRequestId = crypto.randomUUID()),
      }),
    });
    if (!response.ok) throw new Error(planning.error);
    clientRequestId = '';

    const tourName = route?.title || {ru:'Тур пока не выбран',en:'Tour not selected yet',ky:'Саякат азырынча тандала элек'}[language];
    const reply = {ru:'Свяжемся с вами',en:'We will contact you',ky:'Сиз менен байланышабыз'}[language];
    const channel = isEmail ? 'Email' : isTelegram ? 'Telegram' : {ru:'Телефон',en:'Phone',ky:'Телефон'}[language];
    const receipt = {ru:'Заявка принята',en:'Request received',ky:'Өтүнүч кабыл алынды'}[language];
    const routeMemo = route ? `${route.title}\n` : '';
    const memo = `${name}, ${tourName}\n${channel}: ${contact}\n${planning.travellers}: ${travellers}\n${planning.topic}: ${topic}\n${planning.month}: ${planning.months[monthIndex]}\n\n${message}\n\n${routeMemo}${planning.memoNote}`;
    result.textContent = `${receipt}. ${tourName}. ${reply} · ${channel}: ${contact}`;
    download.classList.remove('hidden');
    download.onclick = () => {
      const url = URL.createObjectURL(new Blob([memo], { type: 'text/plain;charset=utf-8' }));
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'ALA TOO — trip.txt';
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  } catch {
    result.textContent = planning.error;
  } finally {
    submit.disabled = false;
  }
};

languageSelect.addEventListener('change', () => applyLanguage(languageSelect.value));
let initialLanguage = 'ru';
try {
  const savedLanguage = localStorage.getItem('ala-too-language');
  if (savedLanguage && translations[savedLanguage]) initialLanguage = savedLanguage;
} catch {}
async function hydrateSavedContent() {
  try {
    const response = await fetch('/api/admin-content', { cache: 'no-store' });
    if (!response.ok) return;
    const saved = await response.json();
    Object.keys(translations).forEach(language => {
      const override = saved && saved[language];
      if (!override) return;
      if (override.title) translations[language].title = override.title;
      if (override.description) translations[language].description = override.description;
      if (override.partnerTitle) translations[language].partnerTitle = override.partnerTitle;
      if (override.experienceTitle) translations[language].experienceTitle = override.experienceTitle;
      if (override.planningTitle) translations[language].planning.intro[1] = override.planningTitle;
    });
  } catch {}
}

async function hydrateAccountProfile() {
  try {
    const response = await fetch('/api/account/me', { cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    if (data.account) {
      const name = document.getElementById('name');
      if (!name.value) name.value = data.account.name;
      const contact = document.getElementById('contact');
      if (!contact.value) contact.value = data.account.email;
    }
  } catch {}
}

async function loadCatalog() {
  const response = await fetch('/api/tours', {cache: 'no-store'});
  if (!response.ok) return;
  const { tours } = await response.json();
  const container = document.querySelector('.cards');
  const template = container.querySelector('.card');
  const ids = new Set(tours.map(tour => tour.id));
  for (const card of container.querySelectorAll('.card')) {
    const id = card.querySelector('[data-tour]').dataset.tour;
    if (ids.has(id)) continue;
    card.remove();
    document.querySelector('#interest option[value="' + id + '"]')?.remove();
    for (const heading of document.querySelectorAll('.departure h3')) {
      if (heading.textContent === translations.ru.routes[id]?.title) heading.closest('.departure').remove();
    }
  }
  document.getElementById('noResults').style.display = tours.length ? 'none' : 'block';
  for (const tour of tours) {
    const original = translations.ru.routes[tour.id];
    if (original) {
      for (const heading of document.querySelectorAll('.departure h3')) {
        if (heading.textContent === original.title) heading.textContent = tour.title;
      }
    }
    // Keep the existing translations for fields the editor hasn't changed.
    const originalDays = original?.days;
    const originalTitle = original?.title;
    const originalDescription = original?.description;
    for (const [language, copy] of Object.entries(translations)) {
      const route = copy.routes[tour.id] ||= {};
      if (originalTitle !== tour.title) route.title = route.aria = tour.title;
      if (originalDescription !== tour.description) route.detail = route.description = tour.description;
      if (JSON.stringify(originalDays) !== JSON.stringify(tour.days)) {
        route.days = tour.days;
        const unit = {ru:'Дней', en:'Days', ky:'Күн'}[language];
        route.duration = tour.days.length ? unit + ': ' + tour.days.length : '';
      }
    }
    routePrices[tour.id] = tour.price;
    let button = container.querySelector('[data-tour="' + tour.id + '"]');
    let card = button?.closest('.card');
    if (!card) {
      card = template.cloneNode(true);
      button = card.querySelector('[data-tour]');
      button.dataset.tour = tour.id;
      bindTour(button);
      for (const selector of ['.badge', '.tour-start', '.card-foot>span', '.meta span:nth-child(2)']) {
        card.querySelector(selector).hidden = true;
      }
      container.append(card);
      document.getElementById('interest').add(new Option(tour.title, tour.id));
    }
    card.dataset.type = tour.category;
    const filter = document.querySelector('.filter.active')?.dataset.filter || 'all';
    card.hidden = filter !== 'all' && filter !== tour.category;
    card.querySelector('.photo').style.backgroundImage = tour.photo ? 'url(' + JSON.stringify(tour.photo) + ')' : 'none';
  }
}

Promise.allSettled([hydrateSavedContent(), loadCatalog()]).finally(() => { applyLanguage(initialLanguage); hydrateAccountProfile(); });

const routeFromPath = {
  '/tours': 'tours',
  '/about': 'about',
  '/partners': 'partners',
  '/experiences': 'experiences',
  '/contacts': 'contacts',
};
const routePage = routeFromPath[window.location.pathname] || '';
if (routePage) {
  document.body.dataset.page = routePage;
  if (routePage === 'contacts') {
    document.getElementById('plan').scrollIntoView({ behavior: 'auto' });
  } else {
    window.setTimeout(() => {
      const selector = routePage === 'tours' ? '#tours' : routePage === 'about' ? '#about' : `#${routePage}`;
      document.querySelector(selector)?.scrollIntoView({ behavior: 'auto' });
    }, 0);
  }
}