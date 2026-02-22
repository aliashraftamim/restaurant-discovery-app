/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { View } from 'react-native';
import HomeBody from '../../components/home/HomeBody';
import HomeTop from '../../components/home/HomeTop';

const HomeScreen = () => {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <View
      style={{
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 60,
        backgroundColor: '#fff',
      }}
    >
      <HomeTop setSearchQuery={setSearchQuery} />
      <HomeBody searchQuery={searchQuery} />
    </View>
  );
};

export default HomeScreen;
