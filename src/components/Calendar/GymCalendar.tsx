import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import Modal from 'react-native-modal';
import { AppColors } from '../../styles/colors';
import { s, vs } from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native';
import AppButton from '../Button/AppButton';
import { Feather } from '@react-native-vector-icons/feather';
import { allExercises } from '../../data/AllExercises';

interface GymCalendarProps {
  records: any[];
  removeRecord: (id: string) => void;
  exercisesList: any[];
}

const { width, height } = Dimensions.get('window');

const GymCalendar = ({
  records,
  removeRecord,
  exercisesList,
}: GymCalendarProps) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [isWorkoutModalVisible, setWorkoutModalVisible] = useState(false);
  const [isNoWorkoutModalVisible, setNoWorkoutModalVisible] = useState(false);
  const [workoutData, setWorkoutData] = useState({});
  const [calendarHeight, setCalendarHeight] = useState(vs(350));

  const navigation = useNavigation();

  useEffect(() => {
    const calculateCalendarHeight = () => {
      const baseHeight = height * 0.45;
      const minHeight = vs(320);
      const maxHeight = vs(420);

      let responsiveHeight;
      if (width < 350) {
        responsiveHeight = baseHeight * 0.85;
      } else if (width > 400) {
        responsiveHeight = baseHeight * 1.1;
      } else {
        responsiveHeight = baseHeight;
      }

      const finalHeight = Math.max(
        minHeight,
        Math.min(maxHeight, responsiveHeight),
      );
      setCalendarHeight(finalHeight);
    };

    calculateCalendarHeight();

    const subscription = Dimensions.addEventListener(
      'change',
      calculateCalendarHeight,
    );

    return () => subscription?.remove();
  }, []);

  useEffect(() => {
    setWorkoutData(records);
  }, [records]);

  const markedDates = useMemo(() => {
    const marked = {};
    Object.keys(workoutData).forEach(date => {
      marked[date] = {
        customStyles: {
          container: {
            backgroundColor: AppColors.limeGreenColor,
            borderRadius: 4,
            elevation: 2,
          },
          text: {
            color: AppColors.blackBgColor,
          },
        },
      };
    });
    return marked;
  }, [workoutData]);

  const isDateInFuture = useCallback(dateString => {
    const selectedDate = new Date(dateString);
    const today = new Date();
    selectedDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    return selectedDate > today;
  }, []);

  const onDayPress = useCallback(
    day => {
      const dateString = day.dateString;

      if (isDateInFuture(dateString)) {
        return;
      }

      setSelectedDate(dateString);

      if (workoutData[dateString] && workoutData[dateString].length > 0) {
        setWorkoutModalVisible(true);
      } else {
        setNoWorkoutModalVisible(true);
      }
    },
    [workoutData, isDateInFuture],
  );

  const formatDate = useCallback(dateString => {
    const date = new Date(dateString);
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    };
    return date.toLocaleDateString('tr-TR', options);
  }, []);

  const handleDeleteRecord = useCallback(
    async itemId => {
      await removeRecord(itemId);

      setWorkoutData(prevData => {
        const updatedData = { ...prevData };

        if (updatedData[selectedDate]) {
          updatedData[selectedDate] = updatedData[selectedDate].filter(
            workout => workout.id !== itemId,
          );

          if (updatedData[selectedDate].length === 0) {
            delete updatedData[selectedDate];
            setWorkoutModalVisible(false);
          }
        }

        return updatedData;
      });
    },
    [selectedDate, removeRecord],
  );

  const navigateExerciseDetail = useCallback(
    ({ item }) => {
      const exerciseName = item.exercise || item.exerciseName || item.name;

      const matchedExercise = allExercises?.find(
        exercise => exercise.name.toLowerCase() === exerciseName?.toLowerCase(),
      );

      setWorkoutModalVisible(false);

      if (matchedExercise) {
        setTimeout(() => {
          navigation.navigate(
            'DetailScreen' as never,
            matchedExercise as never,
          );
        }, 600);
      } else {
        const defaultExerciseData = {
          name: exerciseName || 'Bilinmeyen Egzersiz',
          subtitle: 'Egzersiz detayları',
          type: 'Genel',
          difficulty: 'Orta',
          animationSource: 'default',
          inputType: 'weight',
          id: item.id || Date.now().toString(),
        };

        navigation.navigate(
          'DetailScreen' as never,
          defaultExerciseData as never,
        );
      }
    },
    [navigation],
  );

  const addBtnHandle = useCallback(() => {
    setWorkoutModalVisible(false);
    navigation.navigate('AddExerciseScreen', { date: selectedDate });
  }, [selectedDate, navigation]);

  const renderWorkoutItem = useCallback(
    ({ item }) => {
      const exerciseName = item.exercise || item.exerciseName || item.name;
      const matchedExercise = allExercises?.find(
        exercise => exercise.name.toLowerCase() === exerciseName?.toLowerCase(),
      );
      const inputType = matchedExercise?.inputType || 'weight';

      let workoutDetails;
      let durationUnit;

      if (inputType === 'duration') {
        durationUnit = exerciseName === 'Koşu Bandı' ? 'dk' : 'sn';
        workoutDetails = `Toplam Süre: ${item.duration || '0'} ${durationUnit}`;
      } else if (inputType === 'reps') {
        workoutDetails = `${item.sets} set × ${item.reps} tekrar`;
      } else {
        workoutDetails = `${item.sets} set × ${item.reps} tekrar - ${item.weight}kg`;
      }

      return (
        <TouchableOpacity
          style={styles.workoutItem}
          onPress={() => navigateExerciseDetail({ item })}
        >
          <Text style={styles.exerciseName}>{item.exercise}</Text>
          <Text style={styles.workoutDetails}>{workoutDetails}</Text>

          <AppButton
            onPress={() => handleDeleteRecord(item.id)}
            title={
              <Feather name="trash-2" size={24} color={AppColors.grayBgColor} />
            }
            style={styles.deleteBtn}
          />
        </TouchableOpacity>
      );
    },
    [navigateExerciseDetail, handleDeleteRecord],
  );

  const selectedWorkouts = useMemo(() => {
    return workoutData[selectedDate] || [];
  }, [workoutData, selectedDate]);

  return (
    <View style={styles.container}>
      <View style={[styles.calendarContainer, { height: calendarHeight }]}>
        <Calendar
          onDayPress={onDayPress}
          markedDates={markedDates}
          markingType={'custom'}
          monthFormat={'MMMM yyyy'}
          locale="tr"
          hideExtraDays={false}
          showSixWeeks={true}
          theme={{
            backgroundColor: AppColors.blackBgColor,
            calendarBackground: AppColors.grayBgColor,
            textSectionTitleColor: '#b6c1cd',
            selectedDayBackgroundColor: AppColors.lightGray,
            selectedDayTextColor: '#ffffff',
            todayTextColor: AppColors.lightGray,
            dayTextColor: AppColors.limeGreenColor,
            textDisabledColor: '#d9e1e8',
            dotColor: '#00adf5',
            selectedDotColor: '#ffffff',
            arrowColor: AppColors.limeGreenColor,
            disabledArrowColor: '#d9e1e8',
            monthTextColor: AppColors.limeGreenColor,
            indicatorColor: 'blue',
            textDayFontFamily: 'Roboto-Regular',
            textMonthFontFamily: 'Roboto-Bold',
            textDayHeaderFontFamily: 'Roboto-Medium',
            textDayFontWeight: '300',
            textMonthFontWeight: 'bold',
            textDayHeaderFontWeight: '300',
            textDayFontSize: width < 350 ? 12 : 14,
            textMonthFontSize: width < 350 ? 14 : 16,
            textDayHeaderFontSize: width < 350 ? 10 : 12,
          }}
        />
      </View>

      {/* Workout Modal */}
      <Modal
        isVisible={isWorkoutModalVisible}
        onBackdropPress={() => setWorkoutModalVisible(false)}
        onBackButtonPress={() => setWorkoutModalVisible(false)}
        onModalHide={() => setSelectedDate('')}
        style={styles.modal}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        animationInTiming={300}
        animationOutTiming={300}
        backdropTransitionInTiming={300}
        backdropTransitionOutTiming={300}
        useNativeDriver={true}
        hideModalContentWhileAnimating={true}
        backdropOpacity={0.6}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>{formatDate(selectedDate)}</Text>
          <Text style={styles.modalSubtitle}>Yapılan Egzersizler</Text>

          {selectedWorkouts.length > 0 ? (
            <FlatList
              data={selectedWorkouts}
              renderItem={renderWorkoutItem}
              keyExtractor={(item, index) => `${item.id}-${index}`}
              style={styles.workoutList}
              showsVerticalScrollIndicator={false}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              windowSize={5}
            />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Egzersiz bulunamadı</Text>
            </View>
          )}

          <View style={styles.btnContainer}>
            <AppButton
              onPress={addBtnHandle}
              title="Egzersiz Ekle"
              style={styles.addBtn}
              textStyle={styles.addBtnText}
            />
          </View>

          <TouchableOpacity
            style={styles.closeButtonContainer}
            onPress={() => setWorkoutModalVisible(false)}
          >
            <Text style={styles.closeButton}>Kapat</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* No Workout Modal */}
      <Modal
        isVisible={isNoWorkoutModalVisible}
        onBackdropPress={() => setNoWorkoutModalVisible(false)}
        onBackButtonPress={() => setNoWorkoutModalVisible(false)}
        onModalHide={() => setSelectedDate('')}
        style={styles.modal}
        animationIn="zoomIn"
        animationOut="zoomOut"
        animationInTiming={300}
        animationOutTiming={300}
        useNativeDriver={true}
        hideModalContentWhileAnimating={true}
        backdropOpacity={0.6}
      >
        <View style={styles.noWorkoutModalContent}>
          <Text style={styles.noWorkoutIcon}>💪</Text>
          <Text style={styles.modalTitle}>{formatDate(selectedDate)}</Text>
          <Text style={styles.noWorkoutMessage}>
            Bu tarihte henüz egzersiz kaydı bulunmuyor.
          </Text>

          <View style={styles.noWorkoutButtonContainer}>
            <TouchableOpacity
              style={styles.addWorkoutButton}
              onPress={() => {
                setNoWorkoutModalVisible(false);
                setTimeout(() => {
                  navigation.navigate('AddExerciseScreen', {
                    date: selectedDate,
                  });
                }, 300);
              }}
            >
              <Text style={styles.addWorkoutButtonText}>Egzersiz Ekle</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setNoWorkoutModalVisible(false)}
            >
              <Text style={styles.cancelButtonText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: s(12),
  },
  calendarContainer: {
    width: s(296),
    backgroundColor: AppColors.grayBgColor,
    overflow: 'hidden',
    borderRadius: s(8),
  },
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 0,
  },
  modalContent: {
    backgroundColor: AppColors.whiteColor,
    padding: s(20),
    borderRadius: s(10),
    width: '90%',
    maxHeight: '70%',
  },
  noWorkoutModalContent: {
    backgroundColor: AppColors.whiteColor,
    padding: s(24),
    borderRadius: s(12),
    width: '85%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: s(16),
    fontFamily: 'Roboto-SemiBold',
    marginBottom: vs(8),
    textAlign: 'center',
    color: '#333',
  },
  modalSubtitle: {
    fontSize: s(14),
    fontFamily: 'Roboto-Medium',
    marginBottom: vs(12),
    textAlign: 'center',
    color: AppColors.limeGreenColor,
  },
  workoutList: {
    maxHeight: vs(300),
  },
  workoutItem: {
    backgroundColor: AppColors.grayBgColor,
    padding: s(12),
    marginVertical: s(5),
    borderRadius: s(8),
    borderLeftWidth: s(4),
    borderLeftColor: AppColors.limeGreenColor,
  },
  exerciseName: {
    fontSize: s(14),
    fontWeight: 'bold',
    color: AppColors.whiteColor,
    marginBottom: s(5),
  },
  workoutDetails: {
    fontSize: s(12),
    color: AppColors.lightGray,
  },
  closeButtonContainer: {
    marginTop: vs(16),
    backgroundColor: AppColors.grayBgColor,
    paddingVertical: vs(10),
    borderRadius: s(8),
  },
  closeButton: {
    textAlign: 'center',
    color: AppColors.whiteColor,
    fontSize: s(14),
    fontWeight: 'bold',
  },
  noWorkoutIcon: {
    fontSize: s(48),
    marginBottom: vs(12),
  },
  noWorkoutMessage: {
    fontSize: s(14),
    textAlign: 'center',
    color: '#666',
    marginBottom: vs(8),
    fontFamily: 'Roboto-Regular',
  },
  noWorkoutButtonContainer: {
    width: '100%',
    gap: vs(10),
  },
  addWorkoutButton: {
    backgroundColor: AppColors.limeGreenColor,
    paddingVertical: vs(12),
    paddingHorizontal: s(24),
    borderRadius: s(8),
    alignItems: 'center',
  },
  addWorkoutButtonText: {
    color: AppColors.blackBgColor,
    fontSize: s(14),
    fontWeight: 'bold',
    fontFamily: 'Roboto-SemiBold',
  },
  cancelButton: {
    backgroundColor: AppColors.grayBgColor,
    paddingVertical: vs(12),
    paddingHorizontal: s(24),
    borderRadius: s(8),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelButtonText: {
    color: AppColors.whiteColor,
    fontSize: s(14),
    fontWeight: '500',
    fontFamily: 'Roboto-Medium',
  },
  btnContainer: {
    alignItems: 'center',
    marginTop: vs(12),
  },
  addBtn: {
    borderRadius: s(8),
    width: '100%',
    height: vs(36),
  },
  addBtnText: {
    fontWeight: '500',
    fontFamily: 'Roboto-Medium',
    fontSize: s(14),
    textAlign: 'center',
  },
  deleteBtn: {
    height: vs(36),
    width: vs(36),
    position: 'absolute',
    right: s(16),
    top: s(16),
  },
  emptyContainer: {
    padding: vs(20),
    alignItems: 'center',
  },
  emptyText: {
    fontSize: s(14),
    color: '#999',
    fontFamily: 'Roboto-Regular',
  },
});

export default GymCalendar;
