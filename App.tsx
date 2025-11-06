import { useEffect, useCallback, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Dimensions, StyleSheet, View } from 'react-native';
import StackNavigation from './src/navigation/StackNavigation';
import { FavoritesProvider } from './src/context/FavouritesContext';
import { RecordsProvider } from './src/context/ExerciseRecordsContext';
import {
  ProfileContextProvider,
  useProfile,
} from './src/context/ProfileContext';
import OnboardingScreen from './src/screens/OnboardingScreen';
import { LocaleConfig } from 'react-native-calendars';
import CustomSpinner from './src/components/Spinner/CustomSpinner';
import { AppColors } from './src/styles/colors';
import BootSplash from 'react-native-bootsplash';

if (__DEV__) {
  require('./ReactotronConfig');
}

LocaleConfig.locales['tr'] = {
  monthNames: [
    'Ocak',
    'Şubat',
    'Mart',
    'Nisan',
    'Mayıs',
    'Haziran',
    'Temmuz',
    'Ağustos',
    'Eylül',
    'Ekim',
    'Kasım',
    'Aralık',
  ],
  monthNamesShort: [
    'Oca',
    'Şub',
    'Mar',
    'Nis',
    'May',
    'Haz',
    'Tem',
    'Ağu',
    'Eyl',
    'Eki',
    'Kas',
    'Ara',
  ],
  dayNames: [
    'Pazar',
    'Pazartesi',
    'Salı',
    'Çarşamba',
    'Perşembe',
    'Cuma',
    'Cumartesi',
  ],
  dayNamesShort: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
  today: 'Bugün',
};
LocaleConfig.defaultLocale = 'tr';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [dimensions, setDimensions] = useState({ width, height });

  useEffect(() => {
    const init = async () => {};

    init().finally(async () => {
      await BootSplash.hide({ fade: true });
      console.log('BootSplash has been hidden successfully');
    });
  }, []);

  useEffect(() => {
    const prepareApp = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (error) {
        console.error('App initialization error:', error);
      } finally {
        setAppIsReady(true);
      }
    };

    prepareApp();

    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions({ width: window.width, height: window.height });
    });

    return () => subscription?.remove();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      try {
        setTimeout(() => {
          setDimensions(Dimensions.get('window'));
        }, 50);
      } catch (error) {
        console.error('Error in onLayoutRootView:', error);
      }
    }
  }, [appIsReady]);

  if (!appIsReady) {
    return (
      <View style={styles.loadingContainer}>
        <CustomSpinner />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { width: dimensions.width, height: dimensions.height },
      ]}
      onLayout={onLayoutRootView}
    >
      <ProfileContextProvider>
        <RecordsProvider>
          <FavoritesProvider>
            <AppContent />
          </FavoritesProvider>
        </RecordsProvider>
      </ProfileContextProvider>
    </View>
  );
}

const AppContent = () => {
  const { isOnboardingCompleted, isLoading } = useProfile();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <CustomSpinner />
      </View>
    );
  }

  if (!isOnboardingCompleted()) {
    return <OnboardingScreen />;
  }

  return (
    <NavigationContainer>
      <StackNavigation />
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.blackBgColor,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#161616',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
