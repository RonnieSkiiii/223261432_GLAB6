import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

type TaskItemProps = {
  id: string;
  text?: string;
  onDelete?: (id: string) => void;
};

export default function TaskItem({ id, text, onDelete }: TaskItemProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text || ''}</Text>
      <Pressable accessibilityLabel={`Delete ${text}`} style={styles.deleteButton} onPress={() => onDelete?.(id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#ddd',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 16,
    color: '#111',
    flex: 1,
    marginRight: 12,
  },
  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#ef4444',
    borderRadius: 6,
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
  },
});


