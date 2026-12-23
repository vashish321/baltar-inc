// The status update. To move the project on, change CURRENT and the date in ../posts/sbr-detailed-design.js,
// then rewrite NOW and NEXT. The one-page PDF in public/baltar-engineering is a separate file and needs updating too.
export const CURRENT = 3; // position in STAGES, counting from 0

export const CYCLE = [
  ['Fill', 'Wastewater flows in and mixes with the bacteria left from the last batch. The tank takes up peaks in flow as it fills.'],
  ['React', 'Blowers push air through the grid on the floor. The bacteria finish breaking down the waste.'],
  ['Settle', 'Air and mixing stop. With no flow in or out to disturb it, the solids sink and clear water is left on top.'],
  ['Decant', 'A floating decanter draws off the clear water from just below the surface and follows the level down.'],
  ['Idle', 'The tank waits for its next batch. Extra solids can be removed here before it fills again.'],
];

export const STAGES = [
  ['Design basis', 'Collect flow records, test results and the limits the treated water must meet.'],
  ['Process design', 'Set the cycle, the number of tanks, the water depths and the air supply.'],
  ['Approvals', 'Prepare the design report and apply for the permits to build and operate.'],
  ['Detailed design', 'Draw the piping and instruments, lay out the equipment, and write the control narrative.'],
  ['Submittals', 'Send equipment packages to the reviewing engineer, answer comments and revise.'],
  ['Fabrication', 'Order long-lead equipment, build it, and test it in the shop.'],
  ['Installation', 'Set the equipment, connect pipe and power, and check every signal.'],
  ['Start-up', 'Run on clean water, seed the bacteria, tune the cycle and train the operators.'],
];

export const NOW = [
  ['Piping and instrument diagrams', 'Every valve, pump and sensor gets a tag, and the same tag appears on every other document.'],
  ['General arrangement drawings', 'These show how the decanter, air grid and pipes fit in the tank, and leave room to service them.'],
  ['Control narrative', 'This says in plain words what the plant does in each step, at normal flow, at peak flow and when power fails.'],
];

export const NEXT = [
  ['Cross-check the set', 'Each tag has to match on the diagram, the instrument list, the control narrative and the data sheets.'],
  ['Package the long-lead items first', 'Blowers, decanters and control panels go out for review early, because everything else waits on them.'],
  ['Answer the first round of comments', 'One tracker holds every comment, the reply and the revision that fixed it.'],
];

export const SETBACKS = [
  ['Thin or old flow data', 'A plant sized on a few samples may not suit a wet spring. New sampling at this point can reopen the tank size.', 'Design basis'],
  ['An incomplete approval application', 'In Ontario, the ministry can return an incomplete application, and the process starts again.', 'Approvals'],
  ['A cycle that ignores peak flow', 'If the tank is still settling when a storm arrives, the water needs somewhere to go. That may mean a second tank or a shorter cycle.', 'Process design'],
  ['No storage after the tank', 'An SBR releases water in batches. Filters or disinfection downstream may need a balancing tank to even it out.', 'Process design'],
  ['Solids carried out with the clear water', 'Some decanter designs can pull floating or settled solids out with the treated water.', 'Detailed design'],
  ['Blocked air diffusers', 'Some aeration equipment can plug during the steps when the air is off.', 'Detailed design'],
  ['Late changes to one document', 'Moving one valve can touch five documents. If only one is revised, the mistake shows up on site.', 'Submittals'],
];

export const SOURCES = [
  ['U.S. EPA, Wastewater Technology Fact Sheet: Sequencing Batch Reactors (PDF)', 'https://www.epa.gov/system/files/documents/2022-10/sequencing-batch-reactors-factsheet.pdf'],
  ['Ontario, Guide to applying for an environmental compliance approval', 'https://www.ontario.ca/document/guide-applying-environmental-compliance-approval'],
];
