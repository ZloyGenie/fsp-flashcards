(function () {
  window.FSP_DATA = window.FSP_DATA || {};

  window.FSP_DATA.cardsDeutsch = [
    {
      id: 'de-01',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Управление глагола/причастия ` + '`überzeugt sein`' + String.raw` (реальный баг из черновиков на iPad)`,
      back: String.raw`Правильно: **überzeugt sein + ` + '`von`' + String.raw` (Dativ)** → *«Ich bin **davon** überzeugt, dass ...»*
**Ошибка на iPad:** *«darüber überzeugt»* (неправильный предлог!).`,
      matchFront: String.raw`überzeugt sein + предлог`,
      matchBack: String.raw`von (ich bin davon überzeugt)`,
      hint: String.raw`Не ` + '`über`' + String.raw`, а ` + '`von`' + String.raw`!`,
      tags: ['Deutsch', 'Grammatik', 'WeakSpot']
    },
    {
      id: 'de-02',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Предлог ` + '`durch`' + String.raw` и ` + '`von`' + String.raw`: какой падеж и почему были ошибки в черновиках iPad?`,
      back: String.raw`- **` + '`durch`' + String.raw` + Akkusativ:** *«durch **die** Retouren»* (НЕ *«durch der Retouren»*!).
- **` + '`von`' + String.raw` + Dativ:** *«von **diesen Projekten**»* (Dativ Plural всегда с ` + '`-n`' + String.raw`! НЕ *«von diese Projekte»*) или чистый Genitiv *«die Durchführung **dieser Projekte**»*.
- **Род существительного ` + '`der Weg`' + String.raw`:** *«**ein guter Weg**»* (муж. род, НЕ *«eine gute Weg»*!).`,
      matchFront: String.raw`durch ___ Retouren / von ___ Projekten`,
      matchBack: String.raw`durch die Retouren (Akk) / von diesen Projekten (Dat)`,
      hint: String.raw`durch — всегда Akkusativ; von — всегда Dativ (+ -n во мн.ч.).`,
      tags: ['Deutsch', 'Grammatik', 'WeakSpot']
    },
    {
      id: 'de-03',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'trap',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Типичный синтаксический баг с iPad: дублирование глагола в вопросе`,
      back: String.raw`**Ошибка:** *«Ist die Durchführung dieser Projekte ... **sind** sinnvoll?»*
**Правильно:** ровно **один** спрягаемый глагол в начале вопросительного предложения:
*«**Ist** die Durchführung dieser Projekte sinnvoll?»*
После длинного подлежащего проверяй, не вставил ли второй глагол!`,
      matchFront: String.raw`Проверка вопроса с длинным подлежащим`,
      matchBack: String.raw`Только один глагол в начале: Ist die Durchführung ... sinnvoll?`,
      hint: String.raw`В немецком вопросе сказуемое стоит на 1-м месте (или инфинитив в самом конце).`,
      tags: ['Deutsch', 'Grammatik', 'WeakSpot']
    },
    {
      id: 'de-04',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Обязательная структура ` + '`Textproduktion`' + String.raw` (аргументативное письмо / Stellungnahme на FSP)`,
      back: String.raw`1. **Обращение (` + '`Anrede`' + String.raw`):** *Sehr geehrte Damen und Herren, ...*
2. **Вступление (` + '`Einleitung`' + String.raw`):** актуальность темы + **точная ` + '`Themafrage`' + String.raw`** + позиция.
3. **Основная часть:** **2 аргумента** (` + '`pro / kontra`' + String.raw`), опора на материалы **M2–M5** (источник, график, сравнение чисел — без слепого копирования!), проверка **Relevanz**!
4. **Заключение (` + '`Schluss`' + String.raw`):** чёткий вывод + ` + '`Grußformel`' + String.raw` (*Mit freundlichen Grüßen*).`,
      matchFront: String.raw`Критерии TP: G, Sb, A, Relevanz, Grußformel`,
      matchBack: String.raw`Вступление с Themafrage + 2 аргумента (M2–M5) + Grußformel`,
      hint: String.raw`Забытый ` + '`Grußformel`' + String.raw` или отсутствие ссылки на M2–M5 стоит лёгких баллов.`,
      tags: ['Deutsch', 'Textproduktion']
    },
    {
      id: 'de-05',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Правила **Hörverstehen (HV)** на FSP (45 мин, строгие ограничения)`,
      back: String.raw`1. Аудио звучит **строго 1 раз** (кроме заметок на жёлтом черновике — потом перенос!).
2. Отвечать максимально кратко и в **номинальном стиле** (` + '`Nominalstil`' + String.raw`: существительные вместо длинных придаточных).
3. Писать точно по вопросам — не додумывать из общих знаний.`,
      matchFront: String.raw`Стиль ответов в Hörverstehen`,
      matchBack: String.raw`1 прослушивание, краткий Nominalstil`,
      hint: String.raw`В HV проверяют понимание, а не сочинение.`,
      tags: ['Deutsch', 'HV']
    },
    {
      id: 'de-06',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Трансформация **Verbal → Nominal** (` + '`Nominalisierung`' + String.raw`): как превратить придаточное с ` + '`weil / obwohl / nachdem / bevor`' + String.raw` в предложную группу?`,
      back: String.raw`- ` + '`weil / da`' + String.raw` → **wegen / aufgrund + Gen.** (*wegen des hohen Verbrauchs*)
- ` + '`obwohl`' + String.raw` → **trotz + Gen.** (*trotz der Kosten*)
- ` + '`wenn / falls`' + String.raw` → **bei + Dat.** (*bei steigender Temperatur*)
- ` + '`nachdem`' + String.raw` → **nach + Dat.**; ` + '`bevor`' + String.raw` → **vor + Dat.**
- ` + '`damit / um zu`' + String.raw` → **zur / zwecks + Gen.** (*zur Verbesserung der Lage*)`,
      matchFront: String.raw`weil / obwohl / wenn → Nominalisierung`,
      matchBack: String.raw`wegen (+Gen) / trotz (+Gen) / bei (+Dat)`,
      hint: String.raw`Запоминай связку: союз → предлог + падеж.`,
      tags: ['Deutsch', 'Transformationen']
    },
    {
      id: 'de-07',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Конструкция **Gerundivum** (` + '`zu + Partizip I`' + String.raw`): значение и преобразование в придаточное`,
      back: String.raw`**` + '`die zu lösende Aufgabe`' + String.raw`** (пассив + долженствование/возможность):
= *die Aufgabe, die gelöst **werden muss / kann**.*
- Всегда стоит **перед** существительным (как определение) и склоняется как обычное прилагательное!
- Обрати внимание: только от **переходных** глаголов (с Akkusativ-объектом).`,
      matchFront: String.raw`die zu lösende Aufgabe (Gerundivum)`,
      matchBack: String.raw`die Aufgabe, die gelöst werden muss/kann`,
      hint: String.raw`Всегда пассивный смысл («которую нужно/можно решить»).`,
      tags: ['Deutsch', 'Transformationen']
    },
    {
      id: 'de-08',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Linksattribut vs Rechtsattribut** (распространённое определение перед существительным vs относительное придаточное)`,
      back: String.raw`- **Rechtsattribut** (придаточное справа): *der Roboter, **der von Ingenieuren entwickelt wurde**, ...*
- **Linksattribut** (причастие слева): *der **von Ingenieuren entwickelte** Roboter ...*
  - Partizip I (` + '`-end`' + String.raw`) = **актив**, одновременность (*der schnell **fahrende** Zug*).
  - Partizip II = **пассив**, завершённость (*das **gelöste** Problem*).`,
      matchFront: String.raw`Linksattribut: Partizip I vs Partizip II`,
      matchBack: String.raw`Partizip I = актив; Partizip II = пассив`,
      hint: String.raw`При переделке в Linksattribut союз и вспомогательные глаголы (` + '`der / wurde`' + String.raw`) исчезают, остаётся причастие перед сущ.`,
      tags: ['Deutsch', 'Transformationen']
    },
    {
      id: 'de-09',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Частые **Funktionsverbgefüge (FVG)** для Textproduktion и преобразований`,
      back: String.raw`- *eine Entscheidung **treffen*** (= entscheiden)
- *in Betracht **ziehen*** (= erwägen / berücksichtigen)
- *einen Beitrag **leisten** zu + Dat.* (= beitragen)
- *zur Verfügung **stehen / stellen*** (= verfügbar sein / bereitstellen)
- *Kritik **üben** an + Dat.* (= kritisieren)
- *Einfluss **nehmen** auf + Akk.* (= beeinflussen)`,
      matchFront: String.raw`eine Entscheidung ___ / Kritik ___ an`,
      matchBack: String.raw`treffen / üben`,
      hint: String.raw`В FVG важен точный глагол-связка.`,
      tags: ['Deutsch', 'FVG']
    },
    {
      id: 'de-10',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Главное правило **Leseverstehen (LV)**: почему нельзя копировать предложения из текста дословно?`,
      back: String.raw`В LV за дословное списывание (Copy-Paste) снимают баллы!
**Алгоритм:**
1. Перефразировать своими словами (используй одноязычный немецкий словарь синонимов, который разрешён на экзамене!).
2. Менять структуру (актив ↔ пассив, глагол ↔ ` + '`Nominalisierung`' + String.raw`).
3. Смысл должен точно соответствовать тексту (без отсебятины).`,
      matchFront: String.raw`Главное правило ответов в LV`,
      matchBack: String.raw`Перефразировать синонимами, не копировать текст!`,
      hint: String.raw`Бери на Deutsch свой одноязычный словарь (+ синонимы)!`,
      tags: ['Deutsch', 'LV']
    },
    {
      id: 'de-11',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как правильно описывать график / статистику (` + '`Grafikbeschreibung`' + String.raw`) в Textproduktion?`,
      back: String.raw`- Источник и единицы: *Laut der vorliegenden Grafik von [Quelle] aus dem Jahr ... (Angaben in Prozent)*
- Тренд: *ist ein deutlicher Anstieg / Rückgang um X Prozentpunkte zu verzeichnen*; *liegt an erster Stelle / macht den größten Anteil aus*.
- **Важно:** не пересказывай все цифры подряд — выбери только те, что **подкрепляют твои аргументы** (` + '`Relevanz`' + String.raw`)!`,
      matchFront: String.raw`Связка для ссылки на график в TP`,
      matchBack: String.raw`Laut der vorliegenden Grafik / ein Anstieg um ... %`,
      hint: String.raw`Различай *um X %* (на сколько) и *auf X %* (до какого уровня).`,
      tags: ['Deutsch', 'Textproduktion']
    },
    {
      id: 'de-12',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Запас клише-связок для введения аргументов и контраргумента в Textproduktion`,
      back: String.raw`- **Тезис:** *In der aktuellen Debatte stellt sich die Frage, ob ...*
- **Аргумент 1 (самый сильный):** *Für diese Maßnahme spricht vor allem, dass ...*
- **Контраргумент + опровержение:** *Zwar wird häufig eingewandt, dass ..., jedoch überwiegen die Vorteile, weil ...*
- **Вывод:** *Zusammenfassend lässt sich festhalten, dass ...*`,
      matchFront: String.raw`Связка «Хотя возражают, но...»`,
      matchBack: String.raw`Zwar wird eingewandt, dass ..., jedoch ...`,
      hint: String.raw`Пара ` + '`zwar ... jedoch/aber`' + String.raw` идеально держит баланс аргументации.`,
      tags: ['Deutsch', 'Textproduktion']
    },
    {
      id: 'de-13',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Трансформация: **Modalverb ↔ Ersatzform** (` + '`müssen / können`' + String.raw` → пассивные и активные замены)`,
      back: String.raw`- **müssen (необходимость):** *haben + zu + Inf.* (*Wir haben das Problem zu lösen*) / *sein + zu + Inf.* (*Das Problem ist zu lösen*) / *es ist erforderlich / notwendig, ...*
- **können (возможность):** *sich lassen + Inf.* (*Das Problem lässt sich lösen*) / *sein + -bar/-lich* (*Das Problem ist lösbar*) / *es ist möglich, ...*`,
      matchFront: String.raw`Das Problem lässt sich lösen = ?`,
      matchBack: String.raw`Das Problem kann gelöst werden`,
      hint: String.raw`Очень часто встречается в задании ` + '`Transformationen`' + String.raw`!`,
      tags: ['Deutsch', 'Transformationen']
    },
    {
      id: 'de-14',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Падежи после ключевых предлогов трансформаций (` + '`wegen, trotz, aufgrund, anhand, infolge, bei, durch`' + String.raw`)`,
      back: String.raw`- **Genitiv:** ` + '`wegen, trotz, aufgrund, anhand, infolge, während, angesichts`' + String.raw` (*trotz des hohen Risikos*)
- **Dativ:** ` + '`bei, mit, nach, vor, seit, zu, aus, von`' + String.raw` (*bei steigenden Preisen*)
- **Akkusativ:** ` + '`durch, für, gegen, ohne, um`' + String.raw` (*durch den Einsatz von KI*)`,
      matchFront: String.raw`Падеж после aufgrund / anhand / trotz`,
      matchBack: String.raw`Genitiv`,
      hint: String.raw`В письменном FSP после ` + '`wegen / trotz`' + String.raw` строго требуй Genitiv, не Dativ.`,
      tags: ['Deutsch', 'Grammatik']
    },
    {
      id: 'de-15',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как формулировать заголовок текста (` + '`Die Überschrift`' + String.raw`) и резюме (` + '`Zusammenfassung`' + String.raw`) в LV?`,
      back: String.raw`- **Заголовок:** краткий (` + '`Nominalstil`' + String.raw`, 3–6 слов), охватывает **весь текст** (не одну деталь!), без точки в конце, без оценки если её нет у автора.
- **Zusammenfassung:** только главные тезисы в 3-м лице, **никакого своего мнения** и цитирования примеров.`,
      matchFront: String.raw`Требования к заголовку в LV`,
      matchBack: String.raw`Краткий Nominalstil, охватывает весь текст`,
      hint: String.raw`Частая ловушка в тесте на выбор заголовка: вариант описывает только 1-й абзац, а не весь текст.`,
      tags: ['Deutsch', 'LV']
    },
    {
      id: 'de-16',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'trap',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Разница между ` + '`als`' + String.raw`, ` + '`wenn`' + String.raw` и ` + '`wann`' + String.raw` + порядок слов с ` + '`weil`' + String.raw` vs ` + '`denn`' + String.raw``,
      back: String.raw`- ` + '`als`' + String.raw`: однократное событие в прошлом.
- ` + '`wenn`' + String.raw`: настоящее/будущее или многократно в прошлом (*immer wenn*).
- ` + '`wann`' + String.raw`: только вопрос (прямой или косвенный: *Ich weiß nicht, wann...*).
- ` + '`weil`' + String.raw` отправляет глагол в конец; ` + '`denn`' + String.raw` — позиция 0 (обычный порядок слов)!`,
      matchFront: String.raw`Позиция глагола после weil vs denn`,
      matchBack: String.raw`weil → глагол в конце; denn → обычная позиция 2`,
      hint: String.raw`Не путай союзы при проверке порядка слов в TP.`,
      tags: ['Deutsch', 'Grammatik']
    },
    {
      id: 'de-17',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Субъективная модальность (` + '`Behauptung / Vermutung`' + String.raw`): ` + '`sollen`' + String.raw` vs ` + '`wollen`' + String.raw` + глаголы ссылки в TP`,
      back: String.raw`- ` + '`X soll ... haben`' + String.raw`: утверждают **другие люди / СМИ** (слухи, данные).
- ` + '`X will ... haben`' + String.raw`: утверждает **сам X** (о себе).
- Ссылка на материал без ` + '`Copy-Paste`' + String.raw`: *Wie aus M2 hervorgeht... / Der Autor weist darauf hin, dass...*`,
      matchFront: String.raw`sollen vs wollen в значении «говорят, что...»`,
      matchBack: String.raw`sollen = другие говорят; wollen = сам утверждает`,
      hint: String.raw`Частый элемент в ` + '`Transformationen`' + String.raw` и ` + '`LV`' + String.raw`.`,
      tags: ['Deutsch', 'Transformationen']
    },
    {
      id: 'de-18',
      deck: 'de-fsp',
      subject: 'deutsch',
      type: 'concept',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Что означает **определение через род и отличие** (` + '`Definieren: Oberbegriff + spezifisches Merkmal`' + String.raw`, файл ` + '`definieren oder zerlegen`' + String.raw`)?`,
      back: String.raw`Правильная научная дефиниция на немецком строится по схеме:
**[Термин] ist [ближайший родовой термин / Oberbegriff], [который / что — отличительный признак в Relativsatz / Partizip].**
*Пример (Bionik):* *Bionik ist eine Wissenschaft, die Phänomene der Natur auf die Technik überträgt.*`,
      matchFront: String.raw`Формула научной дефиниции (Definieren)`,
      matchBack: String.raw`Oberbegriff + spezifisches Merkmal (Relativsatz)`,
      hint: String.raw`Не начинай определение со слов «... ist, wenn ...»!`,
      tags: ['Deutsch', 'LV']
    },
    {
      id: 'de-tr-01',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: true,
      front: String.raw`Полная таблица **Nominalisierung**: какой предлог и какой падеж берём вместо союзов **weil/da, obwohl, wenn, seitdem, nachdem/bevor, um...zu, indem**?`,
      back: String.raw`- **weil / da** → **wegen / aufgrund / dank** + *Genitiv*
- **obwohl** → **trotz** + *Genitiv*
- **wenn** → **bei** + *Dativ* / **im Fall(e)** + *Genitiv*
- **seitdem** → **seit** + *Dativ*
- **nachdem / bevor** → **nach / vor** + *Dativ*
- **um ... zu / damit** → **für** + *Akkusativ* / **zur** + *Dativ*
- **indem** → **durch** + *Akkusativ* / **mit Hilfe** + *Genitiv*

*Эталон:* „Sie gelten als sicher, **da** alle Daten verschlüsselt übermittelt werden.“ → „Sie gelten als sicher **aufgrund der verschlüsselten Übermittlung aller Daten**.“`,
      matchFront: String.raw`Союзы weil / obwohl / seitdem / um...zu / indem`,
      matchBack: String.raw`wegen (+Gen) / trotz (+Gen) / seit (+Dat) / zur (+Dat) / durch (+Akk)`,
      hint: String.raw`После номинализации не оставляй придаточный глагол, а субъект цепляй через Genitiv или durch/von!`,
      trap: String.raw`Типичный срез на FSP: путают падежи (wegen + Genitiv, nicht Dativ!) и забывают согласовать прилагательное.`,
      tags: ['Deutsch', 'Transformationen', 'Nominalisierung', 'WeakSpot']
    },
    {
      id: 'de-tr-02',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`Как строятся **Linksattribut** (Partizip I vs II слева от существительного) и **Gerundivum** (отделяемые приставки)?`,
      back: String.raw`1. **Порядок в Linksattribut:** **[Artikel] + [Ergänzungen/Umstände] + [Partizip + Endung] + [Nomen]**.
   - **Partizip I** (*Infinitiv + -d*): актив (*der laut bellende Hund*).
   - **Partizip II**: пассив/завершённость (*das 1941 veröffentlichte Buch*).
2. **Gerundivum** = **zu + Partizip I + Endung** (= пассив с *können / müssen / sollen*):
   - При отделяемой приставке (*umwandeln*) **zu** встаёт внутрь: **umzuwandelndes** Sonnenlicht.

*Эталон:* „Der Text enthält viele Fehler, die leicht korrigiert werden können.“ → „Der Text enthält viele **leicht zu korrigierende Fehler**.“`,
      matchFront: String.raw`Порядок Linksattribut & Gerundivum с приставкой um-`,
      matchBack: String.raw`Artikel + Ergänzungen + zu + Partizip + Endung (umzuwandelnd-)`,
      hint: String.raw`При переводе в Relativsatz всё определение выносится вправо после запятой с глаголом в конце.`,
      tags: ['Deutsch', 'Transformationen', 'Linksattribut', 'Gerundivum']
    },
    {
      id: 'de-tr-03',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'formula',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Passiv ↔ Aktiv**: все ключевые времена Vorgangspassiv + чем заменять деятеля и отсутствие деятеля?`,
      back: String.raw`- **Präsens:** *wird gemacht* | **Präteritum:** *wurde gemacht*
- **Perfekt:** *ist gemacht **worden*** | **Plusquamperfekt:** *war gemacht **worden***
- **Konjunktiv II Vergangenheit (мод.):** *hätte gemacht werden können*
- **Деятель в Passiv:** люди/организации → **von + Dativ**; средство/причина → **durch + Akkusativ**.
- **Passiv → Aktiv без деятеля:** подлежащим ставим **man**!`,
      matchFront: String.raw`Passiv Perfekt / Plusquamperfekt / отмена деятеля`,
      matchBack: String.raw`ist/war ... worden / Activ без деятеля → man`,
      hint: String.raw`В Perfekt Passiv используется worden (без ge-!).`,
      tags: ['Deutsch', 'Transformationen', 'Passiv']
    },
    {
      id: 'de-tr-04',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Roboter #1 (Relativsatz → Linksattribut Partizip I):**
Erst haben sie einen renitenten Roboter, **der sich nebenbei als religiöser Prophet betätigt**, als Kollegen ...`,
      back: String.raw`Erst haben sie einen renitenten, **sich nebenbei als religiösen Propheten betätigenden** Roboter als Kollegen ...
*(Akkusativ maskulin nach „einen“: оба прилагательных получают **-en**; „als Propheten“ — N-Deklination!)*`,
      matchFront: String.raw`Roboter #1: der sich ... als Prophet betätigt`,
      matchBack: String.raw`einen sich nebenbei als Propheten betätigenden Roboter`,
      hint: String.raw`Активное действие в настоящем → Partizip I (betätigend-) с окончанием -en (Akk. sg. m.).`,
      tags: ['Deutsch', 'Transformationen', 'Roboter']
    },
    {
      id: 'de-tr-05',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: true,
      front: String.raw`**Roboter #2 (Relativsatz → Gerundivum + seitdem → Nominalisierung):**
Die Ingenieure Gregory Powell und Mike, **die man nicht beneiden kann**, stehen vor großen Herausforderungen, **seitdem das Maschinenwesen QT-1 die Kontrolle übernommen hat**.`,
      back: String.raw`Die **nicht zu beneidenden** Ingenieure Gregory Powell und Mike stehen **seit der Übernahme der Kontrolle durch das Maschinenwesen QT-1** vor großen Herausforderungen.`,
      matchFront: String.raw`Roboter #2: die man nicht beneiden kann + seitdem...`,
      matchBack: String.raw`Die nicht zu beneidenden ... seit der Übernahme ... durch QT-1`,
      hint: String.raw`1) „die man nicht ... kann“ → Gerundivum; 2) „seitdem“ → „seit“ + Dativ („der Übernahme“).`,
      trap: String.raw`Не забудь падеж после seit (Dativ) и связку через Genitiv + durch!`,
      tags: ['Deutsch', 'Transformationen', 'Roboter', 'WeakSpot']
    },
    {
      id: 'de-tr-06',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Roboter #3 (Linksattribut → Relativsatz с глаголом einflößen):**
Ihr Arbeitsplatz ist die „Solar-Station 5“, **ein angsteinflößender Komplex im All**.`,
      back: String.raw`Ihr Arbeitsplatz ist die „Solar-Station 5“, **ein Komplex im All, der Angst einflößt**.`,
      matchFront: String.raw`Roboter #3: ein angsteinflößender Komplex im All`,
      matchBack: String.raw`ein Komplex im All, der Angst einflößt`,
      hint: String.raw`Приставка ein- в придаточном предложении НЕ отделяется (стоит слитно в конце: einflößt).`,
      tags: ['Deutsch', 'Transformationen', 'Roboter']
    },
    {
      id: 'de-tr-07',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: true,
      front: String.raw`**Roboter #4 (Relativsatz → Gerundivum + um...zu → Nominalisierung):**
Die Station fängt hoch über der Erdatmosphäre Sonnenlicht ein, **das anschließend in elektrische Energie umgewandelt werden und zur Erde geschickt werden muss**, **um Menschen mit Energie zu versorgen**.`,
      back: String.raw`**Zur Versorgung der Menschen mit Energie** fängt die Station hoch über der Erdatmosphäre anschließend **in elektrische Energie umzuwandelndes und zur Erde zu schickendes** Sonnenlicht ein.`,
      matchFront: String.raw`Roboter #4: umgewandelt werden muss + um Menschen zu versorgen`,
      matchBack: String.raw`Zur Versorgung der Menschen ... umzuwandelndes und zu schickendes Sonnenlicht`,
      hint: String.raw`Обрати внимание на отделяемую приставку um- (um-zu-wandelnd-es) и средний род das Sonnenlicht (-es)!`,
      trap: String.raw`Частая ошибка: пишут „zu umwandelndes“ вместо „umzuwandelndes“ и путают окончание среднего рода -es!`,
      tags: ['Deutsch', 'Transformationen', 'Roboter', 'WeakSpot']
    },
    {
      id: 'de-tr-08',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Roboter #5 (Linksattribut Partizip II → Relativsatz Passiv Präteritum):**
Dieses Szenario beschrieb der Autor Isaac Asimov in seiner **1941 veröffentlichten Kurzgeschichte „Vernunft“**.`,
      back: String.raw`Dieses Szenario beschrieb Isaac Asimov in seiner **Kurzgeschichte „Vernunft“, die 1941 veröffentlicht wurde**.`,
      matchFront: String.raw`Roboter #5: in seiner 1941 veröffentlichten Kurzgeschichte`,
      matchBack: String.raw`in seiner Kurzgeschichte „Vernunft“, die 1941 veröffentlicht wurde`,
      hint: String.raw`Partizip II от переходного глагола переносим в Relativsatz в Passiv Präteritum (wurde).`,
      tags: ['Deutsch', 'Transformationen', 'Roboter']
    },
    {
      id: 'de-tr-09',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Roboter #6 (Linksattribut Partizip I → Relativsatz):**
Viele Jahrzehnte lang waren Visionen von **im All fliegenden Kraftwerken** genau das: Science-Fiction.`,
      back: String.raw`Viele Jahrzehnte lang waren Visionen von **Kraftwerken, die im All fliegen**, genau das: Science-Fiction.`,
      matchFront: String.raw`Roboter #6: von im All fliegenden Kraftwerken`,
      matchBack: String.raw`von Kraftwerken, die im All fliegen`,
      hint: String.raw`После „von Kraftwerken“ (Plural) в Relativsatz ставим „die ... fliegen“.`,
      tags: ['Deutsch', 'Transformationen', 'Roboter']
    },
    {
      id: 'de-tr-10',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Roboter #7 (Aktiv → Passiv + um...zu → Nominalisierung):**
Gleiches gilt für fliegende Spiegel, **wie sie der Weltraumpionier Hermann Oberth in den Zwanzigern vorgeschlagen hatte**, **um dunkle Teile der Welt aus dem All zu beleuchten**.`,
      back: String.raw`Gleiches gilt für Spiegel, **wie sie vom Weltraumpionier Hermann Oberth in den Zwanzigern zur Beleuchtung dunkler Teile der Welt aus dem All vorgeschlagen worden waren**.`,
      matchFront: String.raw`Roboter #7: wie sie Oberth vorgeschlagen hatte + um...zu beleuchten`,
      matchBack: String.raw`wie sie vom Weltraumpionier ... zur Beleuchtung ... vorgeschlagen worden waren`,
      hint: String.raw`Plusquamperfekt Aktiv („vorgeschlagen hatte“) → Plusquamperfekt Passiv („vorgeschlagen worden waren“)!`,
      tags: ['Deutsch', 'Transformationen', 'Roboter']
    },
    {
      id: 'de-tr-11',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: false,
      front: String.raw`**Roboter #8 (Passiv → Aktiv с man):**
**In den vergangenen Jahrzehnten sind die Konzepte immer mal wieder aus den Schubladen geholt worden**, vor allem in Zeiten hoher Energiepreise.`,
      back: String.raw`**In den vergangenen Jahrzehnten hat man diese (die) Konzepte immer mal wieder aus den Schubladen geholt**, vor allem in Zeiten hoher Energiepreise.`,
      matchFront: String.raw`Roboter #8: sind ... geholt worden → Aktiv`,
      matchBack: String.raw`hat man die Konzepte ... geholt`,
      hint: String.raw`Perfekt Passiv („sind ... geholt worden“) без деятеля → Perfekt Aktiv с „man hat ... geholt“.`,
      tags: ['Deutsch', 'Transformationen', 'Roboter']
    },
    {
      id: 'de-tr-12',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: true,
      front: String.raw`**Roboter #9 (Aktiv → Passiv в Konjunktiv II Vergangenheit):**
**Den Transport unzähliger Solarpanels oder Spiegel in den Orbit hätte (jedoch) keine der gängigen Raumfähren bewerkstelligen können.**`,
      back: String.raw`**Der Transport unzähliger Solarpanels oder Spiegel in den Orbit hätte (jedoch) von keiner der gängigen Raumfähren bewerkstelligt werden können.**`,
      matchFront: String.raw`Roboter #9: Den Transport hätte keine Raumfähre bewerkstelligen können`,
      matchBack: String.raw`Der Transport hätte von keiner ... bewerkstelligt werden können`,
      hint: String.raw`Akkusativ-объект „Den Transport“ становится именительным „Der Transport“, а „keine“ → „von keiner“ (Dativ)!`,
      trap: String.raw`Не теряй цепочку глаголов в конце Konjunktiv II Passiv: „... bewerkstelligt werden können“!`,
      tags: ['Deutsch', 'Transformationen', 'Roboter', 'WeakSpot']
    },
    {
      id: 'de-tr-13',
      deck: 'de-trans',
      subject: 'deutsch',
      type: 'trigger',
      notInFS: true,
      weakSpot: true,
      front: String.raw`**Roboter #10 (Kausalsatz weil → Nominalisierung wegen):**
**Doch weil gerade verzweifelt nach einer Lösung für unsere Energieprobleme gesucht wird**, könnte sich das nun ändern.`,
      back: String.raw`**Doch wegen der derzeitigen verzweifelten Suche nach einer Lösung für unsere Energieprobleme** könnte sich das nun ändern.`,
      matchFront: String.raw`Roboter #10: weil gerade verzweifelt ... gesucht wird`,
      matchBack: String.raw`wegen der derzeitigen verzweifelten Suche nach ...`,
      hint: String.raw`weil → wegen + Genitiv („der ... Suche“); наречие „gerade“ → прилагательное „derzeitigen“!`,
      trap: String.raw`После wegen ставь строго Genitiv (der verzweifelten Suche), без глагола в конце придаточного!`,
      tags: ['Deutsch', 'Transformationen', 'Roboter', 'WeakSpot']
    }
  ];
})();
