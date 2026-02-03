import { Ionicons } from "@expo/vector-icons";
import { useContext, useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { AuthContext } from "../context/AuthContext";
import { borderRadius, colors, commonStyles, spacing, typography } from "../styles/styles";

export default function LoginScreen() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [selectedRole, setSelectedRole] = useState(null); // 'user' or 'admin'

  const handleLogin = () => {
    if (username.trim() && selectedRole) {
      login(username.trim(), selectedRole);
    } else {
      alert('Please enter username and select a role');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* App Icon/Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="calendar" size={48} color={colors.primary} />
          </View>
          <Text style={styles.appName}>EventHub</Text>
        </View>

        {/* Welcome Text */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Welcome! 👋</Text>
          <Text style={styles.welcomeSubtitle}>Sign in to discover amazing events</Text>
        </View>

        {/* Login Form */}
        <View style={styles.formContainer}>
          <View style={commonStyles.inputContainer}>
            <Text style={commonStyles.inputLabel}>Username</Text>
            <View style={styles.inputWithIcon}>
              <Ionicons name="person-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <TextInput
                placeholder="Enter your username"
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                returnKeyType="done"
                style={[commonStyles.input, styles.inputWithPadding]}
              />
            </View>
          </View>

          {/* Role Selection */}
          <View style={styles.roleContainer}>
            <Text style={commonStyles.inputLabel}>Login as</Text>
            <View style={styles.roleButtons}>
              <TouchableOpacity
                style={[
                  styles.roleButton,
                  selectedRole === 'user' && styles.roleButtonActive
                ]}
                onPress={() => setSelectedRole('user')}
              >
                <Ionicons
                  name="person"
                  size={24}
                  color={selectedRole === 'user' ? colors.white : colors.primary}
                />
                <Text style={[
                  styles.roleButtonText,
                  selectedRole === 'user' && styles.roleButtonTextActive
                ]}>
                  User
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.roleButton,
                  selectedRole === 'admin' && styles.roleButtonActive
                ]}
                onPress={() => setSelectedRole('admin')}
              >
                <Ionicons
                  name="shield-checkmark"
                  size={24}
                  color={selectedRole === 'admin' ? colors.white : colors.primary}
                />
                <Text style={[
                  styles.roleButtonText,
                  selectedRole === 'admin' && styles.roleButtonTextActive
                ]}>
                  Admin
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleLogin}
            style={[
              commonStyles.buttonPrimary,
              (!username || !selectedRole) && styles.buttonDisabled
            ]}
            disabled={!username || !selectedRole}
          >
            <Text style={commonStyles.buttonPrimaryText}>Login</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>
          Discover, create, and manage events all in one place
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  appName: {
    ...typography.h1,
    color: colors.primary,
  },
  welcomeContainer: {
    marginBottom: spacing.xxxl,
  },
  welcomeTitle: {
    ...typography.h2,
    marginBottom: spacing.sm,
  },
  welcomeSubtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  formContainer: {
    marginBottom: spacing.xxxl,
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
  inputWithPadding: {
    paddingLeft: spacing.xxxl + spacing.sm,
  },
  roleContainer: {
    marginBottom: spacing.xl,
  },
  roleButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  roleButton: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  roleButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  roleButtonText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  roleButtonTextActive: {
    color: colors.white,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  footerText: {
    ...typography.bodySmall,
    textAlign: 'center',
    color: colors.textLight,
  },
});
