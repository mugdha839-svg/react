import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';

const videos = [
  {
    id: '0-S5a0eXPoc',
    title: 'React Native Course for Beginners',
    channel: 'Code Academy',
    views: '1.2M views',
  },
  {
    id: '6ZnfsJ6mM5c',
    title: 'Expo Router Explained Clearly',
    channel: 'Dev Simplified',
    views: '540K views',
  },
  {
    id: 'PkZNo7MFNFg',
    title: 'JavaScript Full Course',
    channel: 'Programming Hub',
    views: '2.3M views',
  },
];

export default function Dashboard() {
  const playVideo = async (videoId: string) => {
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Error', 'Cannot open YouTube');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Recommended Courses</Text>

      <FlatList
        data={videos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => playVideo(item.id)}
            activeOpacity={0.8}
          >
            <Image
              source={{
                uri: `https://img.youtube.com/vi/${item.id}/hqdefault.jpg`,
              }}
              style={styles.thumbnail}
            />

            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.meta}>
                {item.channel} • {item.views}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    padding: 15,
  },
  card: {
    marginBottom: 20,
  },
  thumbnail: {
    width: '100%',
    height: 210,
  },
  info: {
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    fontSize: 14,
    color: '#606060',
    marginTop: 4,
  },
});
