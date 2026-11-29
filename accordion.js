(() => {
  const sections = [
    {
      id: 'includes',
      title: 'This includes',
      type: 'ul',
      items: [
        'Brag Book: 170 pages, a premium hardbound journal in A5 size, and elegant gold wire binding that opens flat for easy writing.',
        'The Art of Bragging workshop: A two-hour live, interactive session with 8–10 participants, with time to write and practise speaking.',
        'The Brag Room community: Exclusive WhatsApp access with regular prompts to help you keep documenting your wins.',
        '19 guided sections and 60+ prompts to recognise, record, and articulate your achievements.',
        '15+ hand-drawn illustrations throughout the journal.',
        '8 appreciation cards and 12 affirmation cards to celebrate others and encourage yourself.',
        '140+ stickers and an affirmation bookmark to make the journal your own.',
      ],
    },
    {
      id: 'benefits',
      title: 'Benefits',
      type: 'ul',
      items: [
        'Remember what you have achieved: Keep your wins, compliments, and challenges overcome in one place, so you don’t have to rely on memory.',
        'Give yourself credit: Guided prompts help you recognise the contribution behind things you dismiss as “nothing” or “just doing my work.”',
        'Find the words to explain your value: Practise turning your experiences into clear examples for appraisals, interviews, client pitches, and everyday conversations.',
        'Return to evidence on doubtful days: Revisit what you’ve handled, learned, and accomplished when you struggle to see your own progress.',
        'Get help starting: The live Art of Bragging workshop gives you time to reflect, write, and practise speaking in a small group.',
        'Keep adding to your story: Regular prompts from the Brag Room community help you notice and record achievements as they happen.',
      ],
    },
    {
      id: 'how-to-use',
      title: 'How to use your Brag Book',
      type: 'ol',
      items: [
        'Map your journey: Start with your career timeline, core values, strengths, and the people who support you.',
        'Record your achievements: Add small and big wins, challenges you’ve handled, compliments, and feedback. Include what you did and the difference it made.',
        'Check your self-doubt against evidence: Write down what you’re doubting, then revisit specific experiences that support or challenge that belief.',
        'Prepare for important conversations: Use your entries to draft answers for interviews, organise achievements for appraisals, and develop examples for client pitches.',
        'Practise and keep updating: Bring an experience to the Art of Bragging workshop, use the community prompts, and keep adding to your journal.',
      ],
    },
    {
      id: 'technical-specs',
      title: 'Technical Specs',
      type: 'ol',
      items: [
        'Size: 21 cm x 14.8 cm (A5)- fits perfectly in your work bag.',
        'Cover: Premium hardbound glossy cover with gold-foiled lettering.',
        'Sliders: 120 GSM, 15+ illustrated colour pages.',
        'Paper: 120 GSM ultra-smooth, natural-shade, ink-friendly paper. 300 GSM card stock for affirmation & appreciation cards.',
        'Binding: Premium gold wire-bound for sturdy flat-lay easy writing.',
        'Pages: 170 pages.',
        'Bookmark: 1 attached affirmation bookmark.',
      ],
    },
    {
      id: 'shipping',
      title: 'Shipping timelines',
      type: 'p',
      items: ['The product ships in 2-3 days once the order is placed. Once shipped, it takes 7-10 days.'],
    },
  ];

  const accordion = document.querySelector('#product-accordion');
  const rows = sections.map(({ id, title, type, items }, index) => {
    const row = document.createElement('div');
    row.className = 'product-accordion__row';
    const heading = document.createElement('h2');
    heading.className = 'product-accordion__heading';
    const button = document.createElement('button');
    button.className = 'product-accordion__trigger';
    button.type = 'button';
    button.id = `product-accordion-${id}-trigger`;
    button.textContent = title;
    button.insertAdjacentHTML('beforeend', '<svg class="product-accordion__chevron" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m4.5 7 4.5 4.5L13.5 7"/></svg>');

    const panel = document.createElement('div');
    panel.id = `product-accordion-${id}-panel`;
    panel.className = 'product-accordion__panel';
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', button.id);
    button.setAttribute('aria-controls', panel.id);
    const clip = document.createElement('div');
    clip.className = 'product-accordion__clip';
    const content = document.createElement('div');
    content.className = 'product-accordion__content';
    const copy = document.createElement(type);

    if (type === 'p') {
      copy.textContent = items[0];
    } else {
      for (const item of items) {
        const li = document.createElement('li');
        const separator = item.indexOf(':');
        if (separator === -1) {
          li.textContent = item;
        } else {
          const label = document.createElement('strong');
          label.textContent = item.slice(0, separator);
          li.append(label, item.slice(separator));
        }
        copy.append(li);
      }
    }

    heading.append(button);
    content.append(copy);
    clip.append(content);
    panel.append(clip);
    row.append(heading, panel);

    const entry = { button, panel };
    setExpanded(entry, index === 0);
    accordion.append(row);
    return entry;
  });

  let expanded = rows[0];

  function setExpanded({ button, panel }, open) {
    button.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
  }

  rows.forEach((row, index) => {
    row.button.addEventListener('click', () => {
      if (expanded) setExpanded(expanded, false);
      expanded = expanded === row ? null : row;
      if (expanded) setExpanded(expanded, true);
    });

    row.button.addEventListener('keydown', (event) => {
      const destinations = {
        ArrowUp: (index + rows.length - 1) % rows.length,
        ArrowDown: (index + 1) % rows.length,
        Home: 0,
        End: rows.length - 1,
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      rows[destinations[event.key]].button.focus();
    });
  });
})();
