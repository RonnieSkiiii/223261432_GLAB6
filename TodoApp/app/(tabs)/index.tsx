import React, { useCallback, useEffect, useState } from 'react';
import { View, TextInput, Button, FlatList, StyleSheet, Alert, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import TaskItem from '@/components/TaskItem';
import useTasks from '@/hooks/useTasks';

export default function HomeScreen() {
  const [newTask, setNewTask] = useState('');
  const { tasks, loading, add, remove, reload } = useTasks();

  const handleAddTask = async () => {
    try {
      if (!newTask.trim()) return;
      await add(newTask.trim());
      setNewTask('');
    } catch (e) {
      console.error('Add task error:', e);
      const message = (e && typeof e === 'object' && 'message' in e) ? String((e as any).message) : 'Failed to add task';
      const code = (e && typeof e === 'object' && 'code' in e) ? String((e as any).code) : undefined;
      Alert.alert('Add Task Error', code ? `${code}: ${message}` : message);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await remove(id);
    } catch (e) {
      console.error('Delete task error:', e);
      Alert.alert('Error', 'Failed to delete task');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Add a new task"
            value={newTask}
            onChangeText={setNewTask}
            onSubmitEditing={handleAddTask}
            returnKeyType="done"
          />
          <View style={styles.addButtonWrapper}>
            <Button title="Add" onPress={handleAddTask} />
          </View>
        </View>
        <FlatList
          data={tasks}
          refreshing={loading}
          onRefresh={reload}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem id={item.id} text={item.text} onDelete={handleDeleteTask} />
          )}
          ListEmptyComponent={!loading ? null : undefined}
          contentContainerStyle={[styles.listContent, tasks.length === 0 ? styles.emptyContainer : null]}
          keyboardShouldPersistTaps="handled"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    paddingTop: 12,
    paddingHorizontal: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  addButtonWrapper: {
    marginLeft: 8,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    flexGrow: 1,
  },
});
