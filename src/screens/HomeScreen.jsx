import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
  ActivityIndicator,
} from 'react-native';
import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';
import { LISTINGS, PAGE_SIZE } from '../data/listings';

const HORIZONTAL_PADDING = 16;
const CARD_GAP = 12;
const TEAL = '#2E8B57';

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const [listings, setListings] = useState(LISTINGS);
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // When searching show all matching results; otherwise paginate
  const filtered = query.trim()
    ? listings.filter(
        (l) =>
          l.title.toLowerCase().includes(query.toLowerCase()) ||
          l.institution.toLowerCase().includes(query.toLowerCase()),
      )
    : listings.slice(0, page * PAGE_SIZE);

  const hasMore = !query.trim() && page * PAGE_SIZE < listings.length;

  const handleToggleFavourite = (id) => {
    setListings((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isFavourited: !l.isFavourited } : l)),
    );
  };

  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    // Simulate a short network delay for realism
    setTimeout(() => {
      setPage((prev) => prev + 1);
      setIsLoadingMore(false);
    }, 600);
  }, [isLoadingMore, hasMore]);

  // Pair up listings into rows of 2 for the grid
  const rows = [];
  for (let i = 0; i < filtered.length; i += 2) {
    rows.push(filtered.slice(i, i + 2));
  }

  const renderFooter = () => {
    if (isLoadingMore) {
      return (
        <View style={styles.loadingFooter}>
          <ActivityIndicator size="small" color={TEAL} />
          <Text style={styles.loadingText}>Loading more...</Text>
        </View>
      );
    }
    if (!hasMore && listings.length > 0 && !query.trim()) {
      return (
        <View style={styles.endFooter}>
          <Text style={styles.endText}>You've seen all listings 🎉</Text>
        </View>
      );
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        <Text style={styles.logo}>EduCycle</Text>
        <TouchableOpacity style={styles.notifBtn}>
          <Text style={styles.notifIcon}>🔔</Text>
          <View style={styles.notifBadge}>
            <Text style={styles.notifBadgeText}>2</Text>
          </View>
        </TouchableOpacity>
      </View>

      <FlatList
        data={rows}
        keyExtractor={(_, index) => String(index)}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        ListFooterComponent={renderFooter}
        ListHeaderComponent={
          <>
            {/* ===== SEARCH BAR ===== */}
            <View style={styles.searchContainer}>
              <SearchBar
                value={query}
                onChangeText={setQuery}
                placeholder="Search books, calculators, notes..."
                testID="search-bar"
              />
            </View>

            {/* ===== SECTION TITLE ===== */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recently Added</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>
          </>
        }
        renderItem={({ item: row }) => (
          <View style={styles.row}>
            {row.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                onToggleFavourite={handleToggleFavourite}
              />
            ))}
            {/* Fill empty slot if odd number */}
            {row.length === 1 && <View style={styles.emptySlot} />}
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty} testID="empty-state">
            <Text style={styles.emptyText} testID="empty-state-text">No listings found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  logo: {
    fontSize: 22,
    fontWeight: '800',
    color: TEAL,
    letterSpacing: -0.5,
  },
  notifBtn: {
    position: 'relative',
    padding: 4,
  },
  notifIcon: {
    fontSize: 22,
  },
  notifBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#E53E3E',
    borderRadius: 8,
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '700',
  },

  /* Scroll */
  scrollContent: {
    paddingBottom: 32,
  },
  searchContainer: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingVertical: 12,
  },

  /* Section */
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  seeAll: {
    fontSize: 13,
    color: TEAL,
    fontWeight: '600',
  },

  /* Grid */
  row: {
    flexDirection: 'row',
    paddingHorizontal: HORIZONTAL_PADDING,
    gap: CARD_GAP,
    marginBottom: 0,
  },
  emptySlot: {
    flex: 1,
  },

  /* Empty state */
  empty: {
    alignItems: 'center',
    paddingTop: 48,
  },
  emptyText: {
    color: '#AAAAAA',
    fontSize: 14,
  },

  /* Footer */
  loadingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 8,
  },
  loadingText: {
    color: '#888888',
    fontSize: 13,
  },
  endFooter: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  endText: {
    color: '#AAAAAA',
    fontSize: 13,
  },
});
