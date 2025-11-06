import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { useRecords } from '../../context/ExerciseRecordsContext';
import { AppColors } from '../../styles/colors';
import { s, vs } from 'react-native-size-matters';
import AppLineChart from './AppLineChart';

const PrevRecords = ({ exerciseName, inputType }) => {
  const { allRecords } = useRecords();

  const filteredAndSortedRecords = [...allRecords]
    .filter(record => record.exerciseName === exerciseName)
    .sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateA.getTime() - dateB.getTime();
    });

  let lineChartData = [];

  if (filteredAndSortedRecords.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Henüz bu egzersiz için kayıt bulunmuyor
        </Text>
      </View>
    );
  }

  if (inputType === 'weight') {
    lineChartData = filteredAndSortedRecords.map((record, index) => ({
      value: parseFloat(record.weight) || 0,
      label: `${index + 1}`,
      dataPointText: record.weight,
    }));
  } else if (inputType === 'duration') {
    lineChartData = filteredAndSortedRecords.map((record, index) => ({
      value: (record.duration || 0) * (record.setsCount || 1),
      label: `${index + 1}`,
      dataPointText: `${(record.duration || 0) * (record.setsCount || 1)}`,
    }));
  } else {
    lineChartData = filteredAndSortedRecords.map((record, index) => ({
      value: (record.repsCount || 0) * (record.setsCount || 1),
      label: `${index + 1}`,
      dataPointText: `${(record.repsCount || 0) * (record.setsCount || 1)}`,
    }));
  }

  return (
    <View style={styles.container}>
      <AppLineChart lineChartData={lineChartData} />
    </View>
  );
};

export default PrevRecords;

const styles = StyleSheet.create({
  container: {
    marginTop: vs(16),
    marginBottom: vs(16),
    marginRight: vs(56),
  },
  title: {
    fontSize: s(16),
    fontFamily: 'Roboto-SemiBold',
    color: AppColors.whiteColor,
    marginBottom: vs(12),
  },

  emptyContainer: {
    padding: vs(40),
    alignItems: 'center',
  },
  emptyText: {
    color: AppColors.lightGray,
    fontSize: s(14),
    fontFamily: 'Roboto-Regular',
    textAlign: 'center',
  },
});
