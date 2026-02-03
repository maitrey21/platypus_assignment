import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import EventCard from "../components/EventCard";
import { AuthContext } from "../context/AuthContext";
import { EventContext } from "../context/EventContext";
import { borderRadius, colors, commonStyles, spacing, typography } from "../styles/styles";

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);
  const { events } = useContext(EventContext);

  // Filter events created by this user
  const myEvents = events.filter(e => e.creatorId === user.id);
  const likedEvents = events.filter(e => e.likes.includes(user.id));

  return (
    <View style={styles.container}>
      {/* Custom Header */}
      <View style={styles.customHeader}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="ellipsis-horizontal" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollContainer}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={40} color={colors.primary} />
          </View>
          <Text style={styles.username}>{user.username}</Text>
          <View style={styles.roleBadge}>
            <Ionicons
              name={user.role === 'admin' ? 'shield-checkmark' : 'person'}
              size={16}
              color={colors.white}
            />
            <Text style={styles.roleText}>{user.role === 'admin' ? 'Admin' : 'User'}</Text>
          </View>
          <Text style={styles.bio}>Event enthusiast and community builder.{'\n'}Always looking for the next big event!</Text>

          <TouchableOpacity
            onPress={logout}
            style={styles.logoutButton}
          >
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Liked Events Section */}
        {likedEvents.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Liked Events</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >
              {likedEvents.map((event) => (
                <View key={event.id} style={styles.horizontalCard}>
                  <EventCard
                    event={event}
                    onPress={() => navigation.navigate("Home", {
                      screen: "EventDetails",
                      params: { eventId: event.id }
                    })}
                  />
                </View>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Your Events Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Events</Text>
            <Text style={styles.eventCount}>{myEvents.length} events</Text>
          </View>

          {myEvents.length > 0 ? (
            myEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onPress={() => navigation.navigate("Home", {
                  screen: "EventDetails",
                  params: { eventId: event.id }
                })}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={48} color={colors.textLight} />
              <Text style={styles.emptyText}>No events yet</Text>
              <Text style={styles.emptySubtext}>Create your first event to get started!</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    paddingTop: spacing.xl + spacing.md, // Extra padding for status bar
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  headerButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...typography.h4,
    flex: 1,
    textAlign: 'center',
  },
  scrollContainer: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.white,
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  username: {
    ...typography.h2,
    marginBottom: spacing.sm,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginBottom: spacing.md,
  },
  roleText: {
    ...typography.bodySmall,
    color: colors.white,
    fontWeight: '600',
    marginLeft: spacing.xs,
    textTransform: 'capitalize',
  },
  bio: {
    ...typography.bodySmall,
    textAlign: 'center',
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    lineHeight: 20,
  },
  logoutButton: {
    ...commonStyles.buttonPrimary,
    width: '100%',
  },
  logoutButtonText: {
    ...commonStyles.buttonPrimaryText,
  },
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h3,
  },
  eventCount: {
    ...typography.bodySmall,
    color: colors.primary,
  },
  horizontalList: {
    paddingRight: spacing.lg,
  },
  horizontalCard: {
    width: 280,
    marginRight: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    ...typography.h4,
    marginTop: spacing.md,
    color: colors.textSecondary,
  },
  emptySubtext: {
    ...typography.bodySmall,
    marginTop: spacing.xs,
  },
});
