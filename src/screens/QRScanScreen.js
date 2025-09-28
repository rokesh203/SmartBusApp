import React from 'react';
import QRCodeScanner from 'react-native-qrcode-scanner';

export default function QRScanScreen({ navigation }) {
  const onScan = e => {
    // Assume QR contains a busId or bus info URL
    const busId = e.data; // you may decode JSON if QR code is encoded so
    navigation.navigate('UserBusInfo', { busId });
  };

  return <QRCodeScanner onRead={onScan} showMarker={true} />;
}
