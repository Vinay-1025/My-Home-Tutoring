import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { SafeStorage } from '../../context/AuthContext';
import { Card, Button } from '../../components/UI';
import { CheckCircle } from 'lucide-react-native';
import { COLORS } from '../../theme/constants';

export default function Scanner({ onComplete, onCancel }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | scanning | submitting | success | error
  const [failedPermanently, setFailedPermanently] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          {failedPermanently
            ? "Camera access is blocked. Please enable it in your device settings to continue."
            : "We need your permission to show the camera for attendance"}
        </Text>
        {failedPermanently ? (
          <Button 
            title="Open Settings" 
            onPress={() => {
              import('expo-linking').then(Linking => Linking.openSettings());
            }} 
          />
        ) : (
          <Button 
            title="Grant Permission" 
            onPress={async () => {
              console.log('Requesting camera permission...');
              const result = await requestPermission();
              console.log('Permission result:', result);
              if (!result.granted && !result.canAskAgain) {
                setFailedPermanently(true);
              }
            }} 
          />
        )}
      </View>
    );
  }

  const handleBarCodeScanned = async ({ type, data }) => {
    if (scanned) return;
    setScanned(true);
    setLoading(true);
    setStatus('submitting');

    try {
      let { status: locStatus } = await Location.requestForegroundPermissionsAsync();
      if (locStatus !== 'granted') {
        throw new Error('Permission to access location was denied');
      }

      let location = await Location.getCurrentPositionAsync({});
      let deviceId = await SafeStorage.getItemAsync('deviceId');
      
      const payload = {
        qrData: data,
        location: {
          lat: location.coords.latitude,
          lng: location.coords.longitude,
          accuracy: location.coords.accuracy,
        },
        deviceId: deviceId,
      };

      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      if (onComplete) onComplete(true);
    } catch (error) {
      setStatus('error');
      Alert.alert('Attendance Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'success') {
    return (
      <View style={styles.successContainer}>
        <View style={styles.successIconBg}>
          <CheckCircle size={80} color="#10b981" />
        </View>
        <Text style={styles.successTitle}>Success!</Text>
        <Text style={styles.successDesc}>
          Your attendance has been recorded successfully.
        </Text>
        <Button 
          title="Back to Dashboard" 
          onPress={() => setStatus('idle')} 
          style={styles.fullWidth}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
      />
      
      <View style={styles.overlay}>
        <View style={styles.scanFrame} />
        <Text style={styles.scanInstruction}>
          Align QR code within the frame
        </Text>
      </View>

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Verifying Attendance...</Text>
        </View>
      )}

      <TouchableOpacity 
        onPress={() => {
          if (onCancel) onCancel();
          else setScanned(false);
        }} 
        style={styles.cancelBtn}
      >
        <Text style={styles.cancelBtnText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  permissionText: {
    textAlign: 'center',
    fontSize: 18,
    color: COLORS.slate,
    marginBottom: 24,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    backgroundColor: '#fff',
  },
  successIconBg: {
    backgroundColor: COLORS.successLight,
    padding: 32,
    borderRadius: 999,
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 8,
  },
  successDesc: {
    textAlign: 'center',
    color: COLORS.slate,
    fontSize: 18,
    marginBottom: 32,
  },
  fullWidth: {
    width: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanFrame: {
    width: 256,
    height: 256,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 32,
  },
  scanInstruction: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 18,
    marginTop: 32,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 99,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 16,
  },
  cancelBtn: {
    position: 'absolute',
    bottom: 48,
    alignSelf: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  cancelBtnText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  }
});
