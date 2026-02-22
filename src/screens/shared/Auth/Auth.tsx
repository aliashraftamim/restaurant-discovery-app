/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { authStyles } from './authStyles';

// Field config type
export type FieldConfig = {
  name: string;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
};

type AuthProps = {
  heading?: string;
  subHeading?: string;
  fields: FieldConfig[];
  submitLabel: string;
  onSubmit: (values: Record<string, string>) => void;
  onValuesChange?: (values: Record<string, string>) => void;
  footerText?: string;
  footerActionLabel?: string;
  onFooterAction?: () => void;
  middleContent?: React.ReactNode;
  bottomContent?: React.ReactNode;
};
const Auth = ({
  heading,
  subHeading,
  fields,
  submitLabel,
  onSubmit,
  onValuesChange,
  footerText,
  footerActionLabel,
  onFooterAction,
  middleContent,
  bottomContent,
}: AuthProps) => {
  const initialValues = fields.reduce((acc, field) => {
    acc[field.name] = '';
    return acc;
  }, {} as Record<string, string>);
  const [focused, setFocused] = useState<string | null>(null);
  const [values, setValues] = useState<Record<string, string>>(initialValues);

  useEffect(() => {
    onValuesChange?.(values);
  }, [onValuesChange, values]);

  const handleChange = (name: string, text: string) => {
    setValues(prev => ({ ...prev, [name]: text }));
  };

  return (
    <KeyboardAvoidingView
      style={authStyles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Image
          source={require('../../../assets/screenLogo/screen-logo.png')}
          style={authStyles.logo}
        />
        {heading && <Text style={authStyles.heading}>{heading}</Text>}
        {subHeading && <Text style={authStyles.subHeading}>{subHeading}</Text>}
      </View>

      {fields.map(field => (
        <TextInput
          key={field.name}
          style={[
            authStyles.input,
            focused === field.name && authStyles.inputActive,
          ]}
          placeholder={field.placeholder}
          placeholderTextColor="#999"
          secureTextEntry={field.secureTextEntry ?? false}
          keyboardType={field.keyboardType ?? 'default'}
          value={values[field.name]}
          onChangeText={text => handleChange(field.name, text)}
          onFocus={() => setFocused(field.name)}
          onBlur={() => setFocused(null)}
        />
      ))}
      {middleContent && <View>{middleContent}</View>}

      <TouchableOpacity
        style={authStyles.button}
        onPress={() => onSubmit(values)}
      >
        <Text style={authStyles.buttonText}>{submitLabel}</Text>
      </TouchableOpacity>

      {bottomContent && <View>{bottomContent}</View>}

      {footerText && (
        <View style={authStyles.footer}>
          <Text style={authStyles.footerText}>{footerText} </Text>
          {footerActionLabel && (
            <TouchableOpacity onPress={onFooterAction}>
              <Text style={authStyles.footerAction}>{footerActionLabel}</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </KeyboardAvoidingView>
  );
};

export default Auth;
