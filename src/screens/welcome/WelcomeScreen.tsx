/* eslint-disable react-native/no-inline-styles */
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { RootStackParamList } from '../../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const WelcomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
      }}
    >
      <Image
        source={require('../../assets/images/welcome/Media(3).jpg')}
        style={{ width: '100%', height: '50%' }}
        resizeMode="cover"
      />

      {/* Get Started */}
      <TouchableOpacity
        style={{
          backgroundColor: '#101010',
          padding: 10,
          borderRadius: 8,
          marginTop: 20,
          width: '80%',
          alignItems: 'center',
        }}
        onPress={() => navigation.navigate('Onboarding')}
      >
        <Text style={{ color: '#fff', fontSize: 16 }}>Get Started</Text>
      </TouchableOpacity>

      {/* Sign In */}
      <TouchableOpacity
        style={{
          borderWidth: 2,
          borderColor: '#101010',
          padding: 10,
          borderRadius: 8,
          marginTop: 12,
          width: '80%',
          alignItems: 'center',
        }}
        onPress={() => navigation.navigate('SignIn')} // 👈 add করো
      >
        <Text style={{ color: '#101010', fontSize: 16 }}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;
