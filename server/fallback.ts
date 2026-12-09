/**
 * Deterministic rule-based fallback triage engine used when upstream Gemini AI
 * is unavailable and `fallbackOnError` is enabled.
 *
 * Uses a concise ordered decision table so life-safety electrical hazards take
 * strict priority over drainage, sanitation, and road defaults, and clearly
 * notes that deterministic fallback rules were applied.
 */
import { EMERGENCY_REMINDER } from './config.ts';
import { normalizeTriageResult, type TriageResult } from './parsing.ts';

export interface FallbackInput {
  notes?: string;
  parts?: Array<{ text?: string }>;
}

interface FallbackRule {
  pattern: RegExp;
  template: Record<string, unknown>;
}

const FALLBACK_RULES: readonly FallbackRule[] = [
  {
    pattern: /wire|spark|electr|shock|transformer|pole|bijli|current/i,
    template: {
      is_valid_civic_issue: true,
      category: 'Electrical',
      sub_category: 'Exposed Electrical Utility Hazard',
      severity: 93,
      tier: 'CRITICAL',
      confidence: 78,
      department: 'Municipal Electricity Board',
      SLA: '2 – 4 Hours (Emergency)',
      root_cause: 'Reported electrical line or feeder fault requiring urgent isolation.',
      safety_risks: [
        `Immediate electrocution and fire hazard. ${EMERGENCY_REMINDER}`,
        'Risk to pedestrians, cyclists, and wet-surface areas nearby.',
      ],
      recommended_fix: 'Isolate feeder circuit immediately and dispatch lineman emergency team.',
      resources: ['Emergency Lineman Team', 'Insulated Boom Truck', 'Immediate Dispatch'],
      estimated_cost_inr: 22000,
      affected_people_estimate: 520,
      score_factors: 'Deterministic Fallback (AI unavailable) • Live Electrical Safety Priority',
      linked_hazards: ['Fire risk'],
    },
  },
  {
    pattern: /water|flood|drain|sewer|manhole|paani|naala/i,
    template: {
      is_valid_civic_issue: true,
      category: 'Drainage',
      sub_category: 'Stormwater / Drainage Overflow',
      severity: 82,
      tier: 'HIGH',
      confidence: 76,
      department: 'Water Supply & Sewerage Board',
      SLA: '12 – 24 Hours',
      root_cause: 'Blocked stormwater drain or sewer overflow reported by citizen.',
      safety_risks: [
        'Hidden manhole and hydroplaning risk for commuters.',
        'Vector-borne disease and contamination risk if stagnant.',
      ],
      recommended_fix: 'Deploy suction tanker and desilt storm drain grating.',
      resources: ['Desilting Suction Tanker', 'Drainage Maintenance Crew', 'Within 24 Hours'],
      estimated_cost_inr: 16500,
      affected_people_estimate: 410,
      score_factors: 'Deterministic Fallback (AI unavailable) • Drainage & Public Health Priority',
      linked_hazards: ['Submerged road surface'],
    },
  },
  {
    pattern: /garbage|trash|waste|dump|kachra|sanitation|smell/i,
    template: {
      is_valid_civic_issue: true,
      category: 'Sanitation',
      sub_category: 'Solid Waste Accumulation',
      severity: 72,
      tier: 'HIGH',
      confidence: 75,
      department: 'Municipal Sanitation Wing',
      SLA: '24 – 48 Hours',
      root_cause: 'Uncollected municipal solid waste requiring compactor clearance.',
      safety_risks: [
        'Hygiene and vector-borne health risk to nearby residents.',
        'Footpath obstruction for pedestrians.',
      ],
      recommended_fix: 'Schedule waste compactor clearance and lime disinfection.',
      resources: ['Waste Compactor Truck', 'Sanitation Clearance Squad', 'Next Morning Shift'],
      estimated_cost_inr: 9500,
      affected_people_estimate: 280,
      score_factors: 'Deterministic Fallback (AI unavailable) • Sanitation & Hygiene Priority',
      linked_hazards: [],
    },
  },
];

const DEFAULT_ROAD_TEMPLATE: Record<string, unknown> = {
  is_valid_civic_issue: true,
  category: 'Road',
  sub_category: 'Road Surface / Infrastructure Hazard',
  severity: 80,
  tier: 'HIGH',
  confidence: 75,
  department: 'Public Works Department (PWD)',
  SLA: '24 – 48 Hours',
  root_cause: 'Reported pavement or road infrastructure defect requiring inspection.',
  safety_risks: [
    'Vehicle suspension damage and two-wheeler skidding hazard.',
    'Traffic bottleneck near reported locality.',
  ],
  recommended_fix: 'Barricade hazard zone and dispatch PWD asphalt patching crew.',
  resources: ['PWD Road Crew', 'Cold-Mix Asphalt Unit', 'Within 24–48 Hours'],
  estimated_cost_inr: 15000,
  affected_people_estimate: 350,
  score_factors: 'Deterministic Fallback (AI unavailable) • Road Commuter Exposure',
  linked_hazards: [],
};

/**
 * Classifies a citizen report deterministically when AI triage is unavailable.
 */
export function buildRuleBasedFallbackTriage(input: FallbackInput): TriageResult {
  const combined = [
    input.notes ?? '',
    ...(Array.isArray(input.parts) ? input.parts.map((p) => p?.text ?? '') : []),
  ]
    .join(' ')
    .toLowerCase();

  for (const rule of FALLBACK_RULES) {
    if (rule.pattern.test(combined)) {
      return normalizeTriageResult(rule.template);
    }
  }
  return normalizeTriageResult(DEFAULT_ROAD_TEMPLATE);
}
