// 2017 → 2027 Trust Services Criteria crosswalk (common criteria only).
// Source for the 2027 side: AICPA ASEC exposure draft, "Proposed 2027 SOC 2 Trust Services
// Criteria", dated October 27, 2026. The AICPA has not published an official crosswalk, so the
// links below are Ben's reading of where each 2017 criterion's intent landed. Summaries are
// paraphrased, not quoted.
//
// strength: 'direct'  = most of the 2017 criterion carries over into this 2027 criterion
//           'partial' = part of the 2017 criterion's intent is folded in here

export type Strength = 'direct' | 'partial';

export interface Old {
  id: string;
  series: string;
  name: string;
  to: { id: string; strength: Strength }[];
  note?: string;
}

export interface New {
  id: string;
  series: string;
  name: string;
  summary: string;
  ai: string[];
  isNew?: string;
}

export const OLD_SERIES: Record<string, string> = {
  CC1: 'Control environment',
  CC2: 'Information and communication',
  CC3: 'Risk assessment',
  CC4: 'Monitoring activities',
  CC5: 'Control activities',
  CC6: 'Logical and physical access',
  CC7: 'System operations',
  CC8: 'Change management',
  CC9: 'Risk mitigation',
};

export const NEW_SERIES: Record<string, string> = {
  CC1: 'Control environment',
  CC2: 'Information and communication',
  CC3: 'Risk assessment',
  CC4: 'Monitoring activities',
  CC5: 'Logical and physical asset protection',
  CC6: 'System operations',
  CC7: 'System development and change management',
  CC8: 'Vendor management',
};

const d = (id: string) => ({ id, strength: 'direct' as Strength });
const p = (id: string) => ({ id, strength: 'partial' as Strength });

export const OLD: Old[] = [
  { id: 'CC1.1', series: 'CC1', name: 'Commitment to integrity and ethical values', to: [d('CC1.1')] },
  { id: 'CC1.2', series: 'CC1', name: 'Board independence and oversight', to: [p('CC1.1')], note: 'Survives as the Objective Oversight point of focus under Integrity and Ethical Values.' },
  { id: 'CC1.3', series: 'CC1', name: 'Structures, reporting lines and authorities', to: [p('CC1.2'), p('CC2.2')], note: 'Roles and responsibilities now sit under competence and under communication.' },
  { id: 'CC1.4', series: 'CC1', name: 'Attracting, developing and retaining competent people', to: [d('CC1.2')] },
  { id: 'CC1.5', series: 'CC1', name: 'Accountability for internal control', to: [p('CC1.2')], note: 'Folded into Commitment to Competence as responsibility and accountability for policies and procedures.' },
  { id: 'CC2.1', series: 'CC2', name: 'Relevant, quality information', to: [d('CC2.1')] },
  { id: 'CC2.2', series: 'CC2', name: 'Internal communication', to: [d('CC2.2')] },
  { id: 'CC2.3', series: 'CC2', name: 'External communication', to: [p('CC2.2')], note: 'Internal and external communication now share one criterion.' },
  { id: 'CC3.1', series: 'CC3', name: 'Specifies suitable objectives', to: [d('CC3.1')] },
  { id: 'CC3.2', series: 'CC3', name: 'Identifies and analyzes risk', to: [d('CC3.2')] },
  { id: 'CC3.3', series: 'CC3', name: 'Considers the potential for fraud', to: [p('CC3.2')], note: 'Now the Fraud Risk Considerations point of focus.' },
  { id: 'CC3.4', series: 'CC3', name: 'Identifies and assesses significant changes', to: [p('CC3.3')], note: 'Change now drives recalibration of the risk management framework.' },
  { id: 'CC4.1', series: 'CC4', name: 'Ongoing and separate evaluations', to: [d('CC4.1')] },
  { id: 'CC4.2', series: 'CC4', name: 'Evaluates and communicates deficiencies', to: [d('CC4.1')] },
  { id: 'CC5.1', series: 'CC5', name: 'Selects and develops control activities', to: [p('CC3.2')], note: 'Control selection becomes risk treatment inside the risk program.' },
  { id: 'CC5.2', series: 'CC5', name: 'General controls over technology', to: [p('CC5.1'), p('CC6.1'), p('CC7.1')], note: 'No single home. Its ideas are spread across asset protection, operations and change management.' },
  { id: 'CC5.3', series: 'CC5', name: 'Deploys controls through policies and procedures', to: [p('CC2.1'), p('CC2.2')], note: 'Policies move into system documentation and communication.' },
  { id: 'CC6.1', series: 'CC6', name: 'Logical access security software and architecture', to: [d('CC5.1'), p('CC5.3'), p('CC5.5')], note: 'Asset inventory and encryption at rest are split out into their own criteria.' },
  { id: 'CC6.2', series: 'CC6', name: 'User registration and authorization', to: [d('CC5.1')] },
  { id: 'CC6.3', series: 'CC6', name: 'Role-based access, modification and removal', to: [d('CC5.1')] },
  { id: 'CC6.4', series: 'CC6', name: 'Physical access to facilities and assets', to: [d('CC5.2')] },
  { id: 'CC6.5', series: 'CC6', name: 'Discontinues protections on disposed assets', to: [p('CC5.3')] },
  { id: 'CC6.6', series: 'CC6', name: 'Protects against threats from outside system boundaries', to: [d('CC5.4')] },
  { id: 'CC6.7', series: 'CC6', name: 'Restricts transmission and movement of information', to: [p('CC5.4'), p('CC5.5')] },
  { id: 'CC6.8', series: 'CC6', name: 'Prevents or detects unauthorized or malicious software', to: [p('CC5.3')] },
  { id: 'CC7.1', series: 'CC7', name: 'Detects configuration changes and vulnerabilities', to: [d('CC5.6'), p('CC7.1')], note: 'Vulnerability management gets its own criterion; baseline configuration monitoring moves to change management.' },
  { id: 'CC7.2', series: 'CC7', name: 'Monitors system components for anomalies', to: [d('CC6.1')] },
  { id: 'CC7.3', series: 'CC7', name: 'Evaluates security events', to: [p('CC6.1'), p('CC6.2')] },
  { id: 'CC7.4', series: 'CC7', name: 'Responds to security incidents', to: [d('CC6.2')] },
  { id: 'CC7.5', series: 'CC7', name: 'Recovers from security incidents', to: [p('CC6.2')], note: 'Recovery is now part of the incident response program.' },
  { id: 'CC8.1', series: 'CC8', name: 'Change management', to: [d('CC7.1'), d('CC7.2'), d('CC7.3')], note: 'One criterion becomes three: infrastructure, acquired software and internally developed software.' },
  { id: 'CC9.1', series: 'CC9', name: 'Mitigates risk from business disruption', to: [p('CC3.2')], note: 'The closest home is risk treatment. The draft has no criterion dedicated to business disruption.' },
  { id: 'CC9.2', series: 'CC9', name: 'Vendor and business partner risk', to: [d('CC8.1')], note: 'Promoted from the tail of risk mitigation to a series of its own.' },
];

export const NEW: New[] = [
  { id: 'CC1.1', series: 'CC1', name: 'Integrity and Ethical Values', summary: 'Establishes, communicates and enforces standards of conduct, with objective oversight from those charged with governance.', ai: [] },
  { id: 'CC1.2', series: 'CC1', name: 'Commitment to Competence', summary: 'Hiring, onboarding and continuing education keep the people who support the system competent for their roles.', ai: ['Considers Changes in Technologies: competency training accounts for emerging technologies such as AI.'] },
  { id: 'CC2.1', series: 'CC2', name: 'System Documentation', summary: 'Maintains documented policies, defined system components and identified data to support internal control.', ai: [] },
  { id: 'CC2.2', series: 'CC2', name: 'Communication of Policies, System Components, and Responsibilities', summary: 'Communicates policies, system components and role-based responsibilities to internal and external parties.', ai: ['Communication of Emerging Technology Operational Considerations: people who operate AI components are told how they work.', 'User Awareness of AI-Generated Outputs: users know when output came from AI and when a human has validated it.'] },
  { id: 'CC3.1', series: 'CC3', name: 'Establish and Structure the Risk Management Program', summary: 'Sets up a risk management program scoped to the system, its objectives and its risk tolerance.', ai: [], isNew: 'Recast around a risk management program.' },
  { id: 'CC3.2', series: 'CC3', name: 'Execute the Risk Management Program', summary: 'Identifies, assesses and categorizes threats, selects responses and maintains risk treatment plans.', ai: ['Risk Identification: AI-driven insights listed as a source for identifying risk.', 'AI Risk Considerations: training data manipulation, adversarial inputs, model misuse, bias, prompt manipulation and data poisoning.'], isNew: 'Recast around a risk management program.' },
  { id: 'CC3.3', series: 'CC3', name: 'Monitor and Improve the Risk Management Program', summary: 'Monitors how well the risk program works and improves it using internal and external feedback.', ai: ['Risk Management Framework: recalibrated for model drift, lack of explainability and inadequate validation data.'], isNew: 'Recast around a risk management program.' },
  { id: 'CC4.1', series: 'CC4', name: 'Monitoring and Communication of Deficiencies', summary: 'Monitors control effectiveness, reports deficiencies to management and governance, and corrects them promptly.', ai: [] },
  { id: 'CC5.1', series: 'CC5', name: 'Logical Access Over System Resources', summary: 'Access is authorized before it is granted, reviewed, segregated and removed when no longer needed.', ai: ['Uses Access Control Structures: access risks from AI agents are considered.', 'Reviews Access Roles and Rules: AI and other technology accounts that do not need access are caught.'] },
  { id: 'CC5.2', series: 'CC5', name: 'Data Center and Facility Management', summary: 'Restricts and monitors physical access to data centers and facilities that hold protected assets.', ai: [] },
  { id: 'CC5.3', series: 'CC5', name: 'Management of Information Technology Devices and Software', summary: 'Identifies, monitors and protects devices, and keeps unauthorized or malicious software out.', ai: ['Restricts Unsanctioned Technology Use: unsanctioned AI platforms are detected and remediated.', 'Detects Unauthorized Software: unauthorized AI tools and models are detected and remediated.'], isNew: 'New standalone criterion.' },
  { id: 'CC5.4', series: 'CC5', name: 'Network Integrity and Boundary Protection', summary: 'Perimeter and network defenses prevent and detect unauthorized access and data loss.', ai: [] },
  { id: 'CC5.5', series: 'CC5', name: 'Encryption of Data', summary: 'Encrypts sensitive data in transit and at rest, and protects the keys.', ai: [], isNew: 'New standalone criterion.' },
  { id: 'CC5.6', series: 'CC5', name: 'Vulnerability Identification and Management', summary: 'Detects and remediates vulnerabilities on time under a vulnerability management program.', ai: ['Conducts Vulnerability Scans: traditional and AI-enabled scanning techniques.', 'Mitigation of Attacks on AI Platforms: prompt injection, jailbreak chaining and data poisoning.'], isNew: 'New standalone criterion.' },
  { id: 'CC6.1', series: 'CC6', name: 'Monitoring and Operation of System Components', summary: 'Monitors system components for anomalies and decides whether they point to an incident.', ai: ['Designs Detection Measures: includes malicious prompts designed to disrupt or exploit AI systems.', 'Monitoring AI Components: drift, degradation, bias amplification and unexpected outputs.', 'Detection of Anomalous Model Behavior or Outputs: deviations are evaluated for security and misuse.'] },
  { id: 'CC6.2', series: 'CC6', name: 'Incident Response Programs', summary: 'A defined program to understand, contain, remediate, communicate and recover from incidents.', ai: [] },
  { id: 'CC7.1', series: 'CC7', name: 'Infrastructure Development & Change Management', summary: 'Changes to operating systems, servers, storage, network and endpoints are authorized, tested and approved.', ai: ['Manages Patch and Vulnerability Changes: informed by traditional or AI-enabled techniques.'], isNew: 'Split out of the single 2017 change criterion.' },
  { id: 'CC7.2', series: 'CC7', name: 'Acquired Software Development & Change Management', summary: 'Changes to acquired software are authorized, tested and approved before implementation.', ai: ['Changes to Data Affecting AI Components: training data, fine-tuning sets and learning objectives are controlled.', 'Detection of Vulnerabilities and Adversarial Inputs: prompt injection, model reverse engineering and training data extraction.'], isNew: 'Split out of the single 2017 change criterion.' },
  { id: 'CC7.3', series: 'CC7', name: 'Internally Developed Software Development & Change Management', summary: 'Changes to internally developed applications are authorized, tested and approved before implementation.', ai: ['Changes to Data Affecting AI Components: training data, fine-tuning sets and learning objectives are controlled.', 'Detection of Vulnerabilities and Adversarial Inputs: prompt injection, model reverse engineering and training data extraction.'], isNew: 'Split out of the single 2017 change criterion.' },
  { id: 'CC8.1', series: 'CC8', name: 'Vendor Management', summary: 'Assesses and manages the risks that come with vendors and business partners.', ai: ['Evaluation of Third-Party Components: AI models are evaluated before use and as they are updated.'] },
];

// AI points of focus outside the common criteria, for the "where AI lands" strip.
export const AI_OTHER = [
  { id: 'A1.1', name: 'Capacity Management', category: 'Availability', ai: ['Protects Against Resource Exhaustion: excessive API calls or AI prompts.'] },
  { id: 'PI1.1', name: 'System Information', category: 'Processing Integrity', ai: ['AI and Machine Learning in System Inputs: data quality, lineage and provenance.'] },
  { id: 'PI1.3', name: 'System Processing Controls', category: 'Processing Integrity', ai: ['AI and Machine Learning in System Processing: pre-deployment validation, bias testing and revalidation.'] },
  { id: 'PI1.4', name: 'Data Output Controls', category: 'Processing Integrity', ai: ['AI and Machine Learning in System Output: output monitoring, drift detection and human review.'] },
  { id: 'P4.1', name: 'Use of Personal Information', category: 'Privacy', ai: ['Protects Personal Data in AI Systems: personal information is not improperly retained or exposed by models.'] },
];
