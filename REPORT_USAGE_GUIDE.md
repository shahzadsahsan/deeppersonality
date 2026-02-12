# Report Generation System - Usage Guide

## Quick Start

The report generation system is fully integrated and automatic. When a user completes an assessment, the report is generated and stored.

### Viewing Reports

Users access their report at:
```
/assessment/{token}/report
```

The report page automatically:
1. Loads the generated report from the database
2. Displays crisis resources (if flagged)
3. Shows validity warnings (if needed)
4. Renders all 11 sections with proper formatting
5. Provides copy-to-clipboard for AI prompts

## Manual Report Generation

If you need to regenerate a report manually:

```typescript
import { generateReport } from '@/lib/report';
import { scoreAllConstructs } from '@/lib/scoring/engine';
import { checkValidity } from '@/lib/scoring/validity';

// Get responses and score them
const responses = getResponses(); // Your ItemResponse[]
const scores = scoreAllConstructs(responses);

// Check validity
const validity = checkValidity(responses, startTime, endTime);

// Generate complete report
const report = generateReport(scores, validity);

// Report now contains all sections
console.log(report.snapshot.title);
console.log(report.snapshot.content);
console.log(report.aiPrompts); // Array of 5-6 prompts
```

## Accessing Individual Sections

```typescript
import {
  generateSnapshot,
  generatePersonalityProfile,
  generateAttachmentProfile,
  // ... other sections
} from '@/lib/report';

// Generate just the snapshot
const snapshot = generateSnapshot(scores);
console.log(snapshot.content); // Markdown string

// Generate just personality profile
const personality = generatePersonalityProfile(scores);
```

## Summary Cards

Generate shareable summary cards:

```typescript
import { generateSummaryCards } from '@/lib/report';

const cards = generateSummaryCards(scores);

// Returns array of 6 cards:
// - How to Work With Me
// - How I Handle Stress
// - My Communication Style
// - My Emotional Triggers
// - What I Need When Upset
// - My Strengths

cards.forEach(card => {
  console.log(card.title);
  console.log(card.bullets); // Array of 6-10 strings
});
```

## Crisis Detection

Check for crisis flags:

```typescript
import { detectCrisis } from '@/lib/safety/crisis-detection';

const crisisDetection = detectCrisis(responses);

if (crisisDetection.flagged) {
  console.log(crisisDetection.severity); // 'low' | 'moderate' | 'high'
  console.log(crisisDetection.message); // Full crisis resources message
}
```

## Text Export

Generate plain text version (for PDF generation):

```typescript
import { generateReportText } from '@/lib/report';

const report = generateReport(scores, validity);
const textVersion = generateReportText(report);

// textVersion is a plain text string with all sections
// Ready for PDF conversion or download
```

## Helper Functions

### Narrative Selection

```typescript
import { selectNarrative, formatPercentile } from '@/lib/report';

// Select narrative based on percentile
const narrative = selectNarrative(percentile, {
  low: "You prefer practical approaches...",
  average: "You balance novelty with tradition...",
  high: "You crave new experiences..."
});

// Format percentile for display
const formatted = formatPercentile(85); // "85th percentile"
```

### Comparison Phrases

```typescript
import { getComparisonPhrase, getIntensityModifier } from '@/lib/report';

const comparison = getComparisonPhrase(85);
// Returns: "significantly higher than most people"

const intensity = getIntensityModifier(85);
// Returns: "extremely" or "very" or "quite" etc.
```

## Customization

### Adding a New Section

1. Create template file: `src/lib/report/templates/my-section.ts`

```typescript
import { AllScores, ReportSection } from '@/lib/types/assessment';
import { selectNarrative, formatPercentile } from '../narrative-builder';

export function generateMySection(scores: AllScores): ReportSection {
  const myScore = scores.someConstruct?.percentile ?? 50;

  const narrative = selectNarrative(myScore, {
    low: "Low score narrative...",
    average: "Average score narrative...",
    high: "High score narrative...",
  });

  const content = `
## Section Title

${narrative}

**Your Score**: ${formatPercentile(myScore)}

Additional content here...
`;

  return {
    title: 'My Section',
    content: content.trim(),
  };
}
```

2. Add to generator: `src/lib/report/generator.ts`

```typescript
import { generateMySection } from './templates/my-section';

export function generateReport(scores: AllScores, validity: ValidityReport) {
  const mySection = generateMySection(scores);

  return {
    // ... existing sections
    mySection,
  };
}
```

3. Update type: `src/lib/types/assessment.ts`

```typescript
export interface GeneratedReport {
  // ... existing sections
  mySection: ReportSection;
}
```

### Modifying Narratives

Edit the template files directly. For example, to change the high openness description:

**File:** `src/lib/report/templates/personality.ts`

```typescript
const narrative = selectNarrative(openness.percentile, {
  low: `Your custom low description...`,
  average: `Your custom average description...`,
  high: `Your NEW high description...`,
});
```

### Adding Pattern Detection

**File:** `src/lib/report/templates/blind-spots.ts`

Add to `identifyBlindSpots()`:

```typescript
// New pattern: High achievement + low self-compassion
if (
  scores.achievement?.percentile > 75 &&
  scores.selfCompassion?.percentile < 30
) {
  spots.push(`**You think you're "driven," but you're running yourself into the ground.**

You chase achievement without rest or self-kindness...`);
}
```

## Debugging

### Check Score Values

```typescript
const scores = scoreAllConstructs(responses);

// Log all construct scores
Object.entries(scores).forEach(([id, score]) => {
  console.log(`${score.name}: ${score.percentile}th percentile`);
});
```

### Validate Report Structure

```typescript
const report = generateReport(scores, validity);

// Check all sections exist
const sections = [
  'snapshot',
  'personality',
  'attachment',
  'emotionalLandscape',
  'communication',
  'coping',
  'values',
  'workEnvironment',
  'growthEdges',
  'blindSpots',
];

sections.forEach(section => {
  if (!report[section]) {
    console.error(`Missing section: ${section}`);
  }
});

// Check AI prompts
if (report.aiPrompts.length < 5) {
  console.warn(`Only ${report.aiPrompts.length} prompts generated`);
}
```

### Test Crisis Detection

```typescript
// Create test response with crisis flags
const testResponses: ItemResponse[] = [
  { itemId: 'crisis_item_1', value: 5, timestamp: Date.now() },
  { itemId: 'crisis_item_2', value: 5, timestamp: Date.now() },
  // ... more crisis-flagged items
];

const crisis = detectCrisis(testResponses);
console.log(crisis.flagged, crisis.severity);
```

## Performance

- Report generation: ~50-100ms
- No external API calls
- All processing server-side
- Cached in database after first generation

## Best Practices

1. **Always generate after scoring**: Don't display scores without generating report
2. **Store report in database**: Regeneration is fast but unnecessary
3. **Handle missing scores gracefully**: Use `?? 50` for fallback to average
4. **Test edge cases**: All high, all low, missing constructs
5. **Validate input**: Check scores exist before calling generators
6. **Monitor crisis flags**: Log when crisis detection triggers
7. **Review narratives**: Ensure score-driven text reads naturally

## Common Issues

### "Cannot read property 'percentile' of undefined"

**Cause:** Missing construct in scores object

**Fix:** Use optional chaining and defaults
```typescript
const score = scores.someConstruct?.percentile ?? 50;
```

### Empty report sections

**Cause:** Score thresholds not met for certain patterns

**Fix:** Add fallback narratives
```typescript
if (patterns.length === 0) {
  patterns.push('Default pattern description...');
}
```

### AI prompts not personalized enough

**Cause:** Generic prompt generation

**Fix:** Add more conditionals based on scores
```typescript
if (scores.perfectionism?.percentile > 80) {
  prompts.push('Specific prompt for high perfectionism...');
}
```

## Support

For questions or issues:
1. Check the report templates in `src/lib/report/templates/`
2. Review narrative-builder helpers in `src/lib/report/narrative-builder.ts`
3. Test with various score combinations
4. Validate crisis detection logic in `src/lib/safety/crisis-detection.ts`

## Version

**Current Version:** 1.0.0
**Last Updated:** January 2026
**Status:** Production Ready
