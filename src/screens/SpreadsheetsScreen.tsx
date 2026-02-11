import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getDocuments, deleteDocument, Document, createDocument } from '../database/db';

export default function SpreadsheetsScreen({ navigation }: any) {
  const [spreadsheets, setSpreadsheets] = useState<Document[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadSpreadsheets();
    const unsubscribe = navigation.addListener('focus', () => {
      loadSpreadsheets();
    });
    return unsubscribe;
  }, [navigation]);

  const loadSpreadsheets = async () => {
    try {
      const docs = await getDocuments();
      const sheets = docs.filter((doc) => doc.type === 'spreadsheet');
      setSpreadsheets(sheets);
    } catch (error) {
      console.error('Error loading spreadsheets:', error);
      Alert.alert('Error', 'Failed to load spreadsheets');
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSpreadsheets();
    setRefreshing(false);
  };

  const handleCreateSpreadsheet = async () => {
    try {
      const newSheet = await createDocument('Untitled Spreadsheet', 'spreadsheet');
      navigation.navigate('SpreadsheetEditor', { documentId: newSheet.id });
    } catch (error) {
      console.error('Error creating spreadsheet:', error);
      Alert.alert('Error', 'Failed to create spreadsheet');
    }
  };

  const handleDeleteSpreadsheet = (id: string, title: string) => {
    Alert.alert(
      'Delete Spreadsheet',
      `Are you sure you want to delete "${title}"?`,
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              await deleteDocument(id);
              await loadSpreadsheets();
            } catch (error) {
              console.error('Error deleting spreadsheet:', error);
              Alert.alert('Error', 'Failed to delete spreadsheet');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  };

  const SpreadsheetCard = ({ doc }: { doc: Document }) => (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.cardContent}
        onPress={() => navigation.navigate('SpreadsheetEditor', { documentId: doc.id })}
      >
        <MaterialCommunityIcons name="table" size={32} color="#10b981" />
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {doc.title}
          </Text>
          <Text style={styles.cardDate}>{formatDate(doc.updatedAt)}</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteSpreadsheet(doc.id, doc.title)}
      >
        <MaterialCommunityIcons name="trash-can-outline" size={20} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={spreadsheets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SpreadsheetCard doc={item} />}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="table" size={64} color="#d1d5db" />
            <Text style={styles.emptyStateTitle}>No spreadsheets yet</Text>
            <Text style={styles.emptyStateText}>
              Create your first spreadsheet to get started
            </Text>
          </View>
        }
      />
      <TouchableOpacity style={styles.fab} onPress={handleCreateSpreadsheet}>
        <MaterialCommunityIcons name="plus" size={28} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardInfo: {
    marginLeft: 12,
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 12,
    color: '#9ca3af',
  },
  deleteButton: {
    padding: 8,
    marginLeft: 8,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginTop: 16,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 8,
  },
});
