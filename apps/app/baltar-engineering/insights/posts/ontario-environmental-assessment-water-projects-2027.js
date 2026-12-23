const REG_257 = 'https://www.ontario.ca/laws/regulation/r26257';
const REG_258 = 'https://www.ontario.ca/laws/regulation/r26258';
const REG_259 = 'https://www.ontario.ca/laws/regulation/r26259';
const NOTICE = 'https://ero.ontario.ca/node/11570';

// Text can use **bold** and [link text](https://address).
const post = {
  slug: 'ontario-environmental-assessment-water-projects-2027',
  title: 'Ontario’s new environmental assessment rules for water projects start January 1, 2027',
  metaTitle: 'Ontario Environmental Assessment Rules for Water Projects, 2027',
  description:
    'Which municipal water and sewage projects need a full environmental assessment in Ontario from January 1, 2027, with thresholds, examples and a checklist.',
  date: '2026-12-23',
  author: null, // Set to the reviewer's name before publishing.
  intro:
    'From January 1, 2027, the size of a municipal water or sewage project decides how much environmental assessment it needs. In most cases the line is 100,000 litres a day. Larger projects go through a full process with a 120-day clock. Many smaller ones need only an archaeological assessment process. Some need neither.',
  body: [
    { type: 'p', text: `The change [replaces the Municipal Class Environmental Assessment](${NOTICE}), which sorted projects into schedules.` },
    { type: 'h2', text: 'Which process applies' },
    { type: 'p', text: `These lists cover projects by municipalities and by water and wastewater public corporations. The numbers come from [O. Reg. 257/26](${REG_257}).` },
    {
      type: 'table',
      head: ['Project', 'Full process', 'Archaeological process'],
      rows: [
        ['New drinking water system or treatment plant', 'Over 100,000 L/day', '100,000 L/day or less'],
        ['Drinking water plant change', 'Plant over 100,000 L/day that grows by at least 50% or 2,275,000 L/day, or a smaller plant taken past 100,000 L/day', 'Other changes that raise capacity with building outside an existing structure, need more land, or need new sewer connections or process wastewater works'],
        ['New surface water source for an existing system', 'System over 100,000 L/day', 'Smaller systems'],
        ['New well for an existing system', 'No', 'Yes'],
        ['New sewage treatment plant', 'Over 100,000 L/day', '100,000 L/day or less'],
        ['Sewage plant change', 'Plant over 100,000 L/day that grows by at least 50% or 2,275,000 L/day, or a smaller plant taken past 100,000 L/day', 'Other changes that raise capacity with building outside an existing structure, need more land, dig in undisturbed land, or add an equalization tank'],
        ['New sewage lagoon', 'Over 100,000 L/day, or any size that temporarily stores biosolids, with some exceptions', '100,000 L/day or less'],
        ['Sewage lagoon change', 'Lagoon over 100,000 L/day that grows by at least 25%, or a smaller one taken past 100,000 L/day', 'Same tests as a sewage plant'],
        ['Sewage pumping station', 'No', 'New stations, and changes that need a new building or structure'],
        ['New or extended sewers and watermains', 'No', 'Yes, except parts in a previously disturbed road allowance or utility corridor, and work required as a Planning Act condition such as a subdivision approval'],
      ],
    },
    { type: 'p', text: 'The drinking water rows apply to systems that need both a permit and a licence under the Safe Drinking Water Act. Work that only improves operations or maintenance does not count as a change under the full process.' },
    { type: 'h2', text: 'Four quick examples' },
    { type: 'p', text: 'These assume today’s capacity is the figure the rule compares against.' },
    {
      type: 'table',
      head: ['Project', 'Increase', 'Result'],
      rows: [
        ['Sewage plant, 80,000 to 110,000 L/day', 'Crosses 100,000', 'Full process'],
        ['Sewage plant, 150,000 to 200,000 L/day', '33%', 'Not the full process; check the archaeological tests'],
        ['Sewage lagoon, 120,000 to 150,000 L/day', '25%', 'Full process'],
        ['Drinking water plant, 5,000,000 to 7,275,000 L/day', '2,275,000 L/day (45.5%)', 'Full process'],
      ],
    },
    { type: 'p', text: 'Today’s capacity is not always the right starting point. The rule uses the greater of two figures: the lowest rated capacity in the past 10 years, and the capacity used in the last completed environmental assessment. An earlier study can therefore change the answer.' },
    { type: 'h2', text: 'What the full process involves' },
    { type: 'p', text: `The steps are in [O. Reg. 258/26](${REG_258}).` },
    {
      type: 'ol',
      items: [
        'Ask the ministry for the list of Indigenous communities that may be interested.',
        'Assess the likely impacts, how they will be reduced, and how you will check that it worked. Alternatives do not have to be assessed.',
        'Publish a draft report online and give notice. This starts the 120-day clock. People get at least 30 days to comment.',
        'Consult, and answer concerns in writing at least 30 days before giving notice of the final report.',
        'Publish the final report within the 120 days, unless the period is extended.',
        'Wait at least 35 days before starting, unless the Minister allows less.',
      ],
    },
    { type: 'p', text: 'Much of the engineering has to be done before step 3, because the draft report starts the clock.' },
    { type: 'p', text: 'The archaeological process centres on a Stage 1 assessment by a licensed archaeologist, with a Stage 2 if the first one recommends it. If the province’s checklists show the site has no archaeological potential, that assessment is not needed, but the draft and final reports still are.' },
    { type: 'h2', text: 'If your project has already started' },
    { type: 'p', text: `The ministry’s [decision notice](${NOTICE}) and [O. Reg. 259/26](${REG_259}) cover projects caught in the changeover.` },
    {
      type: 'ul',
      items: [
        '**Study finished, not built:** carry on under the approved report. A review is needed if the project has not substantially gone ahead within 10 years.',
        '**Study under way:** finish it under the old rules, or end it and move to the new ones. Written notice to end it is due within 90 days of the changeover, and some studies cannot be ended this way.',
        '**Previously exempt, now on the full list:** still exempt if the work had substantially gone ahead before the rules took effect. Signing contracts, site preparation and fencing do not count.',
        '**On the archaeological list, land already assessed:** exempt if the required archaeological reports for all of the land were entered in the provincial register after January 1, 2011.',
      ],
    },
    { type: 'h2', text: 'Private developers and small systems' },
    { type: 'p', text: 'Some rules also reach private developers. New drinking water systems and plants are covered, and so are sewage plants, lagoons and some detention facilities that serve private homes. A property owner’s own septic system is not on these lists. It still needs its usual approvals.' },
    { type: 'h2', text: 'What to do before January 1' },
    {
      type: 'ul',
      items: [
        'Find the rated capacity in your current approval, permit or licence.',
        'Find the capacity used in your last completed environmental assessment.',
        'Work out the percentage increase from the greater comparison figure.',
        'List any work outside existing buildings or on undisturbed land.',
        'Look for archaeological reports already registered for the site.',
        'If a study is under way, decide whether to finish it or switch.',
      ],
    },
    { type: 'note', text: 'This article is general information, not legal or engineering advice for a specific project. Check the regulation text for the exact conditions.' },
  ],
  sources: [
    { label: 'O. Reg. 257/26, project lists and thresholds', url: REG_257 },
    { label: 'O. Reg. 258/26, steps and time limits', url: REG_258 },
    { label: 'O. Reg. 259/26, transition rules', url: REG_259 },
    { label: 'Environmental Registry decision notice', url: NOTICE },
  ],
};

export default post;
