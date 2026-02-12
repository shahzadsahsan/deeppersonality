/**
 * PDF Document Component
 * Uses @react-pdf/renderer to generate a styled PDF report
 */

import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from '@react-pdf/renderer';
import { GeneratedReport } from '@/lib/types/assessment';

// Create styles
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 11,
    lineHeight: 1.6,
  },
  coverPage: {
    padding: 60,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverTitle: {
    fontSize: 32,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  coverSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  disclaimer: {
    fontSize: 9,
    color: '#666',
    textAlign: 'center',
    marginTop: 60,
    paddingHorizontal: 40,
    lineHeight: 1.4,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 12,
    marginTop: 20,
    color: '#1a1a1a',
  },
  sectionNumber: {
    fontSize: 14,
    color: '#3b82f6',
    marginBottom: 4,
  },
  heading2: {
    fontSize: 14,
    fontFamily: 'Helvetica-Bold',
    marginTop: 16,
    marginBottom: 8,
    color: '#1a1a1a',
  },
  heading3: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    marginTop: 12,
    marginBottom: 6,
    color: '#333',
  },
  paragraph: {
    marginBottom: 10,
    color: '#374151',
    lineHeight: 1.6,
  },
  bulletPoint: {
    marginLeft: 12,
    marginBottom: 6,
    flexDirection: 'row',
  },
  bullet: {
    width: 15,
    color: '#3b82f6',
  },
  bulletText: {
    flex: 1,
    color: '#374151',
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginVertical: 20,
  },
  pageNumber: {
    position: 'absolute',
    fontSize: 10,
    bottom: 20,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: '#999',
  },
  warningBox: {
    backgroundColor: '#fef3c7',
    padding: 12,
    borderRadius: 4,
    marginVertical: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  warningTitle: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 4,
    color: '#92400e',
  },
  warningText: {
    fontSize: 9,
    color: '#78350f',
    lineHeight: 1.5,
  },
  crisisBox: {
    backgroundColor: '#fee2e2',
    padding: 12,
    borderRadius: 4,
    marginVertical: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#dc2626',
  },
  crisisTitle: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 4,
    color: '#7f1d1d',
  },
  crisisText: {
    fontSize: 9,
    color: '#7f1d1d',
    lineHeight: 1.5,
  },
  promptBox: {
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 4,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  promptNumber: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 4,
    color: '#1f2937',
  },
  promptText: {
    fontSize: 9,
    color: '#4b5563',
    lineHeight: 1.5,
  },
});

interface PDFReportProps {
  report: GeneratedReport;
  name?: string;
  crisisDetection?: any;
  validityWarning?: boolean;
}

// Export the function that creates the PDF document
export function createPDFDocument(props: PDFReportProps) {
  const { report, name, crisisDetection, validityWarning } = props;
  // Helper to parse markdown-like content into PDF components
  const parseContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactElement[] = [];
    let key = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();

      if (!line) continue;

      // Heading 2 (##)
      if (line.startsWith('## ')) {
        elements.push(
          <Text key={key++} style={styles.heading2}>
            {line.replace('## ', '')}
          </Text>
        );
      }
      // Heading 3 (###)
      else if (line.startsWith('### ')) {
        elements.push(
          <Text key={key++} style={styles.heading3}>
            {line.replace('### ', '')}
          </Text>
        );
      }
      // Bullet point
      else if (line.startsWith('- ') || line.startsWith('* ')) {
        elements.push(
          <View key={key++} style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              {line.replace(/^[*-]\s/, '')}
            </Text>
          </View>
        );
      }
      // Horizontal rule
      else if (line === '---' || line === '***') {
        elements.push(<View key={key++} style={styles.divider} />);
      }
      // Regular paragraph
      else {
        // Remove bold markers for PDF (could enhance with styling later)
        const cleanText = line.replace(/\*\*/g, '');
        elements.push(
          <Text key={key++} style={styles.paragraph}>
            {cleanText}
          </Text>
        );
      }
    }

    return elements;
  };

  return (
    <Document>
      {/* Cover Page */}
      <Page size="A4" style={styles.coverPage}>
        <Text style={styles.coverTitle}>Your Personality Report</Text>
        {name && (
          <Text style={styles.coverSubtitle}>{name}</Text>
        )}
        <View style={{ marginTop: 20 }}>
          <Text style={{ fontSize: 12, color: '#666', textAlign: 'center' }}>
            Deep Personality Assessment
          </Text>
          <Text style={{ fontSize: 10, color: '#999', marginTop: 8, textAlign: 'center' }}>
            Generated: {new Date().toLocaleDateString()}
          </Text>
        </View>

        <View style={styles.disclaimer}>
          <Text style={{ fontFamily: 'Helvetica-Bold', marginBottom: 8 }}>
            Not Medical Advice
          </Text>
          <Text>
            This report is for self-understanding only. It does not replace professional
            assessment or therapy. If you're experiencing distress, please contact a
            licensed mental health professional.
          </Text>
        </View>
      </Page>

      {/* Crisis Resources (if flagged) */}
      {crisisDetection?.flagged && (
        <Page size="A4" style={styles.page}>
          <View style={styles.crisisBox}>
            <Text style={styles.crisisTitle}>⚠️ Crisis Resources Available</Text>
            <Text style={styles.crisisText}>{crisisDetection.message}</Text>
          </View>
        </Page>
      )}

      {/* Validity Warning (if applicable) */}
      {validityWarning && report.validityNote && (
        <Page size="A4" style={styles.page}>
          <View style={styles.warningBox}>
            <Text style={styles.warningTitle}>⚠️ Validity Note</Text>
            <Text style={styles.warningText}>{report.validityNote}</Text>
          </View>
        </Page>
      )}

      {/* Section 1: Snapshot */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 1</Text>
        <Text style={styles.sectionTitle}>{report.snapshot.title}</Text>
        {parseContent(report.snapshot.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 2: Personality Profile */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 2</Text>
        <Text style={styles.sectionTitle}>{report.personality.title}</Text>
        {parseContent(report.personality.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 3: Attachment & Relating */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 3</Text>
        <Text style={styles.sectionTitle}>{report.attachment.title}</Text>
        {parseContent(report.attachment.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 4: Emotional Landscape */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 4</Text>
        <Text style={styles.sectionTitle}>{report.emotionalLandscape.title}</Text>
        {parseContent(report.emotionalLandscape.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 5: Communication & Conflict */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 5</Text>
        <Text style={styles.sectionTitle}>{report.communication.title}</Text>
        {parseContent(report.communication.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 6: Coping Profile */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 6</Text>
        <Text style={styles.sectionTitle}>{report.coping.title}</Text>
        {parseContent(report.coping.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 7: Values & Character */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 7</Text>
        <Text style={styles.sectionTitle}>{report.values.title}</Text>
        {parseContent(report.values.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 8: Work & Environment */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 8</Text>
        <Text style={styles.sectionTitle}>{report.workEnvironment.title}</Text>
        {parseContent(report.workEnvironment.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 9: Growth Edges */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 9</Text>
        <Text style={styles.sectionTitle}>{report.growthEdges.title}</Text>
        {parseContent(report.growthEdges.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 10: Blind Spots */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 10</Text>
        <Text style={styles.sectionTitle}>{report.blindSpots.title}</Text>
        {parseContent(report.blindSpots.content)}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>

      {/* Section 11: Custom AI Prompts */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.sectionNumber}>Section 11</Text>
        <Text style={styles.sectionTitle}>Custom AI Prompts</Text>
        <Text style={styles.paragraph}>
          Pre-filled prompts for ChatGPT or Claude - copy and customize these for your needs.
        </Text>
        {report.aiPrompts.map((prompt, index) => (
          <View key={index} style={styles.promptBox}>
            <Text style={styles.promptNumber}>Prompt {index + 1}:</Text>
            <Text style={styles.promptText}>{prompt}</Text>
          </View>
        ))}
        <Text style={styles.pageNumber} render={({ pageNumber }) => `${pageNumber}`} fixed />
      </Page>
    </Document>
  );
}

// Keep the React component export for compatibility
export const PDFReport: React.FC<PDFReportProps> = (props) => {
  return createPDFDocument(props);
};
