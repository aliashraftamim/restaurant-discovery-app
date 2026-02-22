/* eslint-disable react-native/no-inline-styles */
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { NavigationProp } from '../../navigation/AppNavigator';
import { globalStyles } from '../../styles/Global';

const HomeTop = ({
  setSearchQuery,
}: {
  setSearchQuery: (text: string) => void;
}) => {
  const navigator = useNavigation<NavigationProp>();

  return (
    <View>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={globalStyles.iconButton}>
          <Image
            source={require('../../assets/screenLogo/screen-logo.png')}
            style={globalStyles.logo}
          />
        </View>

        {/* Profile Image */}
        <TouchableOpacity
          style={styles.profileImage}
          onPress={() => navigator.navigate('Profile')}
        >
          <Image
            source={require('../../assets/icons/profile.png')}
            style={styles.avatar}
          />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialIcons
          name="search"
          size={20}
          color="#999"
          style={{ marginRight: 8 }}
        />
        <TextInput
          placeholder="Search restaurants or dishes..."
          placeholderTextColor="#999"
          style={styles.searchInput}
          onChangeText={text => setSearchQuery(text)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  avatarGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  profileImage: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: 20,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#111',
  },
});

export default HomeTop;
