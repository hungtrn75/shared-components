import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native-unistyles';

const Block = () => {
  return (
    <View style={styles.container}>
      <Text>Test Block</Text>
    </View>
  );
};

export default Block;

const styles = StyleSheet.create((theme) => {
  return {
    container: {
      backgroundColor: theme.colors.primary,
      width: 100,
      height: 100,
    },
  };
});
