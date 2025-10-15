import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import React, { FC } from 'react';
import { useNavigation } from '@react-navigation/native';
import Feather from '@react-native-vector-icons/feather';
import { s, vs } from 'react-native-size-matters';

interface GoBackButtonProps {
  style?: StyleProp<ViewStyle>;
  size?: number;
}

const GoBackButton: FC<GoBackButtonProps> = ({ style, size }) => {
  const navigation = useNavigation();

  const goBack = () => {
    navigation.goBack();
  };
  return (
    <Feather
      name="arrow-left"
      size={size ? size : 24}
      color="white"
      onPress={goBack}
      style={[style, styles.goBackBtn]}
    />
  );
};

export default GoBackButton;

const styles = StyleSheet.create({
  goBackBtn: {
    height: vs(24),
    width: s(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
