import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';

export default function Admin() {
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState('');
  const [videoId, setVideoId] = useState('');

  const handleAddCourse = () => {
    if (!title || !channel || !videoId) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    // For now just log (later we connect to Dashboard)
    console.log({
      title,
      channel,
      videoId,
    });

    Alert.alert('Success', 'Course added');

    setTitle('');
    setChannel('');
    setVideoId('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Admin Panel</Text>

      <TextInput
        style={styles.input}
        placeholder="Course Title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Channel Name"
        value={channel}
        onChangeText={setChannel}
      />

      <TextInput
        style={styles.input}
        placeholder="YouTube Video ID (e.g. PkZNo7MFNFg)"
        value={videoId}
        onChangeText={setVideoId}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.button} onPress={handleAddCourse}>
        <Text style={styles.buttonText}>Add Course</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#ff0000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
