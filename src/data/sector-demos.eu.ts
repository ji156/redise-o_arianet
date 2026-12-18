/**
 * Escenas de las demos por sector, en euskera. Misma estructura que
 * sector-demos.ts (castellano), que es la referencia: si allí cambia una
 * escena, hay que cambiarla también aquí.
 */
import type { SectorDemoId } from './copy.ts';
import {
  CLIN,
  GEN,
  HOME,
  HOME1,
  HOME2,
  HOME3,
  SHOP,
  SHOP1,
  SHOP4,
  IND,
  IND1,
  type SectorDemoData,
} from './sector-demos.ts';

export const SECTOR_DEMO_DATA_EU: Partial<Record<SectorDemoId, SectorDemoData>> = {
  /* ---------------------------------------------------------------------
   * Clínicas — «Clínica Dental Velasco»
   * ------------------------------------------------------------------ */
  clinicas: {
    label: 'Erakustaldia, adibideko klinika batekin',
    time: '19:02',
    scenes: [
      {
        k: 'build',
        cap: 'Horrela ikus liteke zure klinikaren webgunea mugikorrean',
        img: CLIN,
        name: 'Clínica Dental Velasco',
        title: 'Zure irribarrea, esku onetan',
        btn: 'Hitzordua eskatu',
        pills: ['20:00ak arte zabalik', 'Lehen bisita'],
        sec: 'Tratamenduak',
        rows: [
          ['Azterketa eta garbiketa', '45 minutu inguru'],
          ['Ortodontzia ikusezina', 'Lehen bisita, azterketarako'],
        ],
        fab: 'Hitzordua eskatu · Gaur 18:30',
      },
      {
        k: 'booking',
        cap: 'Hitzordua online, edozein ordutan',
        title: 'Hitzordua eskatu',
        sub: 'Clínica Dental Velasco · online hitzordua',
        rows: [
          { l: 'Tratamendua', o: ['Azterketa', 'Garbiketa', 'Ortodontzia'], d: 1 },
          { l: 'Eguna', o: ['Bihar', 'Osteguna', 'Ostirala'], d: 1 },
          { l: 'Ordua', o: ['10:00', '17:00', '18:30'], d: 1 },
        ],
        btn: 'Hitzordua baieztatu',
        done: 'Hitzordua baieztatuta',
        lines: ['Oroigarria bezperan, WhatsAppez', 'Zerbait sortzen bazaizu, mezu beretik alda dezakezu.'],
      },
      {
        k: 'chat',
        cap: 'Zure agenteak WhatsAppa erantzuten du zu kontsultan zauden bitartean',
        av: 'CV',
        name: 'Clínica Dental Velasco',
        intro: [
          ['sys', 'Asteartea · 11:20 · kontsultan'],
          ['u', 'Kaixo, aste honetan ba al duzue tarterik garbiketa baterako?'],
          ['a', 'Kaixo! Bai: ostegunean 17:00etan edo ostiralean 10:30ean. Zein datorkizu hobeto?'],
          ['u', 'Ostegunean'],
          ['a', 'Eginda, Lucía: garbiketa ostegunean 17:00etan, Martarekin. Bezperan oroigarri bat jasoko duzu.'],
          ['sys', 'Hitzordua agendan gehituta'],
        ],
        extra: [
          [
            'Nire aseguruarekin lan egiten duzue?',
            [['a', 'Hainbat aseguru-etxerekin lan egiten dugu. Esadazu zein duzun, eta hitzorduaren aurretik baieztatuko dizut zer dagoen estalita.']],
          ],
          [
            'Ba al dago aparkalekurik gertu?',
            [['a', 'Bai, aparkaleku publiko bat dago bi minutura, kale berean. Kokapena bidaliko dizut.']],
          ],
          [
            'Hagin batek min handia ematen dit',
            [
              ['a', 'Sentitzen dut horrela egotea. Taldeari abisatu diot, oraingo kontsulta amaitu bezain laster deitu eta gaurko tarte bat bila diezazuten.'],
              ['sys', 'Larrialdia taldeari jakinarazita'],
            ],
          ],
        ],
      },
      {
        k: 'notif',
        cap: 'Oroigarria bezperan, ukitu batez baieztatzeko',
        time: '19:02',
        date: 'asteazkena, abenduaren 16a',
        from: 'Clínica Dental Velasco',
        msg: 'Kaixo, Lucía. Gogorarazten dizugu bihar, osteguna, 17:00etan duzula hitzordua (garbiketa). Baieztatuko diguzu?',
        alt: ['Ostirala 10:30', 'Astelehena 18:00'],
        okText: 'Hitzordua baieztatuta. Klinikak berehala ikusten du bere agendan.',
        movedText: 'Hitzordua aldatuta: {h}. Osteguneko ordua libre geratzen da beste paziente batentzat.',
      },
      {
        k: 'map',
        cap: 'Zure fitxa, gertuko klinika bat bilatzen dutenean',
        q: 'arratsaldez zabalik dagoen dentista',
        img: CLIN,
        name: 'Clínica Dental Velasco',
        sub: 'Hortz-klinika · Ortodontzia · Erdigunea',
        open: '20:00etan ixten du',
        acts: ['Hitzordua', 'Weba', 'Nola iritsi'],
      },
      {
        k: 'rules',
        cap: 'Zuk erabakitzen duzu agenteak zer erantzuten duen',
        title: 'Agentearen arauak',
        sub: 'Clínica Dental Velasco · klinikak erabakitzen du',
        items: [
          ['Hitzorduak eman eta aldatu', true, false, 'Klinikaren agendarekin'],
          ['Lehen bisita azaldu', true, false, 'Zer hartzen duen eta zenbat irauten duen'],
          ['Aseguru-etxeei buruz erantzun', true, false, 'Zuk eguneratzen duzun zerrendarekin'],
          ['Sintomez edo diagnostikoez hitz egin', false, true, 'Inoiz ez: beti profesional bati pasatzen dio'],
          ['Larrialdien berri taldeari eman', true, true, 'Beti aktibo'],
        ],
        foot: 'Datuak EBko zerbitzarietan gordeta, DBEOren arabera',
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Inmobiliarias — «Inmobiliaria Castillo»
   * ------------------------------------------------------------------ */
  inmobiliarias: {
    label: 'Erakustaldia, adibideko higiezinen agentzia batekin',
    time: '9:41',
    scenes: [
      {
        k: 'build',
        cap: 'Horrela ikus liteke zure agentziaren webgunea mugikorrean',
        img: HOME,
        name: 'Inmobiliaria Castillo',
        title: 'Zure hurrengo etxea, denborarik galdu gabe',
        btn: 'Etxebizitzak ikusi',
        pills: ['Salmenta', 'Alokairua', 'Obra berria'],
        sec: 'Berriak',
        rows: [
          ['3 logelako pisua · Erdigunea', '95 m² · 3. solairua, igogailuarekin', HOME1],
          ['Atikoa terrazarekin', '70 m² · 20 m²-ko terraza', HOME2],
        ],
        fab: 'Informazioa eskatu',
      },
      {
        k: 'filter',
        cap: 'Benetan iragazten duen bilatzailea',
        title: 'Etxebizitzak',
        sub: 'Inmobiliaria Castillo · bilatzailea',
        groups: [
          { f: 'h', o: [['Guztiak', 0], ['2+ logela', 2], ['3+ logela', 3]] },
          { f: 'p', o: [['Prezio guztiak', 0], ['250.000 € arte', 250000], ['350.000 € arte', 350000]] },
          { f: 'tz', o: [['Terrazarekin edo gabe', 0], ['Terrazarekin', 1]] },
        ],
        items: [
          { img: HOME1, t: '3 logelako pisua · Erdigunea', d: '95 m² · 289.000 €', h: 3, p: 289000, tz: 0 },
          { img: HOME2, t: 'Atikoa terrazarekin', d: '70 m² · 2 logela · 245.000 €', h: 2, p: 245000, tz: 1 },
          { img: HOME3, t: 'Etxea lorategiarekin', d: '160 m² · 4 logela · 420.000 €', h: 4, p: 420000, tz: 1 },
          { img: HOME, t: 'Txaleta igerilekuarekin', d: '240 m² · 5 logela · 690.000 €', h: 5, p: 690000, tz: 1 },
          { img: HOME1, t: 'Estudio berritua', d: '38 m² · logela 1 · 149.000 €', h: 1, p: 149000, tz: 0 },
        ],
      },
      {
        k: 'chat',
        cap: 'Zure agenteak berehala erantzuten die interesdunei',
        av: 'IC',
        name: 'Inmobiliaria Castillo',
        intro: [
          ['sys', 'Igandea · 22:10'],
          ['u', 'Kaixo, erdiguneko 3 logelako pisua libre dago oraindik?'],
          ['a', 'Kaixo! Bai, libre dago oraindik: 95 m², hirugarren solairua igogailuarekin, eta 85 €-ko komunitate-gastuak. Bizitzeko bilatzen duzu, ala inbertitzeko?'],
          ['u', 'Bizitzeko, bikote bat gara, ume batekin'],
          ['a', 'Primeran, ondo egokitzen da: eskola bost minutura du. Aste honetan ikusi nahiko zenuke?'],
          ['sys', 'Interesduna: bizitzeko · familia'],
        ],
        extra: [
          [
            'Maskotak onartzen dira?',
            [['a', 'Jabeak maskota txikiak onartzen ditu. Txakur handia baduzu, berari galdetuko diot eta esango dizut.']],
          ],
          [
            'Hipoteka onartuta behar dut ikusteko?',
            [['a', 'Bisitatzeko ez da beharrezkoa. Nahi baduzu, konfiantzazko hipoteka-aholkulari batekin jarriko zaitugu harremanetan.']],
          ],
          [
            'Eskaintza bat egin nahi dut',
            [
              ['a', 'Eskaintzak Laurak berak eramaten ditu. Zure datuak pasatuko dizkiot, eta bihar goizean goiz deituko dizu.'],
              ['sys', 'Eskaintza Laurari pasatuta'],
            ],
          ],
        ],
      },
      {
        k: 'booking',
        cap: 'Bisitak hitzartuta, deirik gabe',
        title: 'Bisita hitzartu',
        sub: '3 logelako pisua · Erdigunea · Laurarekin',
        rows: [
          { l: 'Eguna', o: ['Osteguna', 'Ostirala', 'Larunbata'], d: 0 },
          { l: 'Ordua', o: ['10:00', '12:00', '18:00', '19:30'], d: 2 },
        ],
        btn: 'Bisita baieztatu',
        done: 'Bisita baieztatuta',
        lines: ['Kokapena WhatsAppez bidalita', 'Laurak egun berean gogoraraziko dizu bisita.'],
      },
      {
        k: 'booking',
        cap: 'Saldu nahi duten jabeentzako orria',
        title: 'Saldu nahi duzu?',
        sub: 'Inmobiliaria Castillo · balorazioa aurrez aurre',
        rows: [
          { l: 'Etxebizitza mota', o: ['Pisua', 'Etxea', 'Lokala'], d: 0 },
          { l: 'Logelak', o: ['1', '2', '3', '4+'], d: 2 },
          { l: 'Noiz deituko dizugu?', o: ['Goizez', 'Arratsaldez'], d: 1 },
        ],
        btn: 'Deitu iezadazue',
        done: 'Eskaera jasota',
        lines: ['Laurak gaur deituko dizu', 'Balorazioa beti aurrez aurre egiten dugu, zure etxean.'],
      },
      {
        k: 'inbox',
        cap: 'Kontaktu guztiak leku bakarrean',
        title: 'Gaurko kontaktuak',
        sub: 'Inmobiliaria Castillo · sarrera-ontzi partekatua',
        items: [
          { n: 'Andrea P.', s: 'w', x: 'Erdiguneko pisuaz galdetu du. Bizitzeko, familia.', e: 'Bisita ostegunean 18:00etan' },
          { n: 'Sergio M.', s: 'p', x: 'Terrazadun atikoa interesatzen zaio, atari batetik.', e: 'Agenteak datuak bidali dizkio' },
          { n: 'Carmen R.', s: 'web', x: '4 logelako etxe bat saldu nahi du.', e: 'Laurak gaur arratsaldean deituko dio' },
          { n: 'Luis G.', s: 'w', x: 'Erdiguneko pisuagatik eskaintza egin nahi du.', e: 'Laurari pasatuta' },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Despachos — «Asesoría Romero»
   * ------------------------------------------------------------------ */
  despachos: {
    label: 'Erakustaldia, adibideko bulego batekin',
    time: '9:41',
    scenes: [
      {
        k: 'build',
        cap: 'Horrela ikus liteke zure bulegoaren webgunea mugikorrean',
        img: GEN,
        name: 'Asesoría Romero',
        title: 'Zerga, lan eta lege kontuak, itzulingururik gabe',
        btn: 'Lehen kontsulta eskatu',
        pills: ['Autonomoak', 'Enpresak', 'Partikularrak'],
        sec: 'Arloak',
        rows: [
          ['Zergak eta kontabilitatea', 'Zergak, errenta, kontabilitatea'],
          ['Lan arloa', 'Nominak, kontratuak, kaleratzeak'],
        ],
        fab: 'Lehen kontsulta eskatu',
      },
      {
        k: 'booking',
        cap: 'Lehen kontsulta, dei galdurik gabe',
        title: 'Lehen kontsulta',
        sub: 'Asesoría Romero · 30 segundo besterik ez',
        rows: [
          { l: 'Norentzat da?', o: ['Partikularra', 'Autonomoa', 'Enpresa'], d: 1 },
          { l: 'Zeri buruz?', o: ['Errenta', 'Lan arloa', 'Jaraunspena', 'Besterik'], d: 0 },
          { l: 'Noiz?', o: ['Bihar 10:00', 'Osteguna 17:00', 'Ostirala 9:30'], d: 1 },
        ],
        btn: 'Kontsulta erreserbatu',
        done: 'Kontsulta erreserbatuta',
        lines: ['Zer dokumentu ekarri bidaliko dizugu', 'Javier gaia ezagututa etorriko da bilerara.'],
      },
      {
        k: 'chat',
        cap: 'Zure agenteak betiko galderak erantzuten ditu',
        av: 'AR',
        name: 'Asesoría Romero',
        intro: [
          ['sys', 'Astelehena · 8:05'],
          ['u', 'Egun on, autonomoa naiz. Noiz aurkeztu behar da azken hiruhilekoko BEZa?'],
          ['a', 'Kaixo! Laugarren hiruhilekokoa urtarrilaren 1etik 30era aurkezten da. Nahi baduzu, egun batzuk lehenago abisatuko dizugu, eta zer faktura behar ditugun esango dizugu.'],
          ['u', 'Bai, abisatu'],
          ['a', 'Eginda. Urtarrilaren 15ean idatziko dizugu, bidali behar diguzunaren zerrendarekin.'],
          ['sys', 'Abisua programatuta'],
        ],
        extra: [
          [
            'Zer behar dut errentarako?',
            [['a', 'Zure NANa, Ogasunaren datu fiskalak eta kenkarien egiaztagiriak: alokairua, dohaintzak edo pentsio-planak, adibidez. Zerrenda osoa hemendik bidaliko dizut.']],
          ],
          [
            'Arratsaldez zabaltzen duzue?',
            [['a', 'Bai, astelehenetik ostegunera, 16:00etatik 19:00etara. Ostiraletan, goizez bakarrik.']],
          ],
          [
            'Kaleratu egin naute, zer egin behar dut?',
            [
              ['a', 'Sentitzen dut gertatzen ari zaizuna. Hori bulegoko abokatu batek aztertu behar du, zure kasua ikusita. Javierrekin dei bat erreserbatu dizut gaurko, 17:00etan.'],
              ['sys', 'Profesional bati pasatuta'],
            ],
          ],
        ],
      },
      {
        k: 'docs',
        cap: 'Agenteak falta diren paperak eskatzen ditu',
        title: 'Espedienteak',
        sub: 'Asesoría Romero · Errenta',
        client: 'Errenta · Marta Gil',
        items: [
          ['NANa', true, 'NANa', false],
          ['Datu fiskalak', true, 'datu fiskalak', true],
          ['Alokairuaren ordainagiriak', false, 'alokairuaren ordainagiriak', true],
          ['Pentsio-planaren ziurtagiria', false, 'pentsio-planaren ziurtagiria', false],
        ],
        msg: {
          one: 'Kaixo, Marta. Zure errenta amaitzeko {d} baino ez zaigu falta. Hemendik bidal dezakezu, edo esteka honetan modu seguruan igo.',
          many: 'Kaixo, Marta. Zure errenta amaitzeko {d} baino ez zaizkigu falta. Hemendik bidal ditzakezu, edo esteka honetan modu seguruan igo.',
        },
      },
      {
        k: 'map',
        cap: 'Zure fitxa, gertuko aholkulari bat bilatzen dutenean',
        q: 'autonomoentzako aholkularitza gertu',
        img: GEN,
        name: 'Asesoría Romero',
        sub: 'Zerga eta lan aholkularitza · Abokatuak',
        open: '19:00etan ixten du',
        acts: ['Kontsulta', 'Weba', 'Nola iritsi'],
      },
      {
        k: 'rules',
        cap: 'Konfidentzialtasuna: arauak zuk jartzen dituzu',
        title: 'Agentearen arauak',
        sub: 'Asesoría Romero · bulegoak erabakitzen du',
        items: [
          ['Zalantza orokorrak erantzun', true, false, 'Epeak, ordutegiak, dokumentuak'],
          ['Falta diren dokumentuak eskatu', true, false, 'WhatsAppez edo emailez'],
          ['Lehen kontsultak hitzartu', true, false, 'Bulegoaren agendarekin'],
          ['Kasu zehatzei buruz iritzia eman', false, true, 'Inoiz ez: beti profesional bati pasatzen dio'],
          ['Elkarrizketak beste helburu batzuetarako erabili', false, true, 'Inoiz ez'],
        ],
        foot: 'Datuak EBko zerbitzarietan; zure taldeak bakarrik du sarbidea',
      },
    ],
  },
  /* ---------------------------------------------------------------------
   * Tiendas — «Moda Robles»
   * ------------------------------------------------------------------ */
  tiendas: {
    label: 'Erakustaldia, adibideko denda batekin',
    time: '10:15',
    scenes: [
      {
        k: 'build',
        cap: 'Horrela ikus liteke zure online denda mugikorrean',
        img: SHOP,
        name: 'Moda Robles',
        title: 'Ofizioz egindako arropa, banan-banan aukeratua',
        btn: 'Bilduma ikusi',
        pills: ['Bidalketa 24-48 ordutan', 'Dendan jaso'],
        sec: 'Berriak',
        rows: [
          ['Artilezko beroki kamela', 'S-tik XL-ra', SHOP1],
          ['Koadrodun bufanda', 'Merino artilea', SHOP4],
        ],
        fab: 'Bilduma ikusi',
      },
      {
        k: 'booking',
        cap: 'Erosi ukitu gutxitan',
        title: 'Artilezko beroki kamela',
        sub: 'Moda Robles · erosketa azkarra',
        rows: [
          { l: 'Neurria', o: ['S', 'M', 'L', 'XL'], d: 1 },
          { l: 'Kolorea', o: ['Kamela', 'Beltza'], d: 0 },
          { l: 'Entrega', o: ['Etxera', 'Dendan jaso'], d: 0 },
        ],
        btn: 'Erosi Bizumez edo txartelaz',
        done: 'Eskaera baieztatuta',
        lines: ['Baieztapena emailez bidalita', 'Bidalketa ateratzen denean abisatuko dizugu.'],
      },
      {
        k: 'chat',
        cap: 'Zure agenteak eskaera bakoitza non dagoen erantzuten du',
        av: 'MR',
        name: 'Moda Robles',
        intro: [
          ['sys', 'Larunbata · 23:40'],
          ['u', 'Kaixo, non dago nire eskaera? Ostegunean egin nuen'],
          ['a', 'Kaixo, Nuria! Zure 4821 eskaera atzo atera zen, eta astelehenean iritsiko da, 14:00ak baino lehen. Hemen duzu jarraipen-esteka.'],
          ['u', 'Primeran, eskerrik asko'],
          ['a', 'Zuri! Neurria ondo ez badatorkizu, 30 egun dituzu doan aldatzeko.'],
          ['sys', 'Kontsulta eskaeraren datuekin ebatzita'],
        ],
        extra: [
          [
            'Neurria alda dezaket?',
            [['a', 'Noski. Esadazu zer neurri behar duzun, eta aldaketa-etiketa prestatuko dizut. Jantzia jasotzen dugunean, berria bidaliko dizugu.']],
          ],
          [
            'Berokia beltzean baduzue dendan?',
            [['a', 'Bai, dendan M eta L neurriak geratzen dira beltzean. Nahi baduzu, bihar arte gordeko dizugu.']],
          ],
          [
            'Orban batekin iritsi zait',
            [
              ['a', 'Ene, asko sentitzen dut. Bidali argazki bat, eta Elenari pasatuko diot; berak hartzen ditu bere gain kasu hauek, gaur bertan.'],
              ['sys', 'Elenari pasatuta'],
            ],
          ],
        ],
      },
      {
        k: 'notif',
        cap: 'Eskaeren abisuak, banan-banan idatzi gabe',
        time: '10:15',
        date: 'astelehena, abenduaren 21a',
        from: 'Moda Robles',
        msg: 'Kaixo, Nuria! Zure 4821 eskaera gaur iritsiko da, 14:00ak baino lehen. Etxean egongo zara?',
        ok: 'Bai, egongo naiz',
        chg: 'Entrega aldatu',
        altL: 'Aukeratu beste bat:',
        alt: ['Bihar arratsaldean', 'Dendan jaso'],
        okText: 'Primeran. Banatzaileak zure datuak ditu, eta iristean abisatuko dizu.',
        movedText: 'Eginda: {h}. Baieztapena WhatsAppez bidaliko dizugu.',
      },
      {
        k: 'map',
        cap: 'Zure fitxa, gertuko denda bat bilatzen dutenean',
        q: 'emakumeentzako arropa-denda gertu',
        img: SHOP,
        name: 'Moda Robles',
        sub: 'Arropa-denda · Erdigunea',
        open: '20:30ean ixten du',
        acts: ['Online denda', 'Deitu', 'Nola iritsi'],
      },
      {
        k: 'inbox',
        cap: 'Mezu guztiak leku bakarrean',
        title: 'Gaurko mezuak',
        sub: 'Moda Robles · sarrera-ontzi partekatua',
        tabs: [
          ['Denak', ''],
          ['WhatsApp', 'w'],
          ['Instagram', 'ig'],
          ['Email', 'm'],
        ],
        items: [
          { n: 'Nuria S.', s: 'w', x: 'Bere 4821 eskaeraz galdetu du.', e: 'Agenteak ebatzita' },
          { n: 'Paula G.', s: 'ig', x: 'Beroki kamelak ondo berotzen du neguan?', e: 'Produktuaren fitxarekin erantzunda' },
          { n: 'Marcos D.', s: 'm', x: 'Eskaera orban batekin iritsi zaio.', e: 'Elenari pasatuta' },
          { n: 'Irene L.', s: 'w', x: 'M neurria L batengatik aldatu nahi du.', e: 'Aldaketa-etiketa bidalita' },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Industria — «Talleres Medina»
   * ------------------------------------------------------------------ */
  industria: {
    label: 'Erakustaldia, adibideko enpresa batekin',
    time: '7:45',
    scenes: [
      {
        k: 'build',
        cap: 'Horrela ikus liteke zure enpresaren webgunea mugikorrean',
        img: IND,
        name: 'Talleres Medina',
        title: 'Galdaragintza eta mekanizazioa',
        btn: 'Aurrekontua eskatu',
        pills: ['Altzairua eta inox', 'Serie laburrak'],
        sec: 'Zer egiten dugun',
        rows: [
          ['Galdaragintza eta soldadura', 'Egiturak eta deposituak'],
          ['CNC mekanizazioa', 'Piezak, plano batetik abiatuta', IND1],
        ],
        fab: 'Aurrekontua eskatu',
      },
      {
        k: 'booking',
        cap: 'Aurrekontu-eskaerak osorik, lehenengoan',
        title: 'Aurrekontua eskatu',
        sub: 'Talleres Medina · plano.pdf erantsita',
        rows: [
          { l: 'Prozesua', o: ['Mekanizazioa', 'Soldadura', 'Laser ebaketa'], d: 0 },
          { l: 'Materiala', o: ['Altzairua', 'Herdoilgaitza', 'Aluminioa'], d: 1 },
          { l: 'Kopurua', o: ['1-10', '10-100', '100etik gora'], d: 1 },
        ],
        btn: 'Eskaera bidali',
        done: 'Eskaera jasota',
        lines: ['Carlos planoa aztertzen ari da', 'Aurrekontua emailez bidaliko dizugu prest dagoenean.'],
      },
      {
        k: 'chat',
        cap: 'Zure agenteak bezeroei eta hornitzaileei erantzuten die',
        av: 'TM',
        name: 'Talleres Medina',
        intro: [
          ['sys', 'Asteazkena · 7:45'],
          ['u', 'Egun on, zer moduz doa euskarrien 2318 eskaera?'],
          ['a', 'Egun on. 2318 eskaera soldaduran dago, eta entrega-data ostirala da oraindik. Tailerretik atera bezain laster abisatuko dizut.'],
          ['u', 'Primeran, materialaren ziurtagiria bidaliko didazue?'],
          ['a', 'Oraintxe bidali dizut emailez: 2318 eskaerako altzairuaren 3.1 ziurtagiria.'],
          ['sys', 'Ziurtagiria bidalita'],
        ],
        extra: [
          [
            '50 pieza gehiago egingo dizkidazue?',
            [
              ['a', 'Eskaera berri baten prezioak eta epeak Carlosek baieztatzen ditu. Zure eskaera pasatuko diot, eta gaur idatziko dizu.'],
              ['sys', 'Carlosi pasatuta'],
            ],
          ],
          [
            'Zer ordutan pasa naiteke jasotzera?',
            [['a', 'Astelehenetik ostiralera pasa zaitezke, 7:00etatik 15:00etara. Galdetu karga-kaian, zure eskaera-zenbakia emanda.']],
          ],
          [
            'Entrega aurreratu behar dut',
            [
              ['a', 'Epe-aldaketa tailerreko buruak baloratu behar du. Pedrori pasatuko diot zure eskaera, eta gaur goizean deituko dizu.'],
              ['sys', 'Pedrori pasatuta'],
            ],
          ],
        ],
      },
      {
        k: 'parte',
        cap: 'Lan-parteak mugikorretik diktatuta',
        title: 'Lan-partea',
        sub: 'Talleres Medina · Ikerren ahots-oharra',
        voice: 'Gaur 2318 eskaerako euskarriak soldatu ditut, lau ordu. Bi elektrodo-pakete gastatu ditut. Tolesteko makinak zarata arraroa ateratzen du, begira dezatela.',
        fields: [
          ['Eskaera', '2318 · Euskarriak'],
          ['Orduak', '4 h'],
          ['Materiala', 'Elektrodoak ×2'],
          ['Langilea', 'Iker'],
          ['Gorabehera', 'Tolesteko makina zaratatsu · mantentze-lanei abisatu'],
        ],
        btn: 'Partea balidatu',
        okText: 'Pedrok partea balidatu du. Fakturaziora pasatzen da.',
      },
      {
        k: 'map',
        cap: 'Zure fitxa, hornitzaile bat bilatzen dutenean',
        q: 'neurrira egindako galdaragintza gertu',
        img: IND,
        name: 'Talleres Medina',
        sub: 'Galdaragintza eta mekanizazioa · Industrialdea',
        open: '15:00etan ixten du',
        acts: ['Aurrekontua', 'Weba', 'Nola iritsi'],
      },
      {
        k: 'report',
        cap: 'Agenteak laburpena prestatzen du; zuk berrikusten duzu',
        title: 'Asteko laburpena',
        sub: 'Agenteak prestatua · astelehena 8:00',
        kpis: [
          ['Eskaerak martxan', '14', false],
          ['Aste honetako entregak', '6', false],
          ['Atzeratzeko arriskuan', '2', true],
        ],
        riskL: 'Atzeratzeko arriskuan',
        risk: ['2302 eskaera · hornitzailearen materiala falta da', '2311 eskaera · tolesteko makina berrikusten'],
        btn: 'Taldeari bidali',
        okText: 'Anak taldeari bidali dio.',
      },
    ],
  },
};
