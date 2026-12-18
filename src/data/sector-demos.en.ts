/**
 * Escenas de las demos por sector, en inglés. Misma estructura que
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

export const SECTOR_DEMO_DATA_EN: Partial<Record<SectorDemoId, SectorDemoData>> = {
  /* ---------------------------------------------------------------------
   * Clínicas — «Clínica Dental Velasco»
   * ------------------------------------------------------------------ */
  clinicas: {
    label: 'Demo with a sample clinic',
    time: '19:02',
    scenes: [
      {
        k: 'build',
        cap: 'How your clinic\'s website could look on a phone',
        img: CLIN,
        name: 'Clínica Dental Velasco',
        title: 'Your smile, in good hands',
        btn: 'Book a visit',
        pills: ['Open until 20:00', 'First visit'],
        sec: 'Treatments',
        rows: [
          ['Check-up and cleaning', 'About 45 minutes'],
          ['Clear aligners', 'First assessment visit'],
        ],
        fab: 'Book a visit · Today 18:30',
      },
      {
        k: 'booking',
        cap: 'Online booking at any hour',
        title: 'Book a visit',
        sub: 'Clínica Dental Velasco · online booking',
        rows: [
          { l: 'Treatment', o: ['Check-up', 'Cleaning', 'Braces'], d: 1 },
          { l: 'Day', o: ['Tomorrow', 'Thursday', 'Friday'], d: 1 },
          { l: 'Time', o: ['10:00', '17:00', '18:30'], d: 1 },
        ],
        btn: 'Confirm booking',
        done: 'Booking confirmed',
        lines: ['Reminder the day before on WhatsApp', 'If something comes up, you can change it from that same message.'],
      },
      {
        k: 'chat',
        cap: 'Your agent answers WhatsApp while you\'re with a patient',
        av: 'CV',
        name: 'Clínica Dental Velasco',
        intro: [
          ['sys', 'Tuesday · 11:20 · with a patient'],
          ['u', 'Hi, do you have a slot this week for a cleaning?'],
          ['a', 'Hi! Yes: Thursday at 17:00 or Friday at 10:30. Which suits you better?'],
          ['u', 'Thursday'],
          ['a', 'Done, Lucía: cleaning on Thursday at 17:00 with Marta. You\'ll get a reminder the day before.'],
          ['sys', 'Appointment added to the diary'],
        ],
        extra: [
          [
            'Do you take my insurance?',
            [['a', 'We work with several insurers. Tell me which one you have and I\'ll confirm what\'s covered before your visit.']],
          ],
          [
            'Is there parking nearby?',
            [['a', 'Yes, there\'s a public car park two minutes away, on the same street. I\'ll send you the location.']],
          ],
          [
            'I have a really bad toothache',
            [
              ['a', 'Sorry to hear that. I\'ve told the team to call you as soon as the current appointment ends and find you a slot today.'],
              ['sys', 'Team alerted to an emergency'],
            ],
          ],
        ],
      },
      {
        k: 'notif',
        cap: 'A reminder the day before, confirmed with one tap',
        time: '19:02',
        date: 'Wednesday, 16 December',
        from: 'Clínica Dental Velasco',
        msg: 'Hi Lucía. A reminder of your appointment tomorrow, Thursday, at 17:00 (cleaning). Can you confirm?',
        alt: ['Friday 10:30', 'Monday 18:00'],
        okText: 'Appointment confirmed. The clinic sees it in its diary straight away.',
        movedText: 'Appointment moved to {h}. The Thursday slot is now free for another patient.',
      },
      {
        k: 'map',
        cap: 'Your listing when people search for a clinic nearby',
        q: 'dentist open in the afternoon',
        img: CLIN,
        name: 'Clínica Dental Velasco',
        sub: 'Dental clinic · Orthodontics · Centre',
        open: 'Closes at 20:00',
        acts: ['Book', 'Website', 'Directions'],
      },
      {
        k: 'rules',
        cap: 'You decide what the agent answers',
        title: 'Agent rules',
        sub: 'Clínica Dental Velasco · set by the clinic',
        items: [
          ['Book and change appointments', true, false, 'Using the clinic\'s diary'],
          ['Explain the first visit', true, false, 'What it includes and how long it takes'],
          ['Answer questions about insurers', true, false, 'From the list you keep up to date'],
          ['Discuss symptoms or diagnoses', false, true, 'Never: always hands over to a professional'],
          ['Alert the team to emergencies', true, true, 'Always on'],
        ],
        foot: 'Data stored on EU servers, in line with the GDPR',
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Inmobiliarias — «Inmobiliaria Castillo»
   * ------------------------------------------------------------------ */
  inmobiliarias: {
    label: 'Demo with a sample estate agency',
    time: '9:41',
    scenes: [
      {
        k: 'build',
        cap: 'How your agency\'s website could look on a phone',
        img: HOME,
        name: 'Inmobiliaria Castillo',
        title: 'Your next home, without wasting time',
        btn: 'View homes',
        pills: ['For sale', 'To rent', 'New build'],
        sec: 'New in',
        rows: [
          ['3-bed flat · Centre', '95 m² · 3rd floor with lift', HOME1],
          ['Penthouse with terrace', '70 m² · 20 m² terrace', HOME2],
        ],
        fab: 'Ask for details',
      },
      {
        k: 'filter',
        cap: 'A search that really filters',
        title: 'Homes',
        sub: 'Inmobiliaria Castillo · search',
        groups: [
          { f: 'h', o: [['All', 0], ['2+ beds', 2], ['3+ beds', 3]] },
          { f: 'p', o: [['Any price', 0], ['Up to €250,000', 250000], ['Up to €350,000', 350000]] },
          { f: 'tz', o: [['Terrace or not', 0], ['With terrace', 1]] },
        ],
        items: [
          { img: HOME1, t: '3-bed flat · Centre', d: '95 m² · €289,000', h: 3, p: 289000, tz: 0 },
          { img: HOME2, t: 'Penthouse with terrace', d: '70 m² · 2 beds · €245,000', h: 2, p: 245000, tz: 1 },
          { img: HOME3, t: 'House with garden', d: '160 m² · 4 beds · €420,000', h: 4, p: 420000, tz: 1 },
          { img: HOME, t: 'Villa with pool', d: '240 m² · 5 beds · €690,000', h: 5, p: 690000, tz: 1 },
          { img: HOME1, t: 'Renovated studio', d: '38 m² · 1 bed · €149,000', h: 1, p: 149000, tz: 0 },
        ],
      },
      {
        k: 'chat',
        cap: 'Your agent replies to enquiries straight away',
        av: 'IC',
        name: 'Inmobiliaria Castillo',
        intro: [
          ['sys', 'Sunday · 22:10'],
          ['u', 'Hi, is the 3-bedroom flat in the centre still available?'],
          ['a', 'Hi! Yes, it\'s still available: 95 m², third floor with lift and an €85 service charge. Is it to live in or as an investment?'],
          ['u', 'To live in, we\'re a couple with a child'],
          ['a', 'Great, it\'s a good fit: there\'s a school five minutes away. Would you like to see it this week?'],
          ['sys', 'Enquiry: to live in · family'],
        ],
        extra: [
          [
            'Are pets allowed?',
            [['a', 'The owner accepts small pets. If you have a big dog, I\'ll check with him and let you know.']],
          ],
          [
            'Do I need a mortgage approved to view it?',
            [['a', 'Not to view it. If you like, we can put you in touch with a mortgage adviser we trust.']],
          ],
          [
            'I want to make an offer',
            [
              ['a', 'Laura handles offers herself. I\'ll pass her your details and she\'ll call you first thing tomorrow.'],
              ['sys', 'Offer passed to Laura'],
            ],
          ],
        ],
      },
      {
        k: 'booking',
        cap: 'Viewings booked without phone calls',
        title: 'Book a viewing',
        sub: '3-bed flat · Centre · with Laura',
        rows: [
          { l: 'Day', o: ['Thursday', 'Friday', 'Saturday'], d: 0 },
          { l: 'Time', o: ['10:00', '12:00', '18:00', '19:30'], d: 2 },
        ],
        btn: 'Confirm viewing',
        done: 'Viewing confirmed',
        lines: ['Location sent on WhatsApp', 'Laura will remind you on the day.'],
      },
      {
        k: 'booking',
        cap: 'A page for owners who want to sell',
        title: 'Want to sell?',
        sub: 'Inmobiliaria Castillo · valuation in person',
        rows: [
          { l: 'Property type', o: ['Flat', 'House', 'Premises'], d: 0 },
          { l: 'Bedrooms', o: ['1', '2', '3', '4+'], d: 2 },
          { l: 'When shall we call?', o: ['Morning', 'Afternoon'], d: 1 },
        ],
        btn: 'Call me back',
        done: 'Request received',
        lines: ['Laura will call you today', 'We always do the valuation in person, at your home.'],
      },
      {
        k: 'inbox',
        cap: 'Every enquiry in one place',
        title: 'Today\'s enquiries',
        sub: 'Inmobiliaria Castillo · shared inbox',
        items: [
          { n: 'Andrea P.', s: 'w', x: 'Asks about the flat in the centre. To live in, family.', e: 'Viewing on Thursday at 18:00' },
          { n: 'Sergio M.', s: 'p', x: 'Interested in the penthouse with terrace, via a portal.', e: 'The agent has sent him the details' },
          { n: 'Carmen R.', s: 'web', x: 'Wants to sell a 4-bedroom house.', e: 'Laura is calling her this afternoon' },
          { n: 'Luis G.', s: 'w', x: 'Wants to make an offer on the flat in the centre.', e: 'Passed to Laura' },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Despachos — «Asesoría Romero»
   * ------------------------------------------------------------------ */
  despachos: {
    label: 'Demo with a sample firm',
    time: '9:41',
    scenes: [
      {
        k: 'build',
        cap: 'How your firm\'s website could look on a phone',
        img: GEN,
        name: 'Asesoría Romero',
        title: 'Tax, employment and legal, in plain terms',
        btn: 'Book a first meeting',
        pills: ['Freelancers', 'Companies', 'Individuals'],
        sec: 'Areas',
        rows: [
          ['Tax and accounting', 'Taxes, tax returns, bookkeeping'],
          ['Employment', 'Payroll, contracts, dismissals'],
        ],
        fab: 'Book a first meeting',
      },
      {
        k: 'booking',
        cap: 'First meetings with no missed calls',
        title: 'First meeting',
        sub: 'Asesoría Romero · takes 30 seconds',
        rows: [
          { l: 'Who is it for?', o: ['Individual', 'Freelancer', 'Company'], d: 1 },
          { l: 'What about?', o: ['Tax return', 'Employment', 'Inheritance', 'Other'], d: 0 },
          { l: 'When?', o: ['Tomorrow 10:00', 'Thursday 17:00', 'Friday 9:30'], d: 1 },
        ],
        btn: 'Book meeting',
        done: 'Meeting booked',
        lines: ['We\'ll send you what documents to bring', 'Javier will come to the meeting knowing what it\'s about.'],
      },
      {
        k: 'chat',
        cap: 'Your agent answers the usual questions',
        av: 'AR',
        name: 'Asesoría Romero',
        intro: [
          ['sys', 'Monday · 8:05'],
          ['u', 'Hi, I\'m a freelancer. When is the VAT return for the last quarter due?'],
          ['a', 'Hi! The fourth-quarter return is filed from 1 to 30 January. If you like, we\'ll remind you a few days before and tell you which invoices we need.'],
          ['u', 'Yes, remind me'],
          ['a', 'Done. We\'ll message you on 15 January with the list of what you need to send us.'],
          ['sys', 'Reminder scheduled'],
        ],
        extra: [
          [
            'What do I need for my tax return?',
            [['a', 'Your ID card, your tax data from the tax office and proof of deductions, such as rent, donations or pension plans. I\'ll send you the full list here.']],
          ],
          [
            'Are you open in the afternoon?',
            [['a', 'Yes, Monday to Thursday from 16:00 to 19:00. On Fridays, mornings only.']],
          ],
          [
            'I\'ve been dismissed, what do I do?',
            [
              ['a', 'I\'m sorry you\'re going through this. One of the firm\'s lawyers needs to look at your case. I\'ve booked you a call with Javier today at 17:00.'],
              ['sys', 'Passed to a professional'],
            ],
          ],
        ],
      },
      {
        k: 'docs',
        cap: 'The agent asks for the missing paperwork',
        title: 'Case files',
        sub: 'Asesoría Romero · Tax return',
        client: 'Tax return · Marta Gil',
        items: [
          ['ID card', true, 'your ID card', false],
          ['Tax records', true, 'your tax records', true],
          ['Rent receipts', false, 'your rent receipts', true],
          ['Pension plan certificate', false, 'your pension plan certificate', false],
        ],
        msg: {
          one: 'Hi Marta. To finish your tax return we only need {d}. You can send it here or upload it securely at this link.',
          many: 'Hi Marta. To finish your tax return we only need {d}. You can send them here or upload them securely at this link.',
        },
      },
      {
        k: 'map',
        cap: 'Your listing when people search for an adviser nearby',
        q: 'accountant for freelancers near me',
        img: GEN,
        name: 'Asesoría Romero',
        sub: 'Tax and employment advisers · Lawyers',
        open: 'Closes at 19:00',
        acts: ['Meeting', 'Website', 'Directions'],
      },
      {
        k: 'rules',
        cap: 'Confidentiality: you set the rules',
        title: 'Agent rules',
        sub: 'Asesoría Romero · set by the firm',
        items: [
          ['Answer general questions', true, false, 'Deadlines, opening hours, documents'],
          ['Ask for pending documents', true, false, 'By WhatsApp or email'],
          ['Book first meetings', true, false, 'Using the firm\'s diary'],
          ['Give opinions on specific cases', false, true, 'Never: always hands over to a professional'],
          ['Use conversations for other purposes', false, true, 'Never'],
        ],
        foot: 'Data on EU servers, with access for your team only',
      },
    ],
  },
  /* ---------------------------------------------------------------------
   * Tiendas — «Moda Robles»
   * ------------------------------------------------------------------ */
  tiendas: {
    label: 'Demo with a sample shop',
    time: '10:15',
    scenes: [
      {
        k: 'build',
        cap: 'How your online shop could look on a phone',
        img: SHOP,
        name: 'Moda Robles',
        title: 'Well-made clothes, chosen one by one',
        btn: 'View collection',
        pills: ['Delivery in 24-48 h', 'In-store pickup'],
        sec: 'New in',
        rows: [
          ['Camel wool coat', 'Sizes S to XL', SHOP1],
          ['Checked scarf', 'Merino wool', SHOP4],
        ],
        fab: 'View collection',
      },
      {
        k: 'booking',
        cap: 'Buying in a few taps',
        title: 'Camel wool coat',
        sub: 'Moda Robles · quick checkout',
        rows: [
          { l: 'Size', o: ['S', 'M', 'L', 'XL'], d: 1 },
          { l: 'Colour', o: ['Camel', 'Black'], d: 0 },
          { l: 'Delivery', o: ['Home delivery', 'Pick up in store'], d: 0 },
        ],
        btn: 'Pay with Bizum or card',
        done: 'Order confirmed',
        lines: ['Confirmation sent by email', 'We\'ll let you know when it ships.'],
      },
      {
        k: 'chat',
        cap: 'Your agent tells customers where their order is',
        av: 'MR',
        name: 'Moda Robles',
        intro: [
          ['sys', 'Saturday · 23:40'],
          ['u', 'Hi, where\'s my order? I placed it on Thursday'],
          ['a', 'Hi Nuria! Your order 4821 shipped yesterday and arrives on Monday before 14:00. Here\'s the tracking link.'],
          ['u', 'Great, thanks'],
          ['a', 'You\'re welcome! If the size isn\'t right, you have 30 days to exchange it at no cost.'],
          ['sys', 'Query resolved using the order details'],
        ],
        extra: [
          [
            'Can I change the size?',
            [['a', 'Of course. Tell me which size you need and I\'ll prepare the exchange label. Once we receive the item, we\'ll send you the new one.']],
          ],
          [
            'Do you have the coat in black in the shop?',
            [['a', 'Yes, the shop still has sizes M and L in black. If you like, we\'ll hold one for you until tomorrow.']],
          ],
          [
            'It arrived with a stain',
            [
              ['a', 'Oh no, I\'m really sorry. Send me a photo and I\'ll pass it to Elena, who deals with these cases personally, today.'],
              ['sys', 'Passed to Elena'],
            ],
          ],
        ],
      },
      {
        k: 'notif',
        cap: 'Order updates without writing them one by one',
        time: '10:15',
        date: 'Monday, 21 December',
        from: 'Moda Robles',
        msg: 'Hi Nuria! Your order 4821 arrives today before 14:00. Will you be home?',
        ok: 'Yes, I\'ll be in',
        chg: 'Change delivery',
        altL: 'Choose another option:',
        alt: ['Tomorrow afternoon', 'Pick up in store'],
        okText: 'Perfect. The courier has your details and will let you know on arrival.',
        movedText: 'Done: {h}. We\'ll send you the confirmation on WhatsApp.',
      },
      {
        k: 'map',
        cap: 'Your listing when people search for a shop nearby',
        q: 'women\'s clothes shop near me',
        img: SHOP,
        name: 'Moda Robles',
        sub: 'Clothes shop · Centre',
        open: 'Closes at 20:30',
        acts: ['Online shop', 'Call', 'Directions'],
      },
      {
        k: 'inbox',
        cap: 'Every message in one place',
        title: 'Today\'s messages',
        sub: 'Moda Robles · shared inbox',
        tabs: [
          ['All', ''],
          ['WhatsApp', 'w'],
          ['Instagram', 'ig'],
          ['Email', 'm'],
        ],
        items: [
          { n: 'Nuria S.', s: 'w', x: 'Asks about her order 4821.', e: 'Resolved by the agent' },
          { n: 'Paula G.', s: 'ig', x: 'Is the camel coat warm enough for winter?', e: 'Answered from the product page' },
          { n: 'Marcos D.', s: 'm', x: 'His order arrived with a stain.', e: 'Passed to Elena' },
          { n: 'Irene L.', s: 'w', x: 'Wants to swap a size M for an L.', e: 'Exchange label sent' },
        ],
      },
    ],
  },

  /* ---------------------------------------------------------------------
   * Industria — «Talleres Medina»
   * ------------------------------------------------------------------ */
  industria: {
    label: 'Demo with a sample company',
    time: '7:45',
    scenes: [
      {
        k: 'build',
        cap: 'How your company\'s website could look on a phone',
        img: IND,
        name: 'Talleres Medina',
        title: 'Metal fabrication and machining',
        btn: 'Request a quote',
        pills: ['Steel and stainless', 'Short runs'],
        sec: 'What we do',
        rows: [
          ['Fabrication and welding', 'Structures and tanks'],
          ['CNC machining', 'Parts from a drawing', IND1],
        ],
        fab: 'Request a quote',
      },
      {
        k: 'booking',
        cap: 'Quote requests that arrive complete first time',
        title: 'Request a quote',
        sub: 'Talleres Medina · drawing.pdf attached',
        rows: [
          { l: 'Process', o: ['Machining', 'Welding', 'Laser cutting'], d: 0 },
          { l: 'Material', o: ['Steel', 'Stainless', 'Aluminium'], d: 1 },
          { l: 'Quantity', o: ['1-10', '10-100', 'Over 100'], d: 1 },
        ],
        btn: 'Send request',
        done: 'Request received',
        lines: ['Carlos is reviewing the drawing', 'We\'ll email you the quote when it\'s ready.'],
      },
      {
        k: 'chat',
        cap: 'Your agent looks after customers and suppliers',
        av: 'TM',
        name: 'Talleres Medina',
        intro: [
          ['sys', 'Wednesday · 7:45'],
          ['u', 'Morning, how is order 2318 for the brackets going?'],
          ['a', 'Good morning. Order 2318 is in welding and the delivery date is still Friday. I\'ll let you know as soon as it leaves the workshop.'],
          ['u', 'Perfect, can you send me the material certificate?'],
          ['a', 'I\'ve just emailed it to you: 3.1 certificate for the steel in order 2318.'],
          ['sys', 'Certificate sent'],
        ],
        extra: [
          [
            'Can you make me 50 more parts?',
            [
              ['a', 'Carlos confirms prices and lead times for new orders. I\'ll pass him your request and he\'ll write to you today.'],
              ['sys', 'Passed to Carlos'],
            ],
          ],
          [
            'What time can I come to collect?',
            [['a', 'You can come Monday to Friday from 7:00 to 15:00. Ask at the loading bay with your order number.']],
          ],
          [
            'I need the delivery brought forward',
            [
              ['a', 'A change of date has to be assessed by the workshop manager. I\'ll pass your request to Pedro and he\'ll call you this morning.'],
              ['sys', 'Passed to Pedro'],
            ],
          ],
        ],
      },
      {
        k: 'parte',
        cap: 'Job reports dictated from a phone',
        title: 'Job report',
        sub: 'Talleres Medina · voice note from Iker',
        voice: 'Today I welded the brackets for order 2318, four hours. I used two packs of electrodes. The press brake is making an odd noise, someone should take a look.',
        fields: [
          ['Order', '2318 · Brackets'],
          ['Hours', '4 h'],
          ['Material', 'Electrodes ×2'],
          ['Operator', 'Iker'],
          ['Issue', 'Noisy press brake · notify maintenance'],
        ],
        btn: 'Approve report',
        okText: 'Report approved by Pedro. It goes on to invoicing.',
      },
      {
        k: 'map',
        cap: 'Your listing when people search for a supplier',
        q: 'custom metal fabrication near me',
        img: IND,
        name: 'Talleres Medina',
        sub: 'Fabrication and machining · Industrial estate',
        open: 'Closes at 15:00',
        acts: ['Quote', 'Website', 'Directions'],
      },
      {
        k: 'report',
        cap: 'The agent prepares the summary, you review it',
        title: 'Weekly summary',
        sub: 'Prepared by the agent · Monday 8:00',
        kpis: [
          ['Orders in progress', '14', false],
          ['Deliveries this week', '6', false],
          ['At risk of delay', '2', true],
        ],
        riskL: 'At risk of delay',
        risk: ['Order 2302 · material missing from supplier', 'Order 2311 · press brake under inspection'],
        btn: 'Send to the team',
        okText: 'Sent to the team by Ana.',
      },
    ],
  },
};
