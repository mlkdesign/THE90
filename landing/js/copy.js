/* Current landing copy. Brand and store names stay unchanged in every locale. */
(function () {
  'use strict';
  var keys = ['hero.t1','hero.sub','how.title','how.sub','feat.f2t','feat.f2d','global.title','global.sub','private.title','private.sub','private.creator','private.description','live.title'];
  var copy = {
    en: ['IF YOU LOVE FOOTBALL','you belong here','PLAY FOR PRIDE','Five new cards land in Daily Challenge every day. Pick the match result and exact score on all five cards. Every pick brings you closer to the top.','How Points Work','The right result earns 10 points. An exact score earns 30. The same points for everyone.','Climb the Global leaderboard','Fight for the title of THE90 Global Champion.','Private leagues','Create your league. Invite your people. Play for pride.','Be the creator','Set up your league and bring your group together on your own leaderboard.','Play for pride. Earn your place in the Hall of Fame.'],
    es: ['SI AMAS EL FÚTBOL','este es tu lugar','JUEGA POR EL ORGULLO','Cada día llegan cinco tarjetas nuevas al desafío diario. Pronostica el resultado y el marcador exacto en las cinco. Cada pronóstico te acerca a la cima.','Cómo funcionan los puntos','Acertar el resultado da 10 puntos. El marcador exacto da 30. Los mismos puntos para todos.','Sube en la clasificación mundial','Lucha por el título de campeón mundial de THE90.','Ligas privadas','Crea tu liga. Invita a los tuyos. Juega por el orgullo.','Sé el creador','Crea tu liga y reúne a tu grupo en vuestra propia clasificación.','Juega por el orgullo. Gánate un lugar en el Salón de la Fama.'],
    pt: ['SE ADORAS FUTEBOL','o teu lugar é aqui','JOGA PELO ORGULHO','Todos os dias chegam cinco novos cartões ao Desafio Diário. Prevê o resultado e o marcador exato nos cinco cartões. Cada palpite aproxima-te do topo.','Como funcionam os pontos','O resultado certo vale 10 pontos. O marcador exato vale 30. Os mesmos pontos para todos.','Sobe na classificação mundial','Luta pelo título de Campeão Mundial do THE90.','Ligas privadas','Cria a tua liga. Convida os teus amigos. Joga pelo orgulho.','Sê o criador','Cria a tua liga e reúne o teu grupo numa classificação só vossa.','Joga pelo orgulho. Conquista o teu lugar no Salão da Fama.'],
    fr: ['SI TU AIMES LE FOOTBALL','tu es à ta place ici','JOUE POUR LA FIERTÉ','Chaque jour, cinq nouvelles cartes arrivent dans le défi quotidien. Pronostique le résultat et le score exact sur les cinq cartes. Chaque pronostic te rapproche du sommet.','Comment fonctionnent les points','Le bon résultat rapporte 10 points. Le score exact en rapporte 30. Les mêmes points pour tous.','Grimpe au classement mondial','Bats-toi pour le titre de champion du monde THE90.','Ligues privées','Crée ta ligue. Invite tes amis. Joue pour la fierté.','Deviens le créateur','Crée ta ligue et réunis ton groupe autour de votre propre classement.','Joue pour la fierté. Gagne ta place au Panthéon.'],
    de: ['WENN DU FUSSBALL LIEBST','bist du hier richtig','SPIEL UM DIE EHRE','Jeden Tag gibt es fünf neue Karten in der Tages-Challenge. Tippe auf allen fünf Karten den Spielausgang und das genaue Ergebnis. Jeder Tipp bringt dich der Spitze näher.','So funktionieren die Punkte','Der richtige Spielausgang bringt 10 Punkte. Das genaue Ergebnis bringt 30. Für alle gelten die gleichen Punkte.','Erobere die globale Rangliste','Kämpfe um den Titel des THE90-Weltmeisters.','Private Ligen','Erstelle deine Liga. Lade deine Freunde ein. Spiel um die Ehre.','Werde zum Gründer','Gründe deine Liga und bring deine Gruppe in eurer eigenen Rangliste zusammen.','Spiel um die Ehre. Verdiene dir deinen Platz in der Ruhmeshalle.'],
    it: ['SE AMI IL CALCIO','questo è il tuo posto','GIOCA PER L’ORGOGLIO','Ogni giorno arrivano cinque nuove carte nella sfida quotidiana. Pronostica il risultato e il punteggio esatto su tutte e cinque. Ogni pronostico ti avvicina alla vetta.','Come funzionano i punti','Il risultato corretto vale 10 punti. Il punteggio esatto ne vale 30. Gli stessi punti per tutti.','Scala la classifica globale','Lotta per il titolo di Campione Globale THE90.','Leghe private','Crea la tua lega. Invita i tuoi amici. Gioca per l’orgoglio.','Diventa il creatore','Crea la tua lega e riunisci il tuo gruppo nella vostra classifica personale.','Gioca per l’orgoglio. Conquista il tuo posto nella Hall of Fame.'],
    nl: ['ALS JE VAN VOETBAL HOUDT','hoor je hier thuis','SPEEL VOOR DE EER','Elke dag verschijnen er vijf nieuwe kaarten in de dagelijkse uitdaging. Voorspel de uitslag en de exacte score op alle vijf kaarten. Elke voorspelling brengt je dichter bij de top.','Zo werken punten','De juiste uitslag levert 10 punten op. De exacte score levert 30 op. Voor iedereen dezelfde punten.','Klim op de wereldranglijst','Strijd om de titel van THE90-wereldkampioen.','Privécompetities','Maak je competitie. Nodig je vrienden uit. Speel voor de eer.','Word de oprichter','Maak je eigen competitie en breng je groep samen op jullie eigen ranglijst.','Speel voor de eer. Verdien je plek in de eregalerij.'],
    pl: ['JEŚLI KOCHASZ PIŁKĘ NOŻNĄ','tu jest twoje miejsce','GRAJ O DUMĘ','Każdego dnia w codziennym wyzwaniu pojawia się pięć nowych kart. Wytypuj wynik meczu i dokładny rezultat na wszystkich pięciu. Każdy typ przybliża cię do szczytu.','Jak działają punkty','Poprawny wynik daje 10 punktów. Dokładny rezultat daje 30. Tyle samo punktów dla każdego.','Wspinaj się w światowym rankingu','Walcz o tytuł Mistrza Świata THE90.','Prywatne ligi','Stwórz ligę. Zaproś znajomych. Graj o dumę.','Zostań twórcą','Załóż ligę i zbierz swoją grupę we własnym rankingu.','Graj o dumę. Zdobądź miejsce w Galerii Sław.'],
    tr: ['FUTBOLU SEVİYORSAN','senin yerin burası','GURUR İÇİN OYNA','Günlük Mücadeleye her gün beş yeni kart gelir. Beş kartın tamamında maç sonucunu ve kesin skoru tahmin et. Her tahmin seni zirveye yaklaştırır.','Puanlar nasıl işler?','Doğru sonuç 10 puan kazandırır. Kesin skor 30 puan kazandırır. Puanlar herkes için aynıdır.','Dünya sıralamasında yüksel','THE90 Dünya Şampiyonu unvanı için mücadele et.','Özel ligler','Ligini kur. Arkadaşlarını davet et. Gurur için oyna.','Kurucu sen ol','Ligini kur ve grubunu kendi sıralamanızda bir araya getir.','Gurur için oyna. Şöhretler Salonundaki yerini kazan.'],
    ru: ['ЕСЛИ ТЫ ЛЮБИШЬ ФУТБОЛ','твоё место здесь','ИГРАЙ ЗА ГОРДОСТЬ','Каждый день в ежедневном испытании появляются пять новых карточек. Выбери исход матча и точный счёт на всех пяти. Каждый прогноз приближает тебя к вершине.','Как начисляются очки','Верный исход приносит 10 очков. Точный счёт — 30. Одинаковые очки для всех.','Поднимайся в мировом рейтинге','Борись за титул чемпиона мира THE90.','Приватные лиги','Создай лигу. Пригласи друзей. Играй за гордость.','Стань создателем','Создай свою лигу и собери друзей в собственной таблице лидеров.','Играй за гордость. Заслужи место в Зале славы.'],
    uk: ['ЯКЩО ТИ ЛЮБИШ ФУТБОЛ','твоє місце тут','ГРАЙ ЗАРАДИ ГОРДОСТІ','Щодня в щоденному випробуванні з’являються п’ять нових карток. Обери результат матчу й точний рахунок на всіх п’яти. Кожен прогноз наближає тебе до вершини.','Як нараховуються бали','Правильний результат приносить 10 балів. Точний рахунок — 30. Однакові бали для всіх.','Піднімайся у світовому рейтингу','Борись за титул чемпіона світу THE90.','Приватні ліги','Створи лігу. Запроси друзів. Грай заради гордості.','Стань засновником','Створи свою лігу та збери друзів у власній таблиці лідерів.','Грай заради гордості. Заслужи місце в Залі слави.'],
    ar: ['إذا كنت تحب كرة القدم','فمكانك هنا','العب من أجل الفخر','تصل خمس بطاقات جديدة إلى التحدي اليومي كل يوم. توقّع نتيجة المباراة والنتيجة الدقيقة في البطاقات الخمس. كل توقّع يقرّبك من القمة.','كيف تعمل النقاط','النتيجة الصحيحة تمنحك 10 نقاط. والنتيجة الدقيقة تمنحك 30 نقطة. النقاط نفسها للجميع.','اصعد في الترتيب العالمي','نافس على لقب بطل THE90 العالمي.','دوريات خاصة','أنشئ دوريك. ادعُ أصدقاءك. العب من أجل الفخر.','كن المؤسس','أنشئ دوريك واجمع أصدقاءك في لوحة ترتيب خاصة بكم.','العب من أجل الفخر. استحق مكانك في قاعة المشاهير.'],
    cs: ['POKUD MILUJEŠ FOTBAL','tady jsi doma','HRAJ O ČEST','Každý den přibude do denní výzvy pět nových karet. Na všech pěti tipuj výsledek zápasu i přesné skóre. Každý tip tě přiblíží k vrcholu.','Jak fungují body','Správný výsledek přináší 10 bodů. Přesné skóre 30. Stejné body pro všechny.','Stoupej ve světovém žebříčku','Bojuj o titul světového šampiona THE90.','Soukromé ligy','Vytvoř ligu. Pozvi přátele. Hraj o čest.','Staň se zakladatelem','Založ vlastní ligu a spoj svou partu ve vlastním žebříčku.','Hraj o čest. Zasluž si místo v Síni slávy.'],
    zh: ['如果你热爱足球','这里就是你的主场','为荣誉而战','每日挑战每天推出五张新卡片。在全部五张卡片上预测赛果和准确比分。每一次预测都让你更接近榜首。','积分规则','猜中赛果得10分，猜中准确比分得30分。所有人采用相同的积分规则。','攀登全球排行榜','争夺THE90全球冠军头衔。','私人联赛','创建联赛，邀请好友，为荣誉而战。','成为创建者','创建自己的联赛，让好友齐聚专属排行榜。','为荣誉而战，赢得名人堂的一席之地。']
  };
  var czech = {
    'meta.title':'THE90 — Fotbalové tipování zdarma','meta.desc':'Tipuj výsledky skutečných zápasů a stoupej ve světovém žebříčku. Bez sázek a vkladů, jen fotbal a čest.',
    'skip':'Přejít na obsah','nav.scoring':'Bodování','nav.faq':'Časté otázky',
    'hero.chip':'Přesné skóre','dc.selected':'Vybrané tipy','dc.today':'Dnes','dc.mres':'Výsledek zápasu','dc.cres':'správný výsledek','dc.mscore':'Přesné skóre','dc.escore':'přesné skóre','dc.draw':'Remíza',
    'dc.win':'Možný zisk:','dc.accept':'Potvrdit tip','dc.needscore':'Vyber přesné skóre','dc.reward':'Dokonči všech 5 tipů a získej odměnu:','dc.close':'Zavřít','dc.done':'Všechny tipy potvrzeny','dc.rating':'Odměna do hodnocení:',
    'dc.prev':'Předchozí zápas','dc.next':'Další zápas','dc.slide':'Zápas {n} z {total}','dc.carousel':'Dnešní zápasy',
    'carousel.title':'Celá hra ve tvých rukou','carousel.show':'Zobrazit obrazovku',
    'carousel.s1t':'Zapoj se do hry','carousel.s1d':'Vytvoř si účet a připrav se na první tipy.',
    'carousel.s2t':'Jsi ve hře','carousel.s2d':'Registrace je hotová. Tvoje fotbalová cesta začíná tady.',
    'carousel.s3t':'Hraj po svém','carousel.s3d':'Sleduj profil, hodnocení a úspěchy na jednom místě.',
    'carousel.s4t':'Tipuj dnešní zápasy','carousel.s4d':'Vyber výsledky, potvrď tipy a sleduj dění.',
    'carousel.s5t':'Prozkoumej turnaje','carousel.s5d':'Prohlédni si nadcházející zápasy a každé kolo soutěže.',
    'carousel.s6t':'Stoupej v žebříčku','carousel.s6d':'Sleduj nejlepší hráče a zjisti, kam tě tipy posunou.',
    'carousel.s7t':'Hraj se svou partou','carousel.s7d':'Přidej se do ligy, soupeř s přáteli a sdílej vítězství.',
    'carousel.s8t':'Na každém detailu záleží','carousel.s8d':'Prozkoumej výsledky turnajů, tabulky a živý průběh.',
    'faq.q1':'Je to opravdu zdarma?','faq.a1':'Ano. THE90 je tipovací hra, ne sázková kancelář. Nic nevkládáš ani nevybíráš. Hraješ o body, hodnocení a první místo.',
    'faq.q2':'Musím tipovat přesné skóre?','faq.a2':'Ne. Přesné skóre je na každé kartě volitelné. Stačí vybrat vítěze. Pokud přidáš přesné skóre a trefíš ho, získáš více bodů.',
    'faq.q3':'Jak se počítají body?','faq.a3':'Body jsou pevné: 10 za správný výsledek a 30 za přesné skóre. Žádné kurzy ani násobiče. Každý tip má stejnou hodnotu pro všechny.',
    'faq.q4':'Co když jeden den vynechám?','faq.a4':'Nic se neděje. Kolo skončí s nulou bodů a o půlnoci se objeví pět nových karet. Přijdeš pouze o bonus za nepřerušenou sérii.',
    'faq.q5':'Mohu hrát s přáteli?','faq.a5':'Přesně o to jde. Založ soukromou ligu, pozvi přátele a nastav kola i pravidla. Vedle světového žebříčku získáte vlastní tabulku a chat.',
    'faq.q6':'Které soutěže jsou dostupné?','faq.a6':'Hlavní evropské ligy a poháry. Rozpis se aktualizuje každý den a každou sezónu přibývají další soutěže.',
    'cta.fine':'18+. Hraj o body, ne o peníze.','cta.title':'Stáhni si THE90 do telefonu','cta.sub':'Stažení i hraní zdarma. Denní tipy, živý žebříček a každá minuta zápasu v kapse na iOS a Androidu.',
    'dl.now':'Stáhnout nyní','dl.ios':'Dostupné pro iOS','dl.and':'Dostupné pro Android',
    'ftr.tagline':'Fotbalová tipovací hra pro ty, kdo o fotbale nikdy nepřestanou diskutovat.','ftr.c1':'PRODUKT','ftr.c3':'PRÁVNÍ INFORMACE','ftr.terms':'Obchodní podmínky','ftr.privacy':'Ochrana soukromí','ftr.play':'Zodpovědné hraní','ftr.rights':'© 2026 THE90. Všechna práva vyhrazena.'
  };
  Object.assign(window.THE90_I18N.DICT.cs, czech);
  var play = { en:'Play', es:'Jugar', pt:'Jogar', fr:'Jouer', de:'Spielen', it:'Gioca', nl:'Spelen', pl:'Graj', tr:'Oyna', ru:'Играть', uk:'Грати', ar:'العب', cs:'Hrát', zh:'开始游戏' };
  var downloadTitle = {
    en:'Get THE90\non your phone', es:'Descarga THE90\nen tu móvil', pt:'Instala o THE90\nno teu telemóvel',
    fr:'Télécharge THE90\nsur ton téléphone', de:'Hol dir THE90\nauf dein Smartphone', it:'Scarica THE90\nsul tuo telefono',
    nl:'Download THE90\nop je telefoon', pl:'Pobierz THE90\nna swój telefon', tr:'THE90’ı indir\ntelefonunda oyna',
    ru:'Скачай THE90\nна свой телефон', uk:'Завантаж THE90\nна свій телефон', ar:'حمّل THE90\nعلى هاتفك',
    cs:'Stáhni si THE90\ndo telefonu', zh:'下载THE90\n到你的手机'
  };
  var navigation = {
    en:['App','Hall of Fame'], es:['Aplicación','Salón de la Fama'], pt:['Aplicação','Salão da Fama'],
    fr:['Application','Panthéon'], de:['App','Ruhmeshalle'], it:['App','Hall of Fame'],
    nl:['App','Eregalerij'], pl:['Aplikacja','Galeria Sław'], tr:['Uygulama','Şöhretler Salonu'],
    ru:['Приложение','Зал славы'], uk:['Застосунок','Зала слави'], ar:['التطبيق','قاعة المشاهير'],
    cs:['Aplikace','Síň slávy'], zh:['应用','名人堂']
  };
  var contact = { en:'Contact', es:'Contacto', pt:'Contacto', fr:'Contact', de:'Kontakt', it:'Contatti', nl:'Contact', pl:'Kontakt', tr:'İletişim', ru:'Контакты', uk:'Контакти', ar:'اتصل بنا', cs:'Kontakt', zh:'联系我们' };
  var round = {
    en:['Make Every Pick Count','Make all five picks in your Daily Challenge. Every match is a chance to prove your football knowledge and finish the round.'],
    es:['Haz que cada pronóstico cuente','Completa los cinco pronósticos de tu desafío diario. Cada partido es una oportunidad para demostrar tus conocimientos de fútbol y terminar la ronda.'],
    pt:['Faz cada palpite contar','Completa os cinco palpites do Desafio Diário. Cada jogo é uma oportunidade de mostrar o que sabes de futebol e terminar a ronda.'],
    fr:['Chaque pronostic compte','Fais les cinq pronostics de ton défi quotidien. Chaque match est une occasion de prouver tes connaissances du football et de terminer la manche.'],
    de:['Jeder Tipp zählt','Gib alle fünf Tipps in deiner Tages-Challenge ab. Jedes Spiel bietet dir die Chance, dein Fußballwissen zu zeigen und die Runde abzuschließen.'],
    it:['Ogni pronostico conta','Completa tutti e cinque i pronostici della sfida quotidiana. Ogni partita è un’occasione per dimostrare la tua conoscenza del calcio e completare il turno.'],
    nl:['Laat elke voorspelling tellen','Maak alle vijf voorspellingen in je dagelijkse uitdaging. Elke wedstrijd is een kans om je voetbalkennis te bewijzen en de ronde af te maken.'],
    pl:['Każdy typ ma znaczenie','Oddaj wszystkie pięć typów w codziennym wyzwaniu. Każdy mecz to szansa, by pokazać swoją wiedzę o piłce nożnej i ukończyć rundę.'],
    tr:['Her tahminin değerini göster','Günlük Mücadeledeki beş tahminin tamamını yap. Her maç, futbol bilgini kanıtlamak ve turu tamamlamak için bir fırsattır.'],
    ru:['Каждый прогноз важен','Сделай все пять прогнозов ежедневного испытания. Каждый матч — возможность показать свои знания футбола и завершить раунд.'],
    uk:['Кожен прогноз важливий','Зроби всі п’ять прогнозів щоденного випробування. Кожен матч — можливість показати свої знання футболу та завершити раунд.'],
    cs:['Každý tip se počítá','Vyplň všech pět tipů v denní výzvě. Každý zápas je příležitostí ukázat své fotbalové znalosti a dokončit kolo.'],
    ar:['اجعل كل توقّع مهمًا','أكمل التوقّعات الخمسة في التحدي اليومي. كل مباراة فرصة لإثبات معرفتك بكرة القدم وإكمال الجولة.'],
    zh:['让每次预测都有意义','完成每日挑战的全部五次预测。每场比赛都是展示足球知识、完成本轮挑战的机会。']
  };
  window.THE90_I18N.LOCALES.forEach(function (locale) {
    window.THE90_I18N.DICT[locale.code]['benefit.round.title'] = round[locale.code][0];
    window.THE90_I18N.DICT[locale.code]['benefit.round.body'] = round[locale.code][1];
    window.THE90_I18N.DICT[locale.code]['ftr.contact'] = contact[locale.code];
    window.THE90_I18N.DICT[locale.code]['nav.screens'] = navigation[locale.code][0];
    window.THE90_I18N.DICT[locale.code]['nav.hall'] = navigation[locale.code][1];
    window.THE90_I18N.DICT[locale.code]['cta.title'] = downloadTitle[locale.code];
    window.THE90_I18N.DICT[locale.code]['nav.play'] = play[locale.code];
    keys.forEach(function (key, index) { window.THE90_I18N.DICT[locale.code][key] = copy[locale.code][index]; });
  });
})();
