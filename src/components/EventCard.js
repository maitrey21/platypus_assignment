import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { borderRadius, colors, shadows, spacing, typography } from "../styles/styles";

export default function EventCard({ event, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <Image
        source={{ uri: event.image || "https://picsum.photos/400" }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{event.title}</Text>

        <View style={styles.infoRow}>
          <Ionicons name="location-outline" size={16} color={colors.textSecondary} />
          <Text style={styles.infoText} numberOfLines={1}>{event.location}</Text>
        </View>

        {event.date && (
          <View style={styles.infoRow}>
            <Ionicons name="calendar-outline" size={16} color={colors.textSecondary} />
            <Text style={styles.infoText}>{event.date}</Text>
          </View>
        )}

        <View style={styles.footer}>
          <View style={styles.likeContainer}>
            <Ionicons name="heart" size={16} color={colors.error} />
            <Text style={styles.likeText}>{event.likes?.length || 0}</Text>
          </View>

          {event.price && (
            <Text style={styles.price}>${event.price}</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    marginBottom: spacing.lg,
    overflow: "hidden",
    ...shadows.medium,
  },
  image: {
    width: "100%",
    height: 180,
  },
  content: {
    padding: spacing.md,
  },
  title: {
    ...typography.h4,
    marginBottom: spacing.sm,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: spacing.xs,
  },
  infoText: {
    ...typography.bodySmall,
    marginLeft: spacing.xs,
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  likeContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  likeText: {
    ...typography.bodySmall,
    marginLeft: spacing.xs,
  },
  price: {
    ...typography.h4,
    color: colors.primary,
  },
});
