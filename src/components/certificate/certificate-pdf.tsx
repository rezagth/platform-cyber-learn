import { Document, Page, Text, View, StyleSheet, Image, Font } from '@react-pdf/renderer'

// Register a font (optional, using standard fonts for now)
// Font.register({ family: 'Inter', src: '...' });

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#ffffff',
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
    border: '10px solid #1e293b', // Slate-800
  },
  borderInner: {
    width: '100%',
    height: '100%',
    border: '2px solid #cbd5e1', // Slate-300
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 36,
    marginBottom: 20,
    color: '#1e293b',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 30,
    color: '#64748b',
  },
  recipient: {
    fontSize: 32,
    marginBottom: 10,
    color: '#0f172a',
    fontWeight: 'bold',
    textDecoration: 'underline',
  },
  text: {
    fontSize: 14,
    marginBottom: 10,
    color: '#334155',
    textAlign: 'center',
  },
  courseTitle: {
    fontSize: 24,
    marginBottom: 30,
    color: '#2563eb', // Blue-600
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  signature: {
    borderTop: '1px solid #000',
    paddingTop: 10,
    width: 200,
    textAlign: 'center',
    fontSize: 12,
  },
  date: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 20,
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 20,
    backgroundColor: '#2563eb',
    borderRadius: 10,
  }
})

interface CertificateProps {
  userName: string
  courseTitle: string
  completionDate: Date
  organizationName?: string
}

export const CertificatePDF = ({ userName, courseTitle, completionDate, organizationName }: CertificateProps) => (
  <Document>
    <Page size="A4" orientation="landscape" style={styles.page}>
      <View style={styles.borderInner}>
        {/* Logo Placeholder */}
        <View style={styles.logo} />
        
        <Text style={styles.header}>Certificat d'Accomplissement</Text>
        
        <Text style={styles.subtitle}>Ce certificat est décerné à</Text>
        
        <Text style={styles.recipient}>{userName}</Text>
        
        <Text style={styles.text}>Pour avoir complété avec succès la formation</Text>
        
        <Text style={styles.courseTitle}>{courseTitle}</Text>
        
        {organizationName && (
          <Text style={styles.text}>Organisé par {organizationName}</Text>
        )}

        <Text style={styles.date}>Délivré le {completionDate.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}</Text>

        <View style={styles.footer}>
          <View style={styles.signature}>
            <Text>Directeur Pédagogique</Text>
          </View>
          <View style={styles.signature}>
            <Text>Responsable Sécurité</Text>
          </View>
        </View>
      </View>
    </Page>
  </Document>
)
