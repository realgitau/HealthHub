import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, Layout } from '../../constants/theme';

interface VapiWidgetProps {
  visible: boolean;
  onClose: () => void;
}

// Construct the HTML content that will be loaded into the WebView
const vapiHtmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vapi AI Assistant</title>
  <style>
    body, html {
      margin: 0;
      padding: 0;
      height: 100%;
      overflow: hidden;
      background-color: #111827; /* Dark background to match theme */
    }
  </style>
</head>
<body>
  <vapi-widget
    public-key="a49833ba-b70e-4805-9242-4440ce952318"
    assistant-id="15abd0f3-33d1-4bb6-a9a7-f7a22c345a47"
    mode="voice"
    theme="dark"
    accent-color="#e24076"
    cta-button-color="#000000"
    cta-button-text-color="#ffffff"
    border-radius="medium"
    size="compact"
    position="bottom-right"
    title="TALK WITH AI"
    start-button-text="Start"
    end-button-text="End Call"
    voice-empty-message="Click the start button to talk to Health Hub AI Smart Assistant "
    chat-first-message="Hey, How can I help you today?"
    chat-placeholder="Type your message..."
    voice-show-transcript="true"
    consent-required="false"
  ></vapi-widget>
  
  <script src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js" async type="text/javascript"></script>
</body>
</html>
`;

const VapiWidget: React.FC<VapiWidgetProps> = ({ visible, onClose }) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AI Smart Assistant</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close-circle" size={28} color={Colors.text.secondary} />
          </TouchableOpacity>
        </View>
        <WebView
          source={{ html: vapiHtmlContent }}
          style={styles.webView}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          originWhitelist={['*']}
          startInLoadingState={true}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.accent} />
              <Text style={styles.loadingText}>Loading Assistant...</Text>
            </View>
          )}
        />
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[900],
    marginTop: 40,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.gray[800],
    borderBottomWidth: 1,
    borderBottomColor: Colors.gray[700],
  },
  headerTitle: {
    ...Typography.styles.h4,
    color: Colors.surface,
  },
  closeButton: {
    padding: Spacing.xs,
  },
  webView: {
    flex: 1,
    backgroundColor: Colors.gray[900],
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.gray[900],
  },
  loadingText: {
    ...Typography.styles.body1,
    color: Colors.text.inverse,
    marginTop: Spacing.sm,
  },
});

export default VapiWidget;