import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { useContext, useState } from "react";
import { Alert, Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { EventContext } from "../context/EventContext";
import { borderRadius, colors, commonStyles, spacing, typography } from "../styles/styles";

export default function EditEventScreen({ route, navigation }) {
  const { event } = route.params;
  const { events, saveEvents } = useContext(EventContext);

  const [title, setTitle] = useState(event.title);
  const [location, setLocation] = useState(event.location);

  // Parse existing date/time or use current
  const parseDate = (dateString) => {
    if (!dateString) return new Date();
    const parsed = new Date(dateString);
    return isNaN(parsed) ? new Date() : parsed;
  };

  const [date, setDate] = useState(parseDate(event.date));
  const [time, setTime] = useState(parseDate(event.time || new Date()));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [price, setPrice] = useState(event.price || "");
  const [description, setDescription] = useState(event.description || "");
  const [imageUri, setImageUri] = useState(event.image || null);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to upload images!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const onTimeChange = (event, selectedTime) => {
    setShowTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      setTime(selectedTime);
    }
  };

  const formatDate = (date) => {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (time) => {
    return time.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  const updateEvent = () => {
    if (!title || !location) {
      alert('Please fill in all required fields');
      return;
    }

    const updated = events.map(e =>
      e.id === event.id ? {
        ...e,
        title,
        location,
        date: formatDate(date),
        time: formatTime(time),
        price,
        description,
        image: imageUri
      } : e
    );
    saveEvents(updated);
    navigation.goBack();
  };

  const deleteEvent = () => {
    Alert.alert(
      "Delete Event",
      "Are you sure you want to delete this event? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            const filtered = events.filter(e => e.id !== event.id);
            saveEvents(filtered);
            navigation.navigate("HomeMain");
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Event Title */}
        <View style={commonStyles.inputContainer}>
          <Text style={commonStyles.inputLabel}>Event Title *</Text>
          <TextInput
            placeholder="e.g. Summer Music Festival"
            value={title}
            onChangeText={setTitle}
            style={commonStyles.input}
          />
        </View>

        {/* Date and Time Row */}
        <View style={styles.row}>
          <View style={[commonStyles.inputContainer, styles.halfWidth]}>
            <Text style={commonStyles.inputLabel}>Date *</Text>
            <TouchableOpacity
              style={styles.inputWithIcon}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <View style={[commonStyles.input, styles.inputWithPadding, styles.pickerInput]}>
                <Text style={styles.pickerText}>{formatDate(date)}</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={[commonStyles.inputContainer, styles.halfWidth]}>
            <Text style={commonStyles.inputLabel}>Time *</Text>
            <TouchableOpacity
              style={styles.inputWithIcon}
              onPress={() => setShowTimePicker(true)}
            >
              <Ionicons name="time-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <View style={[commonStyles.input, styles.inputWithPadding, styles.pickerInput]}>
                <Text style={styles.pickerText}>{formatTime(time)}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Date Picker Modal */}
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onDateChange}
            minimumDate={new Date()}
          />
        )}

        {/* Time Picker Modal */}
        {showTimePicker && (
          <DateTimePicker
            value={time}
            mode="time"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={onTimeChange}
          />
        )}

        {/* Location */}
        <View style={commonStyles.inputContainer}>
          <Text style={commonStyles.inputLabel}>Location *</Text>
          <View style={styles.inputWithIcon}>
            <Ionicons name="location-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
            <TextInput
              placeholder="e.g. Grand Convention Center, NY"
              value={location}
              onChangeText={setLocation}
              style={[commonStyles.input, styles.inputWithPadding]}
            />
          </View>
        </View>

        {/* Price */}
        <View style={commonStyles.inputContainer}>
          <Text style={commonStyles.inputLabel}>Price</Text>
          <View style={styles.inputWithIcon}>
            <Text style={styles.currencySymbol}>$</Text>
            <TextInput
              placeholder="0.00"
              value={price}
              onChangeText={setPrice}
              keyboardType="decimal-pad"
              style={[commonStyles.input, styles.inputWithPadding]}
            />
          </View>
        </View>

        {/* Cover Image */}
        <View style={commonStyles.inputContainer}>
          <Text style={commonStyles.inputLabel}>Cover Image</Text>
          <TouchableOpacity style={styles.imageUpload} onPress={pickImage}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.uploadedImage} />
            ) : (
              <>
                <Ionicons name="cloud-upload-outline" size={32} color={colors.textLight} />
                <Text style={styles.uploadText}>Upload Image</Text>
              </>
            )}
          </TouchableOpacity>
          {imageUri && (
            <TouchableOpacity onPress={() => setImageUri(null)} style={styles.removeImageButton}>
              <Text style={styles.removeImageText}>Remove Image</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Description */}
        <View style={commonStyles.inputContainer}>
          <Text style={commonStyles.inputLabel}>About this event</Text>
          <TextInput
            placeholder="Describe your event..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            style={[commonStyles.input, styles.textArea]}
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity
          onPress={updateEvent}
          style={[commonStyles.buttonPrimary, styles.saveButton]}
        >
          <Text style={commonStyles.buttonPrimaryText}>Save Changes</Text>
        </TouchableOpacity>

        {/* Delete Button */}
        <TouchableOpacity
          onPress={deleteEvent}
          style={styles.deleteButton}
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
          <Text style={styles.deleteButtonText}>Delete Event</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  inputWithIcon: {
    position: 'relative',
    justifyContent: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: spacing.md,
    zIndex: 1,
  },
  currencySymbol: {
    position: 'absolute',
    left: spacing.md,
    zIndex: 1,
    ...typography.body,
    color: colors.textSecondary,
  },
  inputWithPadding: {
    paddingLeft: spacing.xxxl + spacing.sm,
  },
  pickerInput: {
    justifyContent: 'center',
  },
  pickerText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  imageUpload: {
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: borderRadius.md,
    paddingVertical: spacing.xxxl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 150,
  },
  uploadedImage: {
    width: '100%',
    height: 150,
    borderRadius: borderRadius.sm,
  },
  uploadText: {
    ...typography.bodySmall,
    marginTop: spacing.sm,
  },
  removeImageButton: {
    marginTop: spacing.sm,
    alignItems: 'center',
  },
  removeImageText: {
    ...typography.bodySmall,
    color: colors.error,
  },
  textArea: {
    height: 100,
    paddingTop: spacing.md,
  },
  saveButton: {
    marginTop: spacing.lg,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  deleteButtonText: {
    ...typography.body,
    color: colors.error,
    marginLeft: spacing.sm,
    fontWeight: '600',
  },
});
