
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function SleepEnvironmentScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [cameraReady, setCameraReady] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);

  const cameraRef = useRef<CameraView>(null);

  async function handlePermission() {
    try {
      setErrorMessage("");
      const result = await requestPermission();

      if (!result.granted) {
        setErrorMessage(
          "Camera permission is required to capture your sleep environment."
        );
      }
    } catch {
      setErrorMessage("Unable to request camera permission.");
    }
  }

  async function takePhoto() {
    if (!cameraRef.current || !cameraReady || isCapturing) {
      return;
    }

    try {
      setErrorMessage("");
      setIsCapturing(true);

      const result = await cameraRef.current.takePictureAsync();

      if (result?.uri) {
        setPhoto(result.uri);
        setCameraReady(false);
      } else {
        setErrorMessage("No photo was captured. Please try again.");
      }
    } catch {
      setErrorMessage("Unable to capture a photo. Please try again.");
    } finally {
      setIsCapturing(false);
    }
  }

  function retakePhoto() {
    setPhoto(null);
    setCameraReady(false);
    setErrorMessage("");
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Sleep Environment</Text>

      <Text style={styles.description}>
        Take a picture of your bedroom to document lighting,
        room setup, and other conditions that may affect your sleep.
      </Text>

      {!permission ? (
        <Text>Checking camera permission...</Text>
      ) : !permission.granted ? (
        <View>
          <Text style={styles.description}>
            Camera access is needed to use this feature.
          </Text>

          {permission.canAskAgain ? (
            <TouchableOpacity
              style={styles.button}
              onPress={handlePermission}
            >
              <Text style={styles.buttonText}>
                Allow Camera Access
              </Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.description}>
              Please enable camera permission in your device settings.
            </Text>
          )}
        </View>
      ) : photo ? (
        <View>
          <Image source={{ uri: photo }} style={styles.camera} />

          <Text style={styles.success}>
            Sleep environment photo captured successfully.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={retakePhoto}
          >
            <Text style={styles.buttonText}>Retake Photo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"
            onCameraReady={() => setCameraReady(true)}
            onMountError={() => {
              setCameraReady(false);
              setErrorMessage("Camera is unavailable on this device.");
            }}
          />

          <TouchableOpacity
            style={[
              styles.button,
              (!cameraReady || isCapturing) && styles.disabledButton,
            ]}
            onPress={takePhoto}
            disabled={!cameraReady || isCapturing}
          >
            <Text style={styles.buttonText}>
              {isCapturing ? "Capturing..." : "Take Photo"}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {errorMessage ? (
        <Text style={styles.error}>{errorMessage}</Text>
      ) : null}

      <Text style={styles.note}>
        This photo provides additional context about your sleep
        environment. It does not measure sleep quality or diagnose
        sleep problems. Photos are not uploaded to the backend.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#F0F0F0",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: "#475569",
    marginBottom: 20,
  },
  camera: {
    width: "100%",
    height: 320,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 16,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  disabledButton: {
    opacity: 0.5,
  },
  success: {
    color: "#15803D",
    fontSize: 16,
    marginBottom: 16,
  },
  error: {
    color: "#DC2626",
    fontSize: 16,
    marginBottom: 16,
  },
  note: {
    color: "#475569",
    fontSize: 14,
    marginTop: 16,
  },
});
