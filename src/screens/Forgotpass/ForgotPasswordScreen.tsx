import React from 'react';
import { TextInput, View } from 'react-native';
import { formStyles } from '../../styles/FormStyles';

const ForgotPasswordScreen = () => {
  return (
    <View style={formStyles.container}>
      
      <TextInput placeholder="Email" style={formStyles.input} />
    </View>
  );
};

export default ForgotPasswordScreen;
