import { Ionicons } from "@expo/vector-icons";
import { useContext, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import EventCard from "../components/EventCard";
import { AuthContext } from "../context/AuthContext";
import { EventContext } from "../context/EventContext";
import { borderRadius, colors, commonStyles, spacing, typography } from "../styles/styles";

export default function HomeScreen({ navigation }) {
  const { events } = useContext(EventContext);
  const { user } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter events based on search query
  const filteredEvents = events.filter((event) => {
    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    return (
      event.title?.toLowerCase().includes(query) ||
      event.location?.toLowerCase().includes(query) ||
      event.description?.toLowerCase().includes(query)
    );
  });

  // Split filtered events into top 3 and rest
  const topEvents = filteredEvents.slice(0, 3);
  const regularEvents = filteredEvents.slice(3);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.username || 'Alex'}!</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            placeholder="Search events..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
            placeholderTextColor={colors.textLight}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Top Events Section - Horizontal Scroll */}
        {topEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Events</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >
              {topEvents.map((item) => (
                <View key={item.id} style={styles.horizontalCard}>
                  <EventCard
                    event={item}
                    onPress={() => navigation.navigate("EventDetails", { eventId: item.id })}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Events Section - Vertical List */}
        {regularEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Events</Text>
            {regularEvents.map((item) => (
              <EventCard
                key={item.id}
                event={item}
                onPress={() => navigation.navigate("EventDetails", { eventId: item.id })}
              />
            ))}
          </View>
        )}

        {/* No Results State */}
        {filteredEvents.length === 0 && searchQuery.length > 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={64} color={colors.textLight} />
            <Text style={styles.emptyText}>No events found</Text>
            <Text style={styles.emptySubtext}>Try searching with different keywords</Text>
          </View>
        )}

        {/* Empty State */}
        {events.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={64} color={colors.textLight} />
            <Text style={styles.emptyText}>No events yet</Text>
            <Text style={styles.emptySubtext}>Be the first to create an event!</Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Create Button */}
      <TouchableOpacity
        onPress={() => navigation.navigate("CreateEvent")}
        style={commonStyles.fab}
      >
        <Ionicons name="add" size={24} color={colors.white} />
        <Text style={commonStyles.fabText}>Create</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  greeting: {
    ...typography.h2,
    marginBottom: spacing.lg,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.textPrimary,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: 100, // Space for FAB
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.lg,
  },
  horizontalList: {
    paddingRight: spacing.lg,
  },
  horizontalCard: {
    width: 300,
    marginRight: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl * 2,
  },
  emptyText: {
    ...typography.h3,
    marginTop: spacing.lg,
    color: colors.textSecondary,
  },
  emptySubtext: {
    ...typography.body,
    marginTop: spacing.sm,
    color: colors.textLight,
  },
});
