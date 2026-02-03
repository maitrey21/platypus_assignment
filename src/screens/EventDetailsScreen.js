import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { EventContext } from "../context/EventContext";
import { borderRadius, colors, commonStyles, shadows, spacing, typography } from "../styles/styles";

export default function EventDetailsScreen({ route, navigation }) {
  const { eventId } = route.params;
  const { events, likeEvent, registerEvent } = useContext(EventContext);
  const { user } = useContext(AuthContext);

  const event = events.find(e => e.id === eventId);

  if (!event) {
    return (
      <View style={styles.container}>
        <Text>Event not found</Text>
      </View>
    );
  }

  const isRegistered = event.registrations.includes(user.id);
  const isLiked = event.likes.includes(user.id);
  const isCreator = event.creatorId === user.id;
  const isAdmin = user.role === 'admin';

  // User can edit only their own events, Admin can edit all events
  const canEdit = isCreator || isAdmin;

  return (
    <ScrollView style={styles.container}>
      {/* Hero Image */}
      <View style={styles.heroContainer}>
        <Image
          source={{ uri: event.image || "https://picsum.photos/400" }}
          style={styles.heroImage}
          resizeMode="cover"
        />

        {/* Floating Content Card */}
        <View style={styles.floatingCard}>
          <Text style={styles.eventTitle}>{event.title}</Text>

          <View style={styles.infoRow}>
            <Ionicons name="calendar" size={20} color={colors.primary} />
            <Text style={styles.infoText}>
              {event.date}{event.time ? ` • ${event.time}` : ''}
            </Text>
          </View>

          {event.price && (
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Price</Text>
              <Text style={styles.priceValue}>${event.price}</Text>
            </View>
          )}

          <View style={styles.infoRow}>
            <Ionicons name="location" size={20} color={colors.primary} />
            <Text style={styles.infoText}>{event.location}</Text>
          </View>

          <TouchableOpacity
            style={styles.likeButton}
            onPress={() => likeEvent(event.id, user.id)}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={20}
              color={isLiked ? colors.error : colors.textSecondary}
            />
            <Text style={styles.likeText}>{event.likes.length}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* About Section */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>About this event</Text>
        <Text style={styles.description}>
          {event.description || "Join us for an amazing event! This is a one-of-a-kind experience featuring world-class entertainment, networking opportunities, and unforgettable moments. Whether you're a tech industry leader, decisions, and innovations that will shape the future of events. Don't miss out!"}
        </Text>

        {/* Registrations Info */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Ionicons name="people" size={24} color={colors.primary} />
            <Text style={styles.statValue}>{event.registrations.length}</Text>
            <Text style={styles.statLabel}>Registered</Text>
          </View>

          <View style={styles.statItem}>
            <Ionicons name="heart" size={24} color={colors.error} />
            <Text style={styles.statValue}>{event.likes.length}</Text>
            <Text style={styles.statLabel}>Likes</Text>
          </View>
        </View>

        {/* Action Buttons */}
        {canEdit ? (
          // Show Manage Event button if user created this event OR user is admin
          <TouchableOpacity
            style={commonStyles.buttonPrimary}
            onPress={() => navigation.navigate("EditEvent", { event })}
          >
            <Text style={commonStyles.buttonPrimaryText}>Manage Event</Text>
          </TouchableOpacity>
        ) : (
          // Show Register button for other users
          <TouchableOpacity
            style={[
              commonStyles.buttonPrimary,
              isRegistered && styles.registeredButton
            ]}
            onPress={() => !isRegistered && registerEvent(event.id, user.id)}
            disabled={isRegistered}
          >
            <Text style={commonStyles.buttonPrimaryText}>
              {isRegistered ? "Already Registered" : "Register Now"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  heroContainer: {
    position: 'relative',
    height: 300,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  floatingCard: {
    position: 'absolute',
    bottom: -40,
    left: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.large,
  },
  eventTitle: {
    ...typography.h2,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  infoText: {
    ...typography.body,
    marginLeft: spacing.sm,
    flex: 1,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    marginVertical: spacing.sm,
  },
  priceLabel: {
    ...typography.label,
  },
  priceValue: {
    ...typography.h3,
    color: colors.primary,
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  likeText: {
    ...typography.bodySmall,
    marginLeft: spacing.xs,
  },
  content: {
    padding: spacing.lg,
    marginTop: 50,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    ...shadows.small,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h2,
    marginTop: spacing.sm,
  },
  statLabel: {
    ...typography.bodySmall,
    marginTop: spacing.xs,
  },
  registeredButton: {
    backgroundColor: colors.textSecondary,
  },
});
