import React, { useContext, useEffect, useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { OrderContext } from '../../../utils/orderContext';
import Posts from '../../../components/Posts';
import newCollectionData from '../../../assets/data/newCollection.json';
import newsData from '../../../assets/data/news.json';

const { width } = Dimensions.get('window');
const ANNOUNCEMENT_WIDTH = width * 0.8;

const HomePage = () => {
  const { fetchAllOrders } = useContext(OrderContext);
  const [newCollection, setNewCollection] = useState([]);
  const [newsItems, setNewsItems] = useState([]);

  useEffect(() => {
    fetchAllOrders();
    setNewCollection(newCollectionData);
    setNewsItems(newsData);
  }, []);

  const announcements = [
    {
      id: '1',
      title: 'System Maintenance',
      description: 'Our system will be under maintenance on Saturday at 2 AM.',
    },
    {
      id: '2',
      title: 'New Feature Added',
      description: 'We have introduced a new analytics dashboard for your orders.',
    },
    {
      id: '3',
      title: 'Holiday Notice',
      description:
        'We will be closed on national holidays. Plan your deliveries early!',
    },
  ];

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % announcements.length;
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
      setCurrentIndex(nextIndex);
    }, 3000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const renderProductItem = ({ item }) => (
    <View style={styles.productCard}>
      <View style={styles.productImagePlaceholder}>
        <MaterialCommunityIcons name="image" size={40} color="#ccc" />
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productCategory}>{item.category}</Text>
        <Text style={styles.productEdition}>{item.edition}</Text>
        <Text style={styles.productPrice}>{item.price}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.background}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 🔵 Blue Header Section */}
        <View style={styles.headerWrapper}>
          <View style={styles.headingRow}>
            <Text style={styles.headingText}>App Name</Text>
            <Text style={styles.dateText}>Username</Text>
          </View>

          {/* 🔔 Announcements (untouched) */}
          <View style={styles.announcementsContainer}>
            <FlatList
              ref={flatListRef}
              data={announcements}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.announcementCard}>
                  <MaterialCommunityIcons
                    name="bullhorn-outline"
                    size={26}
                    color="#EA6C5D"
                  />
                  <Text style={styles.announcementTitle}>ANNOUNCEMENT</Text>
                  <Text style={styles.announcementSubtitle}>{item.title}</Text>
                  <Text style={styles.announcementDescription}>
                    {item.description}
                  </Text>
                </View>
              )}
            />
          </View>
        </View>

        {/* ⚪ White Content Section */}
        <View style={styles.contentWrapper}>
          {/* 🟠 New In Collection */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New In Collection</Text>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewButtonText}>View</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={newCollection.slice(0, 3)} // ✅ Only show top 3 newest cards
            renderItem={renderProductItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />


          {/* 📰 News Section */}
          <View style={[styles.sectionHeader, { marginTop: 20 }]}>
            <Text style={styles.sectionTitle}>News</Text>
            <TouchableOpacity style={styles.viewButton}>
              <Text style={styles.viewButtonText}>View</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={newsItems}
            renderItem={({ item }) => (
              <Posts
                username={item.username}
                date={item.date}
                content={item.content}
                likes={item.likes}
                comments={item.comments}
              />
            )}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default HomePage;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#0A3981',
  },
  headerWrapper: {
    paddingHorizontal: 20,
    paddingTop: 70,
    paddingBottom: 40,
  },
  headingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headingText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
  },
  dateText: {
    backgroundColor: '#D4EBF8',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  announcementsContainer: {
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  announcementCard: {
    width: ANNOUNCEMENT_WIDTH,
    backgroundColor: '#f9f9f9',
    borderRadius: 14,
    padding: 20,
    marginHorizontal: (width - ANNOUNCEMENT_WIDTH) / 4,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  announcementTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#EA6C5D',
    marginTop: 6,
  },
  announcementSubtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 6,
    textAlign: 'center',
  },
  announcementDescription: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
  },
  contentWrapper: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginTop: -20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  viewButton: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 8,
  },
  viewButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  productImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  productInfo: { flex: 1, justifyContent: 'center' },
  productName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  productCategory: { fontSize: 14, color: '#666', marginTop: 4 },
  productEdition: { fontSize: 14, color: '#666', marginTop: 2 },
  productPrice: { fontSize: 16, fontWeight: '600', color: '#0A3981', marginTop: 6 },
});
