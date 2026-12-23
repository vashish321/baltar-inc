// The status update. To move the project on, change CURRENT and the date in ../posts/sbr-detailed-design.js,
// then rewrite NOW and NEXT. The one-page PDF in public/baltar-engineering is a separate file and needs updating too.
export const CURRENT = 2; // position in STAGES, counting from 0

export const CYCLE = [
  ['Fill', 'Wastewater flows in and mixes with the bacteria left from the last batch. The tank takes up peaks in flow as it fills.'],
  ['React', 'Blowers push air through the grid on the floor. The bacteria finish breaking down the waste.'],
  ['Settle', 'Air and mixing stop. With no flow in or out to disturb it, the solids sink and clear water is left on top.'],
  ['Decant', 'A floating decanter draws off the clear water from just below the surface and follows the level down.'],
  ['Idle', 'The tank waits for its next batch. Extra solids can be removed here before it fills again.'],
];

// Everything below comes from the public documents in SOURCES. Keep it that way:
// nothing from an employer's or a client's files belongs on this page.
export const STAGES = [
  ['Pre-design', 'Compare the options, study the soil and the site, and complete an environmental assessment if one is needed.'],
  ['Preliminary design', 'Set out the design flows, the limits for the treated water, a first cost estimate and a schedule.'],
  ['Detailed design', 'Prepare the design brief, the final drawings and the specifications.'],
  ['Approvals', 'Apply for the environmental compliance approval and the construction permits.'],
  ['Construction', 'Build the tanks, then install the equipment and controls.'],
  ['Start-up', 'Train the operators on site and bring the plant into service.'],
];

export const NOW = [
  ['Design brief', 'This records what the plant must treat and why each part is the size it is.'],
  ['Final drawings', 'The set covers structural, civil, mechanical, electrical and control work.'],
  ['Specifications', 'These describe the process, the materials, the equipment and how it all gets built.'],
];

export const NEXT = [
  ['Final cost estimate', 'With the drawings finished, the early estimate can be replaced with a firmer one.'],
  ['Approval application', 'The ministry needs a complete package, including the agreed limits for the treated water.'],
  ['Operation and maintenance plan', 'The operators’ needs are written down before construction, while changes are still cheap.'],
];

export const SETBACKS = [
  ['Guessing what is in the wastewater', 'Flow, strength and temperature decide the size of the tank. Measure them first.', 'Pre-design'],
  ['Only one tank', 'With two tanks, the plant can keep treating wastewater while one is down for repairs.', 'Preliminary design'],
  ['No storage after the tank', 'An SBR releases water in batches. Filters or disinfection downstream may need a balancing tank.', 'Preliminary design'],
  ['Grit and debris reaching the tank', 'An SBR usually has no settling tank ahead of it, so screens and grit removal have to do that work.', 'Preliminary design'],
  ['Solids leaving with the clear water', 'Some decanter designs can draw out floating or settled solids.', 'Detailed design'],
  ['Blocked air diffusers', 'Some diffusers can plug during the steps when the air is off.', 'Detailed design'],
  ['An incomplete application', 'The ministry expects a complete application, so missing documents cost time.', 'Approvals'],
];

export const SOURCES = [
  ['Ontario, Design Guidelines for Sewage Works', 'https://www.ontario.ca/document/design-guidelines-sewage-works-0'],
  ['Ontario, Guide to applying for an environmental compliance approval', 'https://www.ontario.ca/document/guide-applying-environmental-compliance-approval'],
  ['U.S. EPA, Sequencing Batch Reactors fact sheet (PDF)', 'https://www.epa.gov/system/files/documents/2022-10/sequencing-batch-reactors-factsheet.pdf'],
  ['NEIWPCC, Sequencing Batch Reactor Design and Operational Considerations', 'https://payments.neiwpcc.org/product/sequencing-batch-reactor-design-and-operational-considerations/'],
];
