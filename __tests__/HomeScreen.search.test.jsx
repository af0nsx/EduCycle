/**
 * Acceptance Tests — US-02: Search Feature
 * As a buyer, I want to search for specific keywords,
 * so that I can quickly find the exact item I am looking for.
 *
 * AT1  — Initial render shows paginated listings (PAGE_SIZE items)
 * AT2  — Search by exact title substring ("Resnick")
 * AT3  — Search by institution name ("ISEP")
 * AT4  — Case-insensitive title search ("linear" matches "Álgebra Linear")
 * AT5  — Partial keyword matches multiple results ("Intro")
 * AT6  — Clearing query restores the paginated list
 * AT7  — No-match query shows empty state
 * AT8  — Search disables pagination (shows all matches, not just PAGE_SIZE)
 * AT9  — Search by institution "NOVA" returns correct items
 * AT10 — Mixed-case input is handled correctly ("rEsNiCk")
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../src/screens/HomeScreen';
import { LISTINGS, PAGE_SIZE } from '../src/data/listings';

// ─── Mocks ────────────────────────────────────────────────────────────────────

// Mock expo-status-bar (not available in Node.js test environment)
jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));

// Mock react-native's Image to avoid network calls during tests
jest.mock('react-native', () => {
  const RN = jest.requireActual('react-native');
  RN.Image = 'Image';
  return RN;
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Types a query into the search bar.
 * Uses the testID="search-bar" prop passed from HomeScreen to SearchBar.
 */
function typeInSearch(query) {
  const input = screen.getByTestId('search-bar');
  fireEvent.changeText(input, query);
}

/**
 * Clears the search bar.
 */
function clearSearch() {
  typeInSearch('');
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe('US-02 — Search Feature', () => {

  // AT1 ──────────────────────────────────────────────────────────────────────
  it('AT1: renders only PAGE_SIZE listings on initial load (no search active)', () => {
    // Given: HomeScreen mounts with all 20 LISTINGS and no search query
    render(<HomeScreen />);

    // Then: only the first PAGE_SIZE items are rendered (pagination active)
    const firstPageItems = LISTINGS.slice(0, PAGE_SIZE);
    const remainingItems = LISTINGS.slice(PAGE_SIZE);

    firstPageItems.forEach(item => {
      expect(screen.getByText(item.title)).toBeTruthy();
    });

    // Items beyond the first page should not be rendered yet
    remainingItems.forEach(item => {
      expect(screen.queryByText(item.title)).toBeNull();
    });
  });

  // AT2 ──────────────────────────────────────────────────────────────────────
  it('AT2: searching "Resnick" shows only the matching listing', () => {
    // Given: HomeScreen is rendered
    render(<HomeScreen />);

    // When: user types "Resnick" in the search bar
    typeInSearch('Resnick');

    // Then: only the Resnick book is visible
    expect(screen.getByText('Física 11.º Ano – Resnick')).toBeTruthy();

    // And: no other listings are shown
    const nonMatches = LISTINGS.filter(l => !l.title.includes('Resnick'));
    nonMatches.forEach(item => {
      expect(screen.queryByText(item.title)).toBeNull();
    });
  });

  // AT3 ──────────────────────────────────────────────────────────────────────
  it('AT3: searching "ISEP" shows all listings from that institution', () => {
    // Given: HomeScreen is rendered
    render(<HomeScreen />);

    // When: user types "ISEP" in the search bar
    typeInSearch('ISEP');

    // Then: all ISEP items are visible
    const isepItems = LISTINGS.filter(l => l.institution === 'ISEP');
    isepItems.forEach(item => {
      expect(screen.getByText(item.title)).toBeTruthy();
    });

    // And: non-ISEP items that don't match by title are not shown
    const nonIsepItems = LISTINGS.filter(
      l => l.institution !== 'ISEP' && !l.title.toLowerCase().includes('isep')
    );
    nonIsepItems.forEach(item => {
      expect(screen.queryByText(item.title)).toBeNull();
    });
  });

  // AT4 ──────────────────────────────────────────────────────────────────────
  it('AT4: search is case-insensitive — "linear" matches "Álgebra Linear"', () => {
    // Given: HomeScreen is rendered
    render(<HomeScreen />);

    // When: user types lowercase "linear"
    typeInSearch('linear');

    // Then: the item with "Linear" (uppercase) in the title is still found
    expect(screen.getByText('Álgebra Linear – Gilbert Strang')).toBeTruthy();

    // And: unrelated items are not shown
    expect(screen.queryByText('Matemática A – 10.º Ano')).toBeNull();
    expect(screen.queryByText('Física 11.º Ano – Resnick')).toBeNull();
  });

  // AT5 ──────────────────────────────────────────────────────────────────────
  it('AT5: searching "Intro" returns multiple matching listings', () => {
    // Given: HomeScreen is rendered
    render(<HomeScreen />);

    // When: user types "Intro"
    typeInSearch('Intro');

    // Then: both "Introdução" items are visible
    expect(screen.getByText('Introdução à Programação')).toBeTruthy();
    expect(screen.getByText('Introdução ao Direito')).toBeTruthy();

    // And: unrelated items are not shown
    expect(screen.queryByText('Matemática A – 10.º Ano')).toBeNull();
    expect(screen.queryByText('Álgebra Linear – Gilbert Strang')).toBeNull();
  });

  // AT6 ──────────────────────────────────────────────────────────────────────
  it('AT6: clearing the search restores the paginated list', () => {
    // Given: HomeScreen is rendered and a search is active
    render(<HomeScreen />);
    typeInSearch('Resnick');
    expect(screen.getByText('Física 11.º Ano – Resnick')).toBeTruthy();

    // When: user clears the search bar
    clearSearch();

    // Then: the first page of listings is restored
    const firstPageItems = LISTINGS.slice(0, PAGE_SIZE);
    firstPageItems.forEach(item => {
      expect(screen.getByText(item.title)).toBeTruthy();
    });
  });

  // AT7 ──────────────────────────────────────────────────────────────────────
  it('AT7: no-match query shows the empty state element', () => {
    // Given: HomeScreen is rendered
    render(<HomeScreen />);

    // When: user types a string that matches nothing
    typeInSearch('zzznomatch99999');

    // Then: the empty-state element is visible
    expect(screen.getByTestId('empty-state-text')).toBeTruthy();

    // And: no listing titles are rendered
    LISTINGS.forEach(item => {
      expect(screen.queryByText(item.title)).toBeNull();
    });
  });

  // AT8 ──────────────────────────────────────────────────────────────────────
  it('AT8: active search disables pagination and shows all matches', () => {
    // Given: HomeScreen is rendered (pagination shows only PAGE_SIZE items)
    render(<HomeScreen />);

    // Confirm pagination is active: items beyond page 1 are not shown
    expect(screen.queryByText('Álgebra Linear – Gilbert Strang')).toBeNull(); // item 12

    // When: user types a broad query that matches many items > PAGE_SIZE (e.g., 'a')
    typeInSearch('a');

    // Then: all matching items appear regardless of page — pagination is bypassed
    const matchingItems = LISTINGS.filter(
      l =>
        l.title.toLowerCase().includes('a') ||
        l.institution.toLowerCase().includes('a')
    );

    // At minimum, items beyond page 1 that match must now be visible
    expect(matchingItems.length).toBeGreaterThan(PAGE_SIZE);
    matchingItems.forEach(item => {
      expect(screen.getByText(item.title)).toBeTruthy();
    });
  });

  // AT9 ──────────────────────────────────────────────────────────────────────
  it('AT9: searching "NOVA" shows only listings from NOVA', () => {
    // Given: HomeScreen is rendered
    render(<HomeScreen />);

    // When: user types "NOVA"
    typeInSearch('NOVA');

    // Then: only NOVA items appear
    const novaItems = LISTINGS.filter(l => l.institution === 'NOVA');
    novaItems.forEach(item => {
      expect(screen.getByText(item.title)).toBeTruthy();
    });

    // And: items from other institutions are not shown
    const otherItems = LISTINGS.filter(
      l => l.institution !== 'NOVA' && !l.title.toLowerCase().includes('nova')
    );
    otherItems.forEach(item => {
      expect(screen.queryByText(item.title)).toBeNull();
    });
  });

  // AT10 ─────────────────────────────────────────────────────────────────────
  it('AT10: mixed-case input "rEsNiCk" still finds the correct listing', () => {
    // Given: HomeScreen is rendered
    render(<HomeScreen />);

    // When: user types with mixed casing
    typeInSearch('rEsNiCk');

    // Then: the match is found (filter is case-insensitive on both sides)
    expect(screen.getByText('Física 11.º Ano – Resnick')).toBeTruthy();

    // And: no other items are shown
    const nonMatches = LISTINGS.filter(
      l => !l.title.toLowerCase().includes('resnick')
    );
    nonMatches.forEach(item => {
      expect(screen.queryByText(item.title)).toBeNull();
    });
  });

});
