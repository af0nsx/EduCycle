import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, TextInput, TouchableOpacity, Switch } from 'react-native';

// 1. Defining our Theme Colors
const COLORS = {
  background: '#c4ddd8', // Off-white/very light grey
  accentGreen: '#2E7D32', // Deep green (logo, price, swap tag)
  cardWhite: '#FFFFFF',
  textHeader: '#111827', // Almost black
  textDetail: '#6B7280', // Grey
  iconGrey: '#A1A1AA',
  locationRed: '#DC2626',
};

// 2. Temp Data structure
const MARKETPLACE_DATA = [
  { id: '1', title: 'Matemática A - 10.° Ano', price: 8, location: 'FEUP', forSwap: false },
  { id: '2', title: 'Física 11.° Ano - Resnick', price: 12, location: 'FEUP', forSwap: false },
  { id: '3', title: 'Calculadora Gráfica TI-84', price: 150, location: 'ISEP', forSwap: true },
  { id: '4', title: 'Apontamentos Química Org.', price: 5, location: 'FEUP', forSwap: false },
  { id: '5', title: 'Everyday English', price: 15, location: 'FEUP', forSwap: false },
  { id: '6', title: 'Português 12.° Ano', price: 6, location: 'FEUP', forSwap: false },
  { id: '7', title: 'Bata de Laboratório', price: 10, location: 'ICBAS', forSwap: true },
  { id: '8', title: 'Introdução à Programação', price: 20, location: 'FEUP', forSwap: false },
  { id: '9', title: 'Compasso Técnico', price: 8, location: 'FAUP', forSwap: false },
  { id: '10', title: 'Sebenta Cálculo II', price: 3, location: 'ISEP', forSwap: true },
  { id: '11', title: 'Caderno A4 Quadriculado (Novo)', price: 2, location: 'FEP', forSwap: false },
  { id: '12', title: 'Livro Biologia Celular', price: 25, location: 'FCUP', forSwap: false },
];

export default function App() {
  const [showOnlySwaps, setShowOnlySwaps] = useState(false);

  //Filter the list based on the Swaps switch
  const displayedItems = showOnlySwaps 
    ? MARKETPLACE_DATA.filter(item => item.forSwap === true) 
    : MARKETPLACE_DATA;

  // 3. Blueprint for a Single Item Card (2-column grid item)
  const renderItemCard = ({ item }) => (
    <TouchableOpacity style={styles.itemCard}>
      {/* 3a. Top half: Empty Image Placeholder */}
      <View style={[styles.imageContainer, { backgroundColor: '#E5E7EB', justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ fontSize: 40 }}>📷</Text>
      </View>
      
      {/* 3b. Bottom half: White Text Details */}
      <View style={styles.cardDetails}>
        <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
        
        {/* If item is 'forSwap', show the Green tag, otherwise show the Price */}
        {item.forSwap ? (
          <View style={styles.swapTag}>
            <Text style={styles.swapTagText}>For Swap</Text>
          </View>
        ) : (
          <Text style={styles.itemPrice}>€ {item.price}</Text>
        )}
        
        {/* Location & Heart Row */}
        <View style={styles.locationRow}>
          <Text style={styles.locationPin}>📍</Text>
          <Text style={styles.locationText}>{item.location}</Text>
          <Text style={styles.heartIcon}>♡</Text> 
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* --- HEADER SECTION --- */}
      <View style={styles.header}>
        <Text style={styles.logoText}>EduCycle</Text>
        <View style={styles.notificationGroup}>
          <Text style={styles.bellIcon}>🔔</Text>
          <View style={styles.notifBadge}><Text style={styles.notifBadgeText}>2</Text></View>
        </View>
      </View>

      {/* --- SEARCH & FILTER SECTION --- */}
      <View style={styles.searchFilterRow}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput 
            placeholder="Search books, calculators, notes..." 
            style={styles.searchInput} 
            placeholderTextColor={COLORS.textDetail}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterIcon}>⧩</Text>
        </TouchableOpacity>
      </View>

      {/* --- THE MAIN FEED (The User Story!) --- */}
      <View style={styles.feedHeaderRow}>
        <Text style={styles.AvailableProducts}>Available Products</Text>
        
        {/* Our Selector! */}
        <TouchableOpacity 
          style={styles.switchContainer} 
          activeOpacity={0.8} // Dá um pequeno feedback visual ao tocar
          onPress={() => setShowOnlySwaps(!showOnlySwaps)} // Inverte o estado atual ao tocar na linha toda
        >
          <Text 
            style={[
              styles.switchLabel, 
              { color: showOnlySwaps ? COLORS.accentGreen : COLORS.textDetail } 
            ]}
          >
            Swaps Only
          </Text>
          <Switch 
            value={showOnlySwaps} 
            onValueChange={setShowOnlySwaps} 
            trackColor={{ false: '#D1D5DB', true: COLORS.accentGreen }}
            thumbColor={showOnlySwaps ? '#800000' : '#f4f3f4'}
          />
        </TouchableOpacity>
      </View>
      
      {/* Configure FlatList to use the filtered data */}
      <FlatList
        data={displayedItems} // <--- Changed this from MARKETPLACE_DATA!
        renderItem={renderItemCard}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 50, // Pushes content down on phone screens
    paddingHorizontal: 16,
  },
  
  // Header styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.accentGreen,

    //A 3D / Contrast Hack
    textShadowColor: '#000000', // Solid black
    textShadowOffset: { width: 1.5, height: 1.5 }, // Pushes the shadow down and right
    textShadowRadius: 1, // Keeps the shadow sharp instead of blurry
  },
  notificationGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellIcon: {
    fontSize: 24,
    color: COLORS.iconGrey,
  },
  notifBadge: {
    backgroundColor: '#DC2626',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -8, // Shifts badge over the bell
    marginTop: -10,
  },
  notifBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // Search/Filter styles
  searchFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  searchBar: {
    flex: 1, // Takes all space minus the filter button
    backgroundColor: '#F3F4F6', // Lighter grey
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 10,
    fontSize: 16,
    color: COLORS.iconGrey,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 14,
    color: COLORS.textHeader,
  },
  filterButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterIcon: {
    fontSize: 18,
    color: COLORS.iconGrey,
  },

  AvailableProducts: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.textHeader,
    marginBottom: 15,
  },

  // FlatList & Card Styles
  listContent: {
    paddingBottom: 20,
  },
  columnWrapper: {
    justifyContent: 'space-between', // Spacing between the two columns
  },
  itemCard: {
    backgroundColor: COLORS.cardWhite,
    width: '48%', // Slightly less than half to allow for spacing
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden', // Ensures the image roundness works
    // Dropshadow on iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Dropshadow on Android
    elevation: 3,
  },
  imageContainer: {
    height: 140, // Defining the image height
  },
  itemImage: {
    flex: 1, // Image fills its container
  },
  cardDetails: {
    padding: 12,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textHeader,
    lineHeight: 18,
    marginBottom: 8,
    height: 36, // Forces 2 lines of text
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.accentGreen,
    marginBottom: 8,
  },
  swapTag: {
    backgroundColor: '#E8F5E9', // Lighter green tag background
    borderRadius: 16,
    paddingVertical: 4,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  swapTagText: {
    color: COLORS.accentGreen,
    fontSize: 12,
    fontWeight: '700',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Pushes location left and heart right
  },
  locationPin: {
    fontSize: 14,
    color: COLORS.locationRed,
    marginRight: 4,
  },
  locationText: {
    fontSize: 12,
    color: COLORS.textDetail,
    flex: 1,
  },
  heartIcon: {
    fontSize: 16,
    color: COLORS.iconGrey,
    marginLeft: 10,
  },
  feedHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchLabel: {
    marginRight: 8,
    color: COLORS.textDetail,
    fontWeight: '600',
  }
});