import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  RefreshControl,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getDocuments, getFiles, Document, File } from '../database/db';
import { useTheme } from '../context/ThemeContext';
import { useTranslation } from '../hooks/useTranslation';

export default function DashboardScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const docs = await getDocuments();
      const filesList = await getFiles();
      setDocuments(docs);
      setFiles(filesList);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  };

  const DocumentCard = ({ doc }: { doc: Document }) => (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.cardHeader}>
        <MaterialCommunityIcons
          name={doc.type === 'document' ? 'file-document' : 'table'}
          size={24}
          color={doc.type === 'document' ? colors.primary : colors.secondary}
        />
        <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>
          {doc.title}
        </Text>
      </View>
      <Text style={[styles.cardDate, { color: colors.textSecondary }]}>
        {formatDate(doc.updatedAt)}
      </Text>
    </TouchableOpacity>
  );

  const FileCard = ({ file }: { file: File }) => (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={styles.cardHeader}>
        <MaterialCommunityIcons name="file" size={24} color={colors.accent} />
        <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>
          {file.fileName}
        </Text>
      </View>
      <Text style={[styles.cardDate, { color: colors.textSecondary }]}>
        {formatDate(file.createdAt)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>{t('welcome')}</Text>
        <Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>
          {t('subtitle')}
        </Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActionsContainer}>
        <TouchableOpacity
          style={[styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <MaterialCommunityIcons name="file-document-plus" size={32} color={colors.primary} />
          <Text style={[styles.quickActionText, { color: colors.text }]}>
            {t('newDocument')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <MaterialCommunityIcons name="table-plus" size={32} color={colors.secondary} />
          <Text style={[styles.quickActionText, { color: colors.text }]}>
            {t('newSpreadsheet')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickAction, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <MaterialCommunityIcons name="cloud-upload" size={32} color={colors.accent} />
          <Text style={[styles.quickActionText, { color: colors.text }]}>
            {t('uploadFile')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recent Documents */}
      {documents.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('recentDocuments')}
          </Text>
          <FlatList
            scrollEnabled={false}
            data={documents.slice(0, 3)}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <DocumentCard doc={item} />}
          />
        </View>
      )}

      {/* Recent Files */}
      {files.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            {t('recentFiles')}
          </Text>
          <FlatList
            scrollEnabled={false}
            data={files.slice(0, 3)}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <FileCard file={item} />}
          />
        </View>
      )}

      {/* Empty State */}
      {documents.length === 0 && files.length === 0 && (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="inbox-multiple" size={64} color={colors.border} />
          <Text style={[styles.emptyStateTitle, { color: colors.text }]}>
            {t('noDocumentsYet')}
          </Text>
          <Text style={[styles.emptyStateText, { color: colors.textSecondary }]}>
            {t('createFirstDocument')}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  quickAction: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 12,
    flex: 1,
  },
  cardDate: {
    fontSize: 12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
  },
  emptyStateText: {
    fontSize: 14,
    marginTop: 8,
  },
});
