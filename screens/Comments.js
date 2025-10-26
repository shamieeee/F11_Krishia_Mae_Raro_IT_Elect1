import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function Comments() {
  const [comments, setComments] = useState([
    { id: '1', author: 'Desie', text: 'Gwapa kaayo ka boi! 👏', avatar: require('../assets/1759890634955.jpg') },
    { id: '2', author: 'Gellan', text: 'Your deadly gorgeous bruh', avatar: require('../assets/A.jpg') },
    { id: '3', author: 'Cristine', text: '😍😍😍😍😍😍😍', avatar: require('../assets/kim.jpg') },
  ]);

  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (newComment.trim() === '') return;

    const newItem = {
      id: Date.now().toString(),
      author: 'Krishia Raro',
      text: newComment,
      avatar: require('../assets/Ako.jpg'),
    };

    // Add new item to the beginning of the comments array
    setComments([newItem, ...comments]);
    setNewComment('');
    Keyboard.dismiss();
  };

  const postImages = [
    require('../assets/Shami.jpeg'),
    require('../assets/A.jpg'),
    require('../assets/1759890634955.jpg'),
  ];

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.container}>
        {/* FlatList takes up remaining space above the input */}
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={
            <>
              <Text style={styles.header}>Comments</Text>

              {/* Post Section */}
              <View style={styles.postCard}>
                <View style={styles.postHeader}>
                  <Image source={require('../assets/Ako.jpg')} style={styles.avatar} />
                  <Text style={styles.username}>Krishia Raro</Text>
                </View>

                {/* Swipeable Image Carousel */}
                <ScrollView
                  horizontal
                  pagingEnabled
                  snapToAlignment="center"
                  decelerationRate="fast"
                  showsHorizontalScrollIndicator={false}
                  style={styles.imageCarousel}
                  contentContainerStyle={{ alignItems: 'center' }}
                >
                  {postImages.map((img, index) => (
                    <Image key={index} source={img} style={styles.postImage} />
                  ))}
                </ScrollView>

                <Text style={styles.caption}>
                  Feeling cute today! 🌸 #OOTD #Vibes
                </Text>
              </View>

              <Text style={styles.subHeader}>Comments</Text>
            </>
          }
          renderItem={({ item }) => (
            <View style={styles.commentRow}>
              <Image source={item.avatar} style={styles.commentAvatar} />
              <View style={styles.commentBox}>
                <Text style={styles.commentAuthor}>{item.author}</Text>
                <Text style={styles.commentText}>{item.text}</Text>
              </View>
            </View>
          )}
          showsVerticalScrollIndicator={false}
          // The paddingBottom is now smaller because the input is a sibling view
          contentContainerStyle={{ paddingBottom: 10 }}
        />

        {/* Input Bar is no longer absolutely positioned */}
        <View style={styles.inputContainer}>
          <Image source={require('../assets/Ako.jpg')} style={styles.commentAvatarSmall} />
          <TextInput
            style={styles.input}
            placeholder="Write a comment..."
            value={newComment}
            onChangeText={setNewComment}
            returnKeyType="done"
            onSubmitEditing={handleAddComment}
          />
          <TouchableOpacity style={styles.button} onPress={handleAddComment}>
            <Text style={styles.buttonText}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  container: {
    flex: 1, // Crucial for flex structure
    backgroundColor: '#F7F7F7',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    marginTop: 10,
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    marginHorizontal: 16,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 50,
    marginRight: 10,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  imageCarousel: {
    width: width,
    height: 350,
  },
  postImage: {
    width: width * 0.85,
    height: 350,
    borderRadius: 10,
    resizeMode: 'contain',
    marginHorizontal: (width - (width * 0.85)) / 2,
  },
  caption: {
    padding: 12,
    fontSize: 15,
    color: '#333',
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    marginLeft: 16,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    paddingHorizontal: 16,
  },
  commentAvatar: {
    width: 40,
    height: 40,
    borderRadius: 50,
    marginRight: 10,
  },
  commentBox: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    flex: 1,
  },
  commentAuthor: {
    fontWeight: '600',
    marginBottom: 2,
    color: '#333',
  },
  commentText: {
    color: '#444',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginHorizontal: 16,
    // --- FIX APPLIED HERE ---
    // Removed position: 'absolute'
    // Removed bottom, left, right
    marginBottom: 10, // Used marginBottom for spacing instead
    // -------------------------
  },
  commentAvatarSmall: {
    width: 30,
    height: 30,
    borderRadius: 50,
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingHorizontal: 8,
    fontSize: 15,
    // Add vertical padding for better tap target
    paddingVertical: 8, 
  },
  button: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
