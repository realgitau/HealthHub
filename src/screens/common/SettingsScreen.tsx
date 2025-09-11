import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import Button from '../../components/common/Button';

interface SettingsScreenProps {
  navigation: any;
  onLogout: () => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation, onLogout }) => {
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: onLogout,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="settings" size={64} color={Colors.accent} style={styles.icon} />
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.description}>
          App settings and configuration options would be available here
        </Text>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="primary"
            fullWidth
            leftIcon={<Ionicons name="log-out-outline" size={20} color={Colors.text.inverse} />}
          />
          
          <Button
            title="Go Back"
            onPress={() => navigation.goBack()}
            variant="outline"
            fullWidth
            style={styles.backButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Layout.screen.paddingHorizontal,
  },
  icon: {
    marginBottom: Spacing.lg,
  },
  title: {
    ...Typography.styles.h2,
    color: Colors.primaryDark,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  description: {
    ...Typography.styles.body1,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    maxWidth: '80%',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  },
  backButton: {
    marginTop: Spacing.md,
  },
});

export default SettingsScreen;
