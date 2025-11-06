import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useRef, useState } from 'react';
import { AppColors } from '../../styles/colors';
import { LineChart } from 'react-native-gifted-charts';
import { s, vs } from 'react-native-size-matters';

const AppLineChart = ({ lineChartData }) => {
  const maxValue = Math.max(...lineChartData.map(d => d.value));
  const yAxisMax = Math.ceil(maxValue * 1.2);

  const scrollRef = useRef(null);
  const [currentPosition, setCurrentPosition] = useState(0);

  const scrollStep = s(100);

  const totalWidth = lineChartData.length * s(35);
  const visibleWidth = s(280);
  const maxScrollPosition = Math.max(0, totalWidth - visibleWidth);

  const scrollForward = () => {
    const newPosition = Math.min(
      currentPosition + scrollStep,
      maxScrollPosition,
    );
    scrollRef.current?.scrollTo({ x: newPosition, animated: true });
    setCurrentPosition(newPosition);
  };

  const scrollBackward = () => {
    const newPosition = Math.max(currentPosition - scrollStep, 0);
    scrollRef.current?.scrollTo({ x: newPosition, animated: true });
    setCurrentPosition(newPosition);
  };

  return (
    <View style={styles.chartWrapper}>
      <LineChart
        scrollRef={scrollRef}
        data={lineChartData}
        width={s(280)}
        height={vs(200)}
        curved
        areaChart
        color={AppColors.limeGreenColor}
        startFillColor={AppColors.limeGreenColor}
        endFillColor={AppColors.limeGreenColor}
        startOpacity={0.9}
        endOpacity={0.2}
        hideDataPoints={false}
        dataPointsColor={AppColors.limeGreenColor}
        dataPointsRadius={4}
        dataPointsHeight={8}
        dataPointsWidth={8}
        hideRules={false}
        rulesColor="rgba(255,255,255,0.1)"
        rulesType="solid"
        xAxisColor="rgba(255,255,255,0.2)"
        yAxisColor="rgba(255,255,255,0.2)"
        yAxisTextStyle={{ color: AppColors.lightGray, fontSize: s(9) }}
        xAxisLabelTextStyle={{ color: AppColors.lightGray, fontSize: s(9) }}
        showVerticalLines
        verticalLinesColor="rgba(255,255,255,0.05)"
        maxValue={yAxisMax}
        noOfSections={4}
        animateOnDataChange
        animationDuration={1000}
        yAxisOffset={0}
        yAxisLabelWidth={s(35)}
        scrollToEnd={false}
        scrollAnimation={true}
        pointerConfig={{
          pointerStripHeight: vs(200),
          pointerStripWidth: 1,
          pointerStripColor: 'rgba(255,255,255,0.3)',
          pointerStripUptoDataPoint: true,
          pointerColor: AppColors.limeGreenColor,
          radius: 3,
          pointerLabelWidth: s(32),
          pointerLabelHeight: vs(25),
          activatePointersOnLongPress: false,
          autoAdjustPointerLabelPosition: false,
          shiftPointerLabelX: -s(10),
          shiftPointerLabelY: -vs(15),
          pointerLabelComponent: items => {
            return (
              <View style={styles.pointerLabel}>
                <Text style={styles.pointerText}>{items[0]?.value || ''}</Text>
              </View>
            );
          },
        }}
        initialSpacing={s(20)}
        spacing={s(35)}
        backgroundColor={AppColors.grayBgColor}
        containerStyle={styles.chartContainer}
      />

      {/* Sol Ok Butonu */}
      {currentPosition > 0 && (
        <TouchableOpacity
          style={[styles.arrowButton, styles.leftArrow]}
          onPress={scrollBackward}
          activeOpacity={0.7}
        >
          <Text style={styles.arrowText}>‹</Text>
        </TouchableOpacity>
      )}

      {/* Sağ Ok Butonu */}
      {currentPosition < maxScrollPosition && (
        <TouchableOpacity
          style={[styles.arrowButton, styles.rightArrow]}
          onPress={scrollForward}
          activeOpacity={0.7}
        >
          <Text style={styles.arrowText}>›</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default AppLineChart;

const styles = StyleSheet.create({
  chartWrapper: {
    position: 'relative',
  },

  arrowButton: {
    position: 'absolute',
    top: '50%',
    width: s(35),
    height: s(35),
    borderRadius: s(17.5),
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppColors.limeGreenColor,
    zIndex: 10,
  },

  leftArrow: {
    left: s(5),
    transform: [{ translateY: -s(17.5) }],
  },

  rightArrow: {
    right: s(5),
    transform: [{ translateY: -s(17.5) }],
  },

  arrowText: {
    color: AppColors.limeGreenColor,
    fontSize: s(24),
    fontWeight: 'bold',
    marginTop: -s(2),
  },

  pointerLabel: {
    backgroundColor: AppColors.blackBgColor,
    paddingVertical: vs(3),
    borderRadius: s(4),
    borderWidth: 1,
    borderColor: AppColors.limeGreenColor,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: s(32),
  },

  pointerText: {
    color: AppColors.whiteColor,
    fontSize: s(10),
    fontFamily: 'Roboto-Bold',
  },

  chartContainer: {
    borderRadius: s(12),
    paddingVertical: vs(12),
    paddingHorizontal: s(4),
    paddingLeft: s(8),
  },
});
