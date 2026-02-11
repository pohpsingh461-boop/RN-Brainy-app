import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  FlatList,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getDocument, getSpreadsheetData, updateSpreadsheetCell, Document, SpreadsheetCell } from '../database/db';

const COLUMNS = 5;
const ROWS = 10;
const COLUMN_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function SpreadsheetEditorScreen({ route, navigation }: any) {
  const { documentId } = route.params;
  const [document, setDocument] = useState<Document | null>(null);
  const [title, setTitle] = useState('');
  const [cellData, setCellData] = useState<Map<string, SpreadsheetCell>>(new Map());
  const [selectedCell, setSelectedCell] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDocument();
  }, [documentId]);

  const loadDocument = async () => {
    try {
      setLoading(true);
      const doc = await getDocument(documentId);
      if (doc) {
        setDocument(doc);
        setTitle(doc.title);
        const data = await getSpreadsheetData(documentId);
        const map = new Map<string, SpreadsheetCell>();
        data.forEach((cell) => {
          const key = `${cell.rowIndex}-${cell.columnIndex}`;
          map.set(key, cell);
        });
        setCellData(map);
      }
    } catch (error) {
      console.error('Error loading document:', error);
      Alert.alert('Error', 'Failed to load spreadsheet');
    } finally {
      setLoading(false);
    }
  };

  const getCellKey = (rowIndex: number, columnIndex: number) => `${rowIndex}-${columnIndex}`;
  const getCellValue = (rowIndex: number, columnIndex: number) => {
    const key = getCellKey(rowIndex, columnIndex);
    return cellData.get(key)?.value || '';
  };

  const handleCellChange = async (rowIndex: number, columnIndex: number, value: string) => {
    const key = getCellKey(rowIndex, columnIndex);
    try {
      await updateSpreadsheetCell(documentId, rowIndex, columnIndex, value);
      const newData = new Map(cellData);
      newData.set(key, {
        id: key,
        documentId,
        rowIndex,
        columnIndex,
        value,
      });
      setCellData(newData);
    } catch (error) {
      console.error('Error updating cell:', error);
      Alert.alert('Error', 'Failed to update cell');
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="chevron-left" size={28} color="#10b981" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Spreadsheet</Text>
        <TouchableOpacity>
          <MaterialCommunityIcons name="check" size={28} color="#10b981" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TextInput
          style={styles.titleInput}
          placeholder="Spreadsheet Title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#9ca3af"
        />

        <View style={styles.toolbar}>
          <TouchableOpacity style={styles.toolbarButton}>
            <MaterialCommunityIcons name="plus" size={20} color="#6b7280" />
            <Text style={styles.toolbarButtonText}>Add Row</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolbarButton}>
            <MaterialCommunityIcons name="plus" size={20} color="#6b7280" />
            <Text style={styles.toolbarButtonText}>Add Col</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.table}>
            {/* Header Row */}
            <View style={styles.tableRow}>
              <View style={[styles.cell, styles.headerCell]}>
                <Text style={styles.cellText}></Text>
              </View>
              {Array.from({ length: COLUMNS }).map((_, colIndex) => (
                <View key={colIndex} style={[styles.cell, styles.headerCell]}>
                  <Text style={styles.cellText}>{COLUMN_LETTERS[colIndex]}</Text>
                </View>
              ))}
            </View>

            {/* Data Rows */}
            {Array.from({ length: ROWS }).map((_, rowIndex) => (
              <View key={rowIndex} style={styles.tableRow}>
                <View style={[styles.cell, styles.headerCell]}>
                  <Text style={styles.cellText}>{rowIndex + 1}</Text>
                </View>
                {Array.from({ length: COLUMNS }).map((_, colIndex) => {
                  const cellKey = getCellKey(rowIndex, colIndex);
                  const isSelected = selectedCell === cellKey;

                  return (
                    <TextInput
                      key={cellKey}
                      style={[
                        styles.cell,
                        isSelected && styles.selectedCell,
                      ]}
                      value={getCellValue(rowIndex, colIndex)}
                      onChangeText={(value) => handleCellChange(rowIndex, colIndex, value)}
                      onFocus={() => setSelectedCell(cellKey)}
                      placeholder=""
                      placeholderTextColor="#d1d5db"
                    />
                  );
                })}
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Cells: {ROWS * COLUMNS} • Filled: {cellData.size}
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
    paddingVertical: 8,
  },
  toolbar: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 8,
    marginBottom: 16,
  },
  toolbarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 4,
  },
  toolbarButtonText: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 4,
  },
  table: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
  },
  cell: {
    width: 60,
    height: 40,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  headerCell: {
    backgroundColor: '#f3f4f6',
  },
  selectedCell: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
  },
  cellText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    textAlign: 'center',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  footerText: {
    fontSize: 12,
    color: '#6b7280',
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 20,
  },
});
