/* NyAI Statutory Engine, Showcase Controller & XSS-Safe Workspace Client */
(function () {
  'use strict';

  var CONCORDANCE = [
    {
      oldAct: 'IPC 420',
      oldName: 'Cheating and dishonestly inducing delivery of property',
      newAct: 'BNS 318(4)',
      newName: 'Bharatiya Nyaya Sanhita, Section 318(4)',
      punishment: 'Up to 7 years imprisonment and fine (cognizable, non-bailable).',
      shift: 'Retains essential mens rea of dishonest inducement; Section 111 BNS adds aggravated organized economic fraud penalties.',
      domain: 'fraud'
    },
    {
      oldAct: 'IPC 302',
      oldName: 'Punishment for murder',
      newAct: 'BNS 103(1)',
      newName: 'Bharatiya Nyaya Sanhita, Section 103(1)',
      punishment: 'Death or imprisonment for life, and fine (sessions triable, non-bailable).',
      shift: 'Section 103(2) introduces specific enhanced culpability for mob lynching offences committed on identity grounds.',
      domain: 'homicide'
    },
    {
      oldAct: 'IPC 498A',
      oldName: 'Husband or relative subjecting woman to cruelty',
      newAct: 'BNS 85',
      newName: 'Bharatiya Nyaya Sanhita, Section 85 & 86',
      punishment: 'Up to 3 years imprisonment and fine (cognizable, non-bailable).',
      shift: 'Separates definition of cruelty into Section 86 while carrying forward Supreme Court Arnesh Kumar arrest safeguards under BNSS 35.',
      domain: 'matrimonial'
    },
    {
      oldAct: 'IPC 376',
      oldName: 'Punishment for sexual assault and rape',
      newAct: 'BNS 64',
      newName: 'Bharatiya Nyaya Sanhita, Section 64 & 69',
      punishment: 'Minimum 10 years rigorous imprisonment to life imprisonment.',
      shift: 'Section 69 separately criminalizes deceitful inducement on false promise of marriage.',
      domain: 'bail'
    },
    {
      oldAct: 'CrPC 438',
      oldName: 'Direction for grant of bail to person apprehending arrest',
      newAct: 'BNSS 482',
      newName: 'Bharatiya Nagarik Suraksha Sanhita, Section 482',
      punishment: 'Anticipatory protection before High Court or Sessions Court.',
      shift: 'Removes older state-specific blanket disqualifications while mandating 7-day notice on public prosecutor where appropriate.',
      domain: 'bail'
    },
    {
      oldAct: 'CrPC 482',
      oldName: 'Saving of inherent powers of High Court',
      newAct: 'BNSS 528',
      newName: 'Bharatiya Nagarik Suraksha Sanhita, Section 528',
      punishment: 'Quashing of vexatious FIRs or abuse of process of any court.',
      shift: 'Preserves plenary High Court writ and inherent quashing power verbatim across all High Courts.',
      domain: 'bail'
    },
    {
      oldAct: 'CrPC 154',
      oldName: 'Information in cognizable cases (FIR registration)',
      newAct: 'BNSS 173',
      newName: 'Bharatiya Nagarik Suraksha Sanhita, Section 173',
      punishment: 'Mandatory Zero FIR and e-FIR within 24 hours regardless of territory.',
      shift: 'Explicitly codifies Zero FIR transmission and electronic information confirmation within 3 days.',
      domain: 'homicide'
    },
    {
      oldAct: 'IEA 65B',
      oldName: 'Admissibility of electronic records',
      newAct: 'BSA 63',
      newName: 'Bharatiya Sakshya Adhiniyam, Section 63',
      punishment: 'Mandatory electronic hash certificate with two signatories.',
      shift: 'Requires Schedule form certificate signed by person in control and qualified expert verifying cryptographic hash.',
      domain: 'fraud'
    }
  ];

  var LAWYERS = [
    {
      name: 'Adv. Vikramaditya Rao',
      firm: 'Rao & Chambers, Barakhamba Road',
      city: 'Delhi',
      courts: ['Supreme Court of India', 'Delhi High Court'],
      domains: ['homicide', 'bail', 'criminal', 'fraud'],
      experience: '19 years at Bar',
      bar_council: 'D/1492/2006',
      phone: '+91 11 4152 8900',
      email: 'chambers@raolegal-delhi.example',
      chamber: 'Chamber 412, Lawyers Chambers Block II, Delhi High Court Complex',
      guidance: 'Handles urgent anticipatory bail under BNSS 482, High Court quashing under BNSS 528, and Sessions criminal trials.'
    },
    {
      name: 'Adv. Meera Deshmukh',
      firm: 'Deshmukh Litigation Associates',
      city: 'Mumbai',
      courts: ['Bombay High Court', 'EOW Special Court'],
      domains: ['fraud', 'cheque', 'consumer', 'civil'],
      experience: '15 years at Bar',
      bar_council: 'MAH/2831/2010',
      phone: '+91 22 2267 3410',
      email: 'counsel@deshmukhlaw-mumbai.example',
      chamber: 'Fort Heritage Annexe, Horniman Circle, Mumbai 400001',
      guidance: 'Specializes in BNS 318 commercial cheating, Section 138 NI Act cheque summary trials, and IT Act bank lien releases.'
    },
    {
      name: 'Adv. Karthik Subramanian',
      firm: 'Subramanian & Iyer Chambers',
      city: 'Bengaluru',
      courts: ['High Court of Karnataka', 'Commercial Court Bengaluru'],
      domains: ['employment', 'property', 'fraud', 'civil'],
      experience: '14 years at Bar',
      bar_council: 'KAR/1840/2011',
      phone: '+91 80 2286 7102',
      email: 'briefs@subramanianlegal.example',
      chamber: 'Vittal Mallya Road, Bengaluru 560001',
      guidance: 'Advises on wrongful termination, POSH inquiries, commercial tenancy injunctions, and cyber police freeze lifts.'
    },
    {
      name: 'Adv. Nandini Patel',
      firm: 'Patel Family & Defense Practice',
      city: 'Ahmedabad',
      courts: ['High Court of Gujarat', 'City Civil & Sessions Court'],
      domains: ['matrimonial', 'bail', 'property', 'civil'],
      experience: '12 years at Bar',
      bar_council: 'G/3110/2013',
      phone: '+91 79 2658 4412',
      email: 'office@patelchambers-ahm.example',
      chamber: 'Navrangpura Legal Chambers, Ahmedabad 380009',
      guidance: 'Represents clients in BNSS 144 maintenance, BNS 85 matrimonial quashing, and Transfer of Property rent suits.'
    },
    {
      name: 'Adv. Siddharth Reddy',
      firm: 'Deccan Trial Counsel',
      city: 'Hyderabad',
      courts: ['High Court of Telangana', 'Metropolitan Criminal Court'],
      domains: ['homicide', 'bail', 'cheque', 'traffic'],
      experience: '16 years at Bar',
      bar_council: 'TS/2049/2009',
      phone: '+91 40 2324 5590',
      email: 'counsel@deccantrial.example',
      chamber: 'Banjara Hills Road No. 10, Hyderabad 500034',
      guidance: 'Handles urgent remand opposition at 24-hour Magistrate production, Superdari applications (BNSS 497), and NIA/Sessions trials.'
    },
    {
      name: 'Adv. Priya Sundaram',
      firm: 'Coromandel Writ & Consumer Bar',
      city: 'Chennai',
      courts: ['Madras High Court', 'SCDRC Chennai'],
      domains: ['consumer', 'matrimonial', 'property', 'civil'],
      experience: '13 years at Bar',
      bar_council: 'MS/2944/2012',
      phone: '+91 44 2534 1190',
      email: 'chambers@coromandelbar.example',
      chamber: 'Law Chambers Building, Madras High Court, Chennai 600104',
      guidance: 'Appears in e-Daakhil consumer commission appeals, real estate RERA disputes, and Madras High Court writ petitions.'
    },
    {
      name: 'Adv. Anirban Chatterjee',
      firm: 'Fort William Counsel Collective',
      city: 'Kolkata',
      courts: ['Calcutta High Court', 'Bankshall Sessions Court'],
      domains: ['bail', 'homicide', 'employment', 'cheque'],
      experience: '18 years at Bar',
      bar_council: 'WB/1102/2007',
      phone: '+91 33 2248 9034',
      email: 'desk@fortwilliamlegal.example',
      chamber: 'Old Post Office Street, Opposite High Court Gate 2, Kolkata 700001',
      guidance: 'Handles High Court criminal appeals, wrongful dismissal industrial disputes, and Negotiable Instruments prosecutions.'
    }
  ];

  var SHOWCASE_BRIEFS = [
    {
      id: 'bail',
      court: 'Delhi Jurisdiction · BNSS 2023',
      title: 'Custodial remand & anticipatory bail triage',
      steps: [
        { k: 'First step', t: 'Exercise Article 20(3) right', p: 'Sign no disclosure memo without defense counsel present; custodial statements to police are hit by BSA Section 23.' },
        { k: 'Second step', t: 'Check Arnesh Kumar threshold', p: 'For offences up to 7 years, BNSS Section 35 requires written notice before arrest.' },
        { k: 'Third step', t: 'Move BNSS 482 petition', p: 'File anticipatory bail before Sessions or High Court with FIR copy and parity grounds.' }
      ],
      limitation: 'Mandatory production before the nearest Judicial Magistrate within 24 hours of detention under Article 22(2) and BNSS Section 58.',
      counselCity: 'Delhi',
      domain: 'bail',
      prompt: 'Police called me for questioning under BNS 318 in Delhi. What are my anticipatory bail rights under BNSS 482?'
    },
    {
      id: 'cheque',
      court: 'Mumbai Jurisdiction · Negotiable Instruments Act',
      title: 'Dishonoured cheque statutory notice schedule',
      steps: [
        { k: 'First step', t: 'Keep original return memo', p: 'Obtain the bank dishonour memo bearing clear date stamp and insufficiency endorsement.' },
        { k: 'Second step', t: 'Serve 30-day demand notice', p: 'Dispatch written statutory demand via Registered Post AD within 30 days of bank intimation.' },
        { k: 'Third step', t: 'File complaint after 15-day cure', p: 'If unpaid after 15 days from receipt, institute complaint under Section 138 within 1 month.' }
      ],
      limitation: 'Hard statutory deadline: 30 days for notice dispatch after bank return memo, then 15 days waiting period, then 30 days to file.',
      counselCity: 'Mumbai',
      domain: 'cheque',
      prompt: 'A Rs 4 lakh cheque bounced in Mumbai yesterday. Give me the exact Section 138 NI Act notice timeline.'
    },
    {
      id: 'tenancy',
      court: 'Bengaluru Jurisdiction · Transfer of Property Act',
      title: 'Commercial & residential tenancy ejectment',
      steps: [
        { k: 'First step', t: 'Audit registered lease lock-in', p: 'Verify notice clause, unregistered 11-month agreement status, and security deposit ledger.' },
        { k: 'Second step', t: 'Dispatch Section 106 notice', p: 'Serve 15 days clear written termination notice to quit premises on month-to-month expiry.' },
        { k: 'Third step', t: 'No utility disconnection', p: 'Never cut water or lock doors without court decree; file suit for ejectment and mesne profits.' }
      ],
      limitation: 'Arrears of rent recovery is subject to a 3-year limitation under Article 52 of the Limitation Act 1963.',
      counselCity: 'Bengaluru',
      domain: 'property',
      prompt: 'My tenant in Bengaluru stopped paying rent for 4 months. Outline a legal eviction notice under Section 106 TPA.'
    },
    {
      id: 'fraud',
      court: 'Hyderabad Jurisdiction · Cyber Fraud & BNSS 106',
      title: 'Bank account lien removal & cyber freezing',
      steps: [
        { k: 'First step', t: 'Demand BNSS 106 notice copy', p: 'Obtain the exact Cyber Crime acknowledgment number and debit-freeze communication from your bank.' },
        { k: 'Second step', t: 'Document bona fide trade trail', p: 'Compile GST invoices, delivery proofs, and UTR bank statements showing only the disputed credit.' },
        { k: 'Third step', t: 'Move Magistrate de-freeze plea', p: 'Apply under BNSS Section 497/503 before the Magistrate to cap freeze strictly to disputed amount.' }
      ],
      limitation: 'Preserve server logs and email headers with a BSA Section 63 electronic record certificate before filing.',
      counselCity: 'Hyderabad',
      domain: 'fraud',
      prompt: 'My business account was frozen by cyber police in Hyderabad over a disputed UPI transaction. How do I seek de-freeze?'
    }
  ];

  /* Strictly allowlisted HTML sanitizer preventing any XSS injection */
  var ALLOWED_TAGS = new Set([
    'DIV', 'SPAN', 'H3', 'H4', 'P', 'STRONG', 'EM', 'CODE', 'UL', 'OL', 'LI',
    'BLOCKQUOTE', 'BR', 'DETAILS', 'SUMMARY', 'A'
  ]);

  function isSafeHref(url) {
    if (!url) return false;
    var trimmed = String(url).trim().toLowerCase();
    return (
      trimmed.indexOf('https://') === 0 ||
      trimmed.indexOf('http://') === 0 ||
      trimmed.indexOf('tel:') === 0 ||
      trimmed.indexOf('mailto:') === 0
    );
  }

  function makeSvgIcon(kind) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.75');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('class', 'ac-svg');
    svg.setAttribute('aria-hidden', 'true');
    var d = '';
    if (kind === 'court') {
      d = 'M3 21h18M5 21V9m14 12V9M9 21V9m6 12V9M2 9l10-6 10 6';
    } else if (kind === 'practice') {
      d = 'M12 3v18M5 8h14M6 8l-3 7h6L6 8zm12 0l-3 7h6l-3-7z';
    } else if (kind === 'call') {
      d = 'M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z';
    } else {
      d = 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2l-10 7L2 6';
    }
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
    return svg;
  }

  function sanitizeFragmentInto(rawHtml, targetEl) {
    /* Convert light Markdown blocks left inside server strings outside HTML tags cleanly */
    var normalized = String(rawHtml || '')
      .replace(/^####\s+(.+)$/gm, '<h4>$1</h4>')
      .replace(/^###\s+(.+)$/gm, '<h3>$1</h3>')
      .replace(/^>\s+(.+)$/gm, '<blockquote>$1</blockquote>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');

    var parser = new DOMParser();
    var doc = parser.parseFromString(normalized, 'text/html');

    function cleanNode(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        return document.createTextNode(node.textContent);
      }
      if (node.nodeType !== Node.ELEMENT_NODE) {
        return null;
      }
      var tag = node.tagName.toUpperCase();
      if (!ALLOWED_TAGS.has(tag)) {
        return null;
      }
      var el = document.createElement(tag.toLowerCase());
      var cls = node.getAttribute('class');
      if (cls) {
        el.setAttribute('class', cls.replace(/[^a-zA-Z0-9 _-]/g, ''));
      }
      var iconAttr = node.getAttribute('data-icon');
      if (iconAttr && (iconAttr === 'court' || iconAttr === 'practice')) {
        el.appendChild(makeSvgIcon(iconAttr));
      }
      if (tag === 'DETAILS' && node.hasAttribute('open')) {
        el.setAttribute('open', '');
      }
      if (tag === 'A') {
        var href = node.getAttribute('href');
        if (isSafeHref(href)) {
          el.setAttribute('href', href);
          if (href.indexOf('http') === 0) {
            el.setAttribute('target', '_blank');
            el.setAttribute('rel', 'noopener noreferrer');
          } else if (href.indexOf('tel:') === 0) {
            el.appendChild(makeSvgIcon('call'));
          } else if (href.indexOf('mailto:') === 0) {
            el.appendChild(makeSvgIcon('mail'));
          }
        }
      }
      for (var i = 0; i < node.childNodes.length; i++) {
        var cleanedChild = cleanNode(node.childNodes[i]);
        if (cleanedChild) {
          el.appendChild(cleanedChild);
        }
      }
      return el;
    }

    targetEl.textContent = '';
    for (var j = 0; j < doc.body.childNodes.length; j++) {
      var safeChild = cleanNode(doc.body.childNodes[j]);
      if (safeChild) {
        targetEl.appendChild(safeChild);
      }
    }
  }

  function detectCityFromText(text, fallbackCity) {
    var lower = String(text || '').toLowerCase();
    var cities = ['Delhi', 'Mumbai', 'Bengaluru', 'Ahmedabad', 'Hyderabad', 'Chennai', 'Kolkata'];
    for (var i = 0; i < cities.length; i++) {
      if (lower.indexOf(cities[i].toLowerCase()) !== -1) return cities[i];
    }
    if (lower.indexOf('bangalore') !== -1) return 'Bengaluru';
    if (lower.indexOf('bombay') !== -1) return 'Mumbai';
    if (lower.indexOf('madras') !== -1) return 'Chennai';
    if (lower.indexOf('calcutta') !== -1) return 'Kolkata';
    return fallbackCity || 'Delhi';
  }

  function matchConcordance(query) {
    var q = String(query || '').toLowerCase().trim();
    if (!q) return CONCORDANCE[0];
    for (var i = 0; i < CONCORDANCE.length; i++) {
      var c = CONCORDANCE[i];
      var hay = (c.oldAct + ' ' + c.oldName + ' ' + c.newAct + ' ' + c.shift).toLowerCase();
      if (hay.indexOf(q) !== -1) return c;
    }
    return CONCORDANCE[0];
  }

  function pickLawyer(city, domain) {
    var list = LAWYERS.filter(function (l) {
      return !city || city === 'All India' || l.city.toLowerCase() === city.toLowerCase();
    });
    if (!list.length) list = LAWYERS.slice();
    list.sort(function (a, b) {
      var aHit = a.domains.indexOf(domain) !== -1 ? 1 : 0;
      var bHit = b.domains.indexOf(domain) !== -1 ? 1 : 0;
      return bHit - aHit;
    });
    return list.slice(0, 2);
  }

  function buildLawyerHtml(list) {
    var parts = ['<div class="advocate-deck">'];
    list.forEach(function (l) {
      var tel = l.phone.replace(/\s+/g, '');
      parts.push(
        '<div class="advocate-card">' +
          '<div class="ac-header">' +
            '<div><h4 class="ac-name">' + l.name + '</h4><span class="ac-firm">' + l.firm + '</span></div>' +
            '<span class="ac-badge">' + l.experience + '</span>' +
          '</div>' +
          '<div class="ac-meta">' +
            '<span class="ac-meta-item" data-icon="court">' + l.courts.join(', ') + '</span>' +
            '<span class="ac-meta-item" data-icon="practice">' + l.domains.join(', ') + '</span>' +
          '</div>' +
          '<div class="ac-ctas">' +
            '<a href="tel:' + tel + '" class="ac-btn ac-btn-call">Call Chambers (' + l.phone + ')</a>' +
            '<a href="mailto:' + l.email + '" class="ac-btn ac-btn-mail">Email Chambers</a>' +
          '</div>' +
          '<details class="ac-disclosure">' +
            '<summary>View Chamber Address &amp; Bar Enrollment</summary>' +
            '<div class="ac-disclosure-body">' +
              '<p><strong>Bar Enrollment:</strong> <code>' + l.bar_council + '</code></p>' +
              '<p><strong>Chamber:</strong> ' + l.chamber + '</p>' +
              '<p><strong>Practice note:</strong> ' + l.guidance + '</p>' +
            '</div>' +
          '</details>' +
        '</div>'
      );
    });
    parts.push('</div>');
    parts.push('<p class="bci-rule-note">Bar Council of India Rule 36: Directory records listed solely for public legal awareness.</p>');
    return parts.join('');
  }

  function generateStaticLegalBrief(userText, selectedCity) {
    var city = detectCityFromText(userText, selectedCity);
    var q = String(userText || '').toLowerCase();

    var codeMatch = CONCORDANCE.find(function (c) {
      var num = c.oldAct.split(' ')[1].toLowerCase();
      var bnsNum = c.newAct.split(' ')[1].replace(/\(.*/, '').toLowerCase();
      return q.indexOf(num) !== -1 || q.indexOf(bnsNum) !== -1;
    });

    var domain = 'civil';
    var heading = 'Civil Procedure & Indian Contract Act 1872';
    var steps = [
      ['Gather primary records', 'Compile signed agreements, ledger statements, UTR bank confirmations, and written notices.'],
      ['Issue formal legal notice', 'Serve a 15-day registered written notice stating breach particulars before filing.'],
      ['Select civil or commercial forum', 'For commercial disputes above Rs 3 lakh, initiate pre-institution mediation under Sec. 12A Commercial Courts Act.']
    ];
    var statuteDetail = 'Code of Civil Procedure 1908 (Order XXXVII Summary Suit) and Limitation Act 1963 (3-year civil claim limit).';

    if (/\b(murder|homicide|kill|302|103|custody|arrest|remand|bail|fir|police|438|482|498a|85)\b/.test(q)) {
      domain = 'bail';
      heading = 'Constitution Art. 20(3), Art. 22(2) & BNSS 2023 Safeguards';
      steps = [
        ['Hold right to silence', 'Make no statement or confession without counsel present; police statements carry no evidentiary weight under BSA Sec. 23.'],
        ['Require 24h Magistrate rule', 'Detention beyond 24 hours without Magistrate remand violates Article 22(2) and BNSS Sec. 58.'],
        ['Move BNSS 482 bail petition', 'File anticipatory bail before Sessions Court or High Court citing Arnesh Kumar notice compliance.']
      ];
      statuteDetail = 'Emergency legal aid is available toll-free via NALSA Helpline 15100 under Article 39A of the Constitution.';
    } else if (/\b(cheque|138|bounce|dishonour)\b/.test(q)) {
      domain = 'cheque';
      heading = 'Negotiable Instruments Act 1881, Section 138';
      steps = [
        ['Collect return memo', 'Retain original cheque and stamped bank return memo bearing exact dishonour date.'],
        ['Dispatch notice in 30 days', 'Send written demand notice via Registered Post AD within 30 days of bank intimation.'],
        ['File after 15-day window', 'If drawer fails to pay within 15 days of receipt, file complaint before Magistrate within 1 month.']
      ];
      statuteDetail = 'Mandatory 30-day notice and 15-day cure window apply strictly under Section 138 read with Section 142 NI Act.';
    } else if (/\b(fraud|scam|cyber|freeze|lien|420|318|upi)\b/.test(q)) {
      domain = 'fraud';
      heading = 'BNS Sec. 318(4), BNSS Sec. 106 & BSA Sec. 63';
      steps = [
        ['Seek BNSS 106 freeze memo', 'Obtain Cyber Crime acknowledgment number and debit-freeze copy directly from your home branch.'],
        ['Compile clean trade trail', 'Submit GST invoices, dispatch proofs, and statement isolates separating bona fide funds.'],
        ['Move Magistrate release plea', 'File application under BNSS Sec. 497/503 restricting lien solely to the disputed sum.']
      ];
      statuteDetail = 'Attach a Schedule certificate under Section 63 BSA (replacing 65B IEA) for bank server logs and email headers.';
    } else if (/\b(tenant|rent|landlord|evict|property|rera|flat)\b/.test(q)) {
      domain = 'property';
      heading = 'Transfer of Property Act 1882, Sec. 106 & Rent Control';
      steps = [
        ['Review lock-in and expiry', 'Verify lease tenure, notice period, and security adjustment clauses.'],
        ['Serve 15-day Sec. 106 notice', 'Deliver written termination notice ending month-to-month tenancy cleanly.'],
        ['Avoid self-help lockout', 'Never cut water or electricity; seek possession and mesne profits through City Civil Court.']
      ];
      statuteDetail = 'Rent arrears recovery has a 3-year limitation under Article 52 of the Limitation Act 1963.';
    }

    var lawyers = pickLawyer(city, domain);
    var out = [];
    out.push('<h3>Statutory Triage &amp; Procedure (' + city + ')</h3>');
    if (codeMatch) {
      out.push('<p><strong>Concordance match:</strong> <code>' + codeMatch.oldAct + '</code> maps to <code>' + codeMatch.newAct + '</code> (' + codeMatch.newName + '). ' + codeMatch.shift + '</p>');
    }
    out.push('<div class="nyai-action-bar">');
    out.push('  <div class="nab-badge">Three immediate steps, ' + city + ' jurisdiction</div>');
    out.push('  <div class="nab-cards">');
    var labels = ['First step', 'Second step', 'Third step'];
    steps.forEach(function (s, idx) {
      out.push('<div class="nab-card"><span class="nab-step">' + labels[idx] + '</span><strong>' + s[0] + '</strong><p>' + s[1] + '</p></div>');
    });
    out.push('  </div>');
    out.push('</div>');
    out.push('<h4>Verified Advocates in ' + city + '</h4>');
    out.push(buildLawyerHtml(lawyers));
    out.push('<details class="statute-box" open><summary>Statutory Framework: ' + heading + '</summary><div class="statute-body"><p>' + statuteDetail + '</p></div></details>');
    if (domain === 'bail') {
      out.push('<blockquote><strong>NALSA Free Legal Aid Helpline:</strong> Under Article 39A, free defense counsel is appointed by the District Legal Services Authority in ' + city + '. Call toll-free <strong>15100</strong>.</blockquote>');
    }
    return out.join('');
  }

  /* Application State */
  var STORAGE_KEY = 'nyai_consultations_v1';
  var state = {
    view: 'landing',
    city: 'Delhi',
    activeBriefId: 'bail',
    activeCodeKey: 'IPC 420',
    backendOnline: false,
    sessions: [],
    activeSessionId: null
  };

  function loadSessions() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved) && saved.length) {
        state.sessions = saved;
        state.activeSessionId = saved[0].id;
        return;
      }
    } catch (e) {}
    state.sessions = [
      { id: 's-' + Date.now(), title: 'New consultation', messages: [] }
    ];
    state.activeSessionId = state.sessions[0].id;
  }

  function saveSessions() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.sessions.slice(0, 12)));
    } catch (e) {}
  }

  function getActiveSession() {
    for (var i = 0; i < state.sessions.length; i++) {
      if (state.sessions[i].id === state.activeSessionId) return state.sessions[i];
    }
    return state.sessions[0];
  }

  function createSession(title) {
    var s = { id: 's-' + Date.now() + '-' + Math.floor(Math.random() * 999), title: title || 'New consultation', messages: [] };
    state.sessions.unshift(s);
    state.activeSessionId = s.id;
    saveSessions();
    renderWorkspace();
    return s;
  }

  function openWorkspaceWithPrompt(promptText) {
    setView('chat');
    if (promptText) {
      var current = getActiveSession();
      if (current && current.messages.length > 0) {
        createSession(promptText.slice(0, 42));
      }
      sendUserQuery(promptText);
    }
  }

  function swapHeadingRole(headingId, toTag, className) {
    var oldEl = document.getElementById(headingId);
    if (!oldEl || oldEl.tagName.toLowerCase() === toTag) return;
    var nextEl = document.createElement(toTag);
    nextEl.id = oldEl.id;
    nextEl.className = className;
    while (oldEl.firstChild) nextEl.appendChild(oldEl.firstChild);
    oldEl.parentNode.replaceChild(nextEl, oldEl);
  }

  function setView(viewName) {
    state.view = viewName === 'chat' ? 'chat' : 'landing';
    var landingEl = document.getElementById('landingView');
    var wsEl = document.getElementById('workspaceView');
    if (landingEl) landingEl.hidden = state.view === 'chat';
    if (wsEl) wsEl.hidden = state.view !== 'chat';

    /* Keep one visible <h1> per active view for accessibility and screen probing */
    if (state.view === 'chat') {
      swapHeadingRole('heroHeading', 'p', 'h-display');
      swapHeadingRole('wsSessionHeading', 'h1', 'ws-session-heading');
      if (window.location.hash !== '#chat') {
        try { history.replaceState(null, '', '#chat'); } catch (e) {}
      }
      renderWorkspace();
      var input = document.getElementById('wsInput');
      if (input) input.focus();
    } else {
      swapHeadingRole('heroHeading', 'h1', 'h-display');
      swapHeadingRole('wsSessionHeading', 'h2', 'ws-session-heading');
      if (window.location.hash === '#chat') {
        try { history.replaceState(null, '', '#home'); } catch (e) {}
      }
      closeDrawer();
      revealVisible();
    }
  }

  /* Render Section 2 Showcase Brief */
  function renderShowcase(briefId) {
    state.activeBriefId = briefId;
    var brief = SHOWCASE_BRIEFS.find(function (b) { return b.id === briefId; }) || SHOWCASE_BRIEFS[0];
    document.querySelectorAll('.matter-tab').forEach(function (tab) {
      tab.setAttribute('aria-selected', tab.dataset.brief === brief.id ? 'true' : 'false');
    });

    var courtEl = document.getElementById('sheetCourt');
    var titleEl = document.getElementById('sheetTitle');
    var dirEl = document.getElementById('sheetDirectives');
    var counselNameEl = document.getElementById('sheetCounselName');
    var counselMetaEl = document.getElementById('sheetCounselMeta');
    var limEl = document.getElementById('sheetLimitation');
    if (!courtEl || !dirEl) return;

    courtEl.textContent = brief.court;
    titleEl.textContent = brief.title;
    dirEl.textContent = '';
    brief.steps.forEach(function (st) {
      var row = document.createElement('div');
      row.className = 'sheet-clause';
      var sp = document.createElement('span');
      sp.className = 'sheet-card-step';
      sp.textContent = st.k;
      var body = document.createElement('div');
      body.className = 'sheet-clause-body';
      var title = document.createElement('strong');
      title.className = 'sheet-clause-title';
      title.textContent = st.t;
      var p = document.createElement('p');
      p.textContent = st.p;
      body.appendChild(title);
      body.appendChild(p);
      row.appendChild(sp);
      row.appendChild(body);
      dirEl.appendChild(row);
    });

    var adv = pickLawyer(brief.counselCity, brief.domain)[0];
    if (adv) {
      counselNameEl.textContent = adv.name + ' (' + adv.city + ')';
      counselMetaEl.textContent = adv.courts[0] + ' · Bar Code ' + adv.bar_council;
    }
    limEl.textContent = brief.limitation;
  }

  /* Render Section 3 Concordance Lookup */
  function renderConcordance() {
    var searchInput = document.getElementById('concordanceQuery');
    var citySelect = document.getElementById('concordanceCity');
    var query = searchInput ? searchInput.value : '';
    var city = citySelect ? citySelect.value : 'Delhi';

    var item = matchConcordance(query || state.activeCodeKey);
    document.querySelectorAll('.code-pick').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.dataset.code === item.oldAct ? 'true' : 'false');
    });

    var oldCodeEl = document.getElementById('readoutOldCode');
    var newCodeEl = document.getElementById('readoutNewCode');
    var oldNameEl = document.getElementById('readoutOldName');
    var newNameEl = document.getElementById('readoutNewName');
    var shiftEl = document.getElementById('readoutShift');
    var advNameEl = document.getElementById('readoutAdvName');
    var advDescEl = document.getElementById('readoutAdvDesc');
    if (!oldCodeEl) return;

    oldCodeEl.textContent = item.oldAct;
    oldNameEl.textContent = item.oldName;
    newCodeEl.textContent = item.newAct;
    newNameEl.textContent = item.newName + ' — ' + item.punishment;
    shiftEl.textContent = item.shift;

    var adv = pickLawyer(city, item.domain)[0];
    if (adv) {
      advNameEl.textContent = adv.name + ' (' + adv.city + ')';
      advDescEl.textContent = adv.courts.join(', ') + ' · ' + adv.experience + ' · ' + adv.bar_council;
    }
  }

  /* Workspace Rendering */
  function renderWorkspace() {
    var sessList = document.getElementById('wsSessionList');
    var heading = document.getElementById('wsSessionHeading');
    var empty = document.getElementById('wsEmpty');
    var msgBox = document.getElementById('wsMessages');
    var citySel = document.getElementById('wsCitySelect');
    if (!sessList || !msgBox) return;

    if (citySel) citySel.value = state.city;
    var active = getActiveSession();
    heading.textContent = active ? active.title : 'Legal consultation';

    sessList.textContent = '';
    state.sessions.forEach(function (s) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ws-nav-item' + (s.id === active.id ? ' is-active' : '');
      btn.textContent = s.title;
      btn.addEventListener('click', function () {
        state.activeSessionId = s.id;
        saveSessions();
        closeDrawer();
        renderWorkspace();
      });
      sessList.appendChild(btn);
    });

    msgBox.textContent = '';
    if (!active || active.messages.length === 0) {
      empty.hidden = false;
      msgBox.hidden = true;
    } else {
      empty.hidden = true;
      msgBox.hidden = false;
      active.messages.forEach(function (m) {
        var wrap = document.createElement('div');
        if (m.role === 'user') {
          wrap.className = 'ws-msg ws-msg-user';
          wrap.textContent = m.content;
        } else {
          wrap.className = 'ws-msg ws-msg-ai';
          sanitizeFragmentInto(m.content, wrap);
        }
        msgBox.appendChild(wrap);
      });
      var feed = document.getElementById('wsFeed');
      if (feed) feed.scrollTop = feed.scrollHeight;
    }
  }

  async function sendUserQuery(rawText) {
    var text = String(rawText || '').trim();
    if (!text) return;
    var session = getActiveSession();
    if (session.messages.length === 0) {
      session.title = text.length > 42 ? text.slice(0, 42) + '...' : text;
    }
    session.messages.push({ role: 'user', content: text });
    saveSessions();
    renderWorkspace();

    var inputEl = document.getElementById('wsInput');
    if (inputEl) inputEl.value = '';

    var replyHtml = '';
    if (state.backendOnline) {
      try {
        var res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text + ' (Jurisdiction preference: ' + state.city + ')',
            history: session.messages.slice(-4).map(function (m) { return { role: m.role, content: m.content }; })
          })
        });
        if (res.ok) {
          var data = await res.json();
          replyHtml = data.reply || data.response || data.text || '';
        }
      } catch (e) {
        replyHtml = '';
      }
    }

    if (!replyHtml) {
      replyHtml = generateStaticLegalBrief(text, state.city);
    }

    session.messages.push({ role: 'assistant', content: replyHtml });
    saveSessions();
    renderWorkspace();
  }

  function openDrawer() {
    var sb = document.getElementById('wsSidebar');
    var bd = document.getElementById('wsBackdrop');
    var tg = document.getElementById('wsDrawerToggle');
    if (sb) sb.classList.add('is-open');
    if (bd) bd.classList.add('is-open');
    if (tg) tg.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    var sb = document.getElementById('wsSidebar');
    var bd = document.getElementById('wsBackdrop');
    var tg = document.getElementById('wsDrawerToggle');
    if (sb) sb.classList.remove('is-open');
    if (bd) bd.classList.remove('is-open');
    if (tg) tg.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  /* Same-origin local Hermes server detection cleanly scoped to port 8000 */
  function probeLocalBackend() {
    var titleEl = document.getElementById('wsEngineTitle');
    var descEl = document.getElementById('wsEngineDesc');
    if (window.location.port !== '8000') return;

    fetch('/health', { method: 'GET' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.status === 'healthy') {
          state.backendOnline = true;
          if (titleEl) titleEl.textContent = 'Chambers Hermes bridge active';
          if (descEl) descEl.textContent = 'Live /api/chat and Gazette citation verification ready.';
        }
      })
      .catch(function () {});
  }

  /* Progressive reveal guaranteed never to strand scrolled sections invisible */
  function revealVisible() {
    var els = document.querySelectorAll('.reveal, .shutter');
    var vh = window.innerHeight || 900;
    for (var i = 0; i < els.length; i++) {
      var rect = els[i].getBoundingClientRect();
      if (rect.top < vh + 120) {
        els[i].classList.add('is-in');
      }
    }
  }

  function initMotion() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      document.querySelectorAll('.reveal, .shutter').forEach(function (el) {
        el.classList.add('is-in');
      });
      return;
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '120px 0px' });

      document.querySelectorAll('.reveal, .shutter').forEach(function (el) {
        io.observe(el);
      });
    }
    window.addEventListener('scroll', revealVisible, { passive: true });
    revealVisible();

    /* Subtle hero court photograph crossfade between Bombay HC and Supreme Court */
    var frames = document.querySelectorAll('.hero-frame');
    if (frames.length > 1) {
      var idx = 0;
      setInterval(function () {
        if (state.view !== 'landing') return;
        frames[idx].classList.remove('is-active');
        idx = (idx + 1) % frames.length;
        frames[idx].classList.add('is-active');
      }, 6800);
    }
  }

  function bindEvents() {
    /* Mobile menu in landing header */
    var burger = document.getElementById('navBurger');
    var mobileMenu = document.getElementById('mobileMenu');
    if (burger && mobileMenu) {
      burger.addEventListener('click', function () {
        var open = mobileMenu.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobileMenu.querySelectorAll('a, button').forEach(function (el) {
        el.addEventListener('click', function () {
          mobileMenu.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    /* Hero submit & sample prompt chips */
    var heroForm = document.getElementById('heroAskForm');
    if (heroForm) {
      heroForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = document.getElementById('heroAskInput');
        openWorkspaceWithPrompt(input && input.value.trim() ? input.value : 'Map Section 420 IPC cheating to BNS 2023 and list Delhi counsel.');
      });
    }

    document.querySelectorAll('[data-open-prompt]').forEach(function (el) {
      el.addEventListener('click', function () {
        openWorkspaceWithPrompt(el.dataset.openPrompt || '');
      });
    });

    document.querySelectorAll('[data-open-workspace]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (el.tagName === 'A') e.preventDefault();
        setView('chat');
      });
    });

    /* Showcase tabs & open brief action */
    document.querySelectorAll('.matter-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderShowcase(tab.dataset.brief);
      });
    });

    var sheetOpenBtn = document.getElementById('sheetOpenBtn');
    if (sheetOpenBtn) {
      sheetOpenBtn.addEventListener('click', function () {
        var brief = SHOWCASE_BRIEFS.find(function (b) { return b.id === state.activeBriefId; }) || SHOWCASE_BRIEFS[0];
        openWorkspaceWithPrompt(brief.prompt);
      });
    }

    /* Section 3 live concordance controls */
    var concQuery = document.getElementById('concordanceQuery');
    var concCity = document.getElementById('concordanceCity');
    if (concQuery) {
      concQuery.addEventListener('input', function () {
        renderConcordance();
      });
    }
    if (concCity) {
      concCity.addEventListener('change', function () {
        state.city = concCity.value;
        renderConcordance();
      });
    }
    document.querySelectorAll('.code-pick').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeCodeKey = btn.dataset.code;
        if (concQuery) concQuery.value = btn.dataset.code;
        renderConcordance();
      });
    });

    var concAskBtn = document.getElementById('concordanceAskBtn');
    if (concAskBtn) {
      concAskBtn.addEventListener('click', function () {
        var item = matchConcordance(concQuery && concQuery.value ? concQuery.value : state.activeCodeKey);
        var city = concCity ? concCity.value : 'Delhi';
        openWorkspaceWithPrompt('Explain ' + item.oldAct + ' to ' + item.newAct + ' transition and recommend verified advocates in ' + city + '.');
      });
    }

    /* Workspace controls */
    var backBtn = document.getElementById('wsBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', function () { setView('landing'); });
    }

    var newBtn = document.getElementById('wsNewBtn');
    if (newBtn) {
      newBtn.addEventListener('click', function () {
        createSession('New consultation');
        closeDrawer();
      });
    }

    var drawerToggle = document.getElementById('wsDrawerToggle');
    var drawerBackdrop = document.getElementById('wsBackdrop');
    if (drawerToggle) drawerToggle.addEventListener('click', openDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    var wsCity = document.getElementById('wsCitySelect');
    if (wsCity) {
      wsCity.addEventListener('change', function () {
        state.city = wsCity.value;
      });
    }

    document.querySelectorAll('.ws-quick-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeDrawer();
        openWorkspaceWithPrompt(btn.dataset.query || '');
      });
    });

    document.querySelectorAll('.ws-starter-card').forEach(function (card) {
      card.addEventListener('click', function () {
        sendUserQuery(card.dataset.query || '');
      });
    });

    var compForm = document.getElementById('wsComposerForm');
    var compInput = document.getElementById('wsInput');
    if (compForm && compInput) {
      compForm.addEventListener('submit', function (e) {
        e.preventDefault();
        sendUserQuery(compInput.value);
      });
      compInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendUserQuery(compInput.value);
        }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeDrawer();
        if (mobileMenu) mobileMenu.classList.remove('is-open');
      }
    });

    window.addEventListener('hashchange', function () {
      if (window.location.hash === '#chat') setView('chat');
      else if (state.view === 'chat') setView('landing');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadSessions();
    renderShowcase('bail');
    renderConcordance();
    bindEvents();
    initMotion();
    probeLocalBackend();
    if (window.location.hash === '#chat') {
      setView('chat');
    }
  });
})();
