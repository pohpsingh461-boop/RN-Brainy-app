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
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { getDocument, updateDocument, Document } from '../database/db';

export default function DocumentEditorScreen({ route, navigation }: any) {
  const { documentId } = route.params;
  const [document, setDocument] = useState<Document | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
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
        setContent(doc.content);
      }
    } catch (error) {
      console.error('Error loading document:', error);
      Alert.alert('Error', 'Failed to load document');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a document title');
      return;
    }

    try {
      setSaving(true);
      await updateDocument(documentId, title, content);
      Alert.alert('Success', 'Document saved successfully');
      navigation.goBack();
    } catch (error) {
      console.error('Error saving document:', error);
      Alert.alert('Error', 'Failed to save document');
    } finally {
      setSaving(false);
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
          <MaterialCommunityIcons name="chevron-left" size={28} color="#3b82f6" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Document</Text>
        <TouchableOpacity onPress={handleSave} disabled={saving}>
          <MaterialCommunityIcons
            name="check"
            size={28}
            color={saving ? '#d1d5db' : '#3b82f6'}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TextInput
          style={styles.titleInput}
          placeholder="Document Title"
          value={title}
          onChangeText={setTitle}
          placeholderTextColor="#9ca3af"
        />

        <View style={styles.toolbar}>
          <TouchableOpacity style={styles.toolbarButton}>
            <MaterialCommunityIcons name="format-bold" size={20} color="#6b7280" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolbarButton}>
            <MaterialCommunityIcons name="format-italic" size={20} color="#6b7280" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolbarButton}>
            <MaterialCommunityIcons name="format-underline" size={20} color="#6b7280" />
          </TouchableOpacity>
          <View style={styles.toolbarDivider} />
          <TouchableOpacity style={styles.toolbarButton}>
            <MaterialCommunityIcons name="format-list-bulleted" size={20} color="#6b7280" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolbarButton}>
            <MaterialCommunityIcons name="format-list-numbered" size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.contentInput}
          placeholder="Start typing your document..."
          value={content}
          onChangeText={setContent}
          multiline
          placeholderTextColor="#9ca3af"
          textAlignVertical="top"
        />
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Words: {content.split(/\s+/).filter((w) => w).length} • Characters: {content.length}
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
    padding: 8,
    marginHorizontal: 4,
  },
  toolbarDivider: {
    width: 1,
    backgroundColor: '#d1d5db',
    marginHorizontal: 8,
  },
  contentInput: {
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
    minHeight: 300,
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
