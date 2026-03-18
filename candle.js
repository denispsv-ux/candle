/* CSS Document */
//@version=5
indicator("De", overlay=true)

// Расчет параметров текущей свечи
current_body = math.abs(close - open)
total_range = high - low
is_bullish = close > open
is_bearish = close < open

// Условие: тело составляет более 70% от общего диапазона
body_to_range_ratio = current_body / total_range
is_strong_bullish = is_bullish and body_to_range_ratio >= 0.65

// Расчет диапазона предыдущих 5 свечей (high-low)
range1 = math.abs(high[1] - low[1])
range2 = math.abs(high[2] - low[2])
range3 = math.abs(high[3] - low[3])
range4 = math.abs(high[4] - low[4])
range5 = math.abs(high[5] - low[5])

// Средний диапазон предыдущих 5 свечей
avg_range = (range1 + range2 + range3 + range4 + range5) / 5

// Условие для зеленой подсветки: сильная бычья свеча (тело > 70% диапазона)
green_condition = is_strong_bullish

// Условие для оранжевой подсветки: тело > среднего диапазона И свеча медвежья
orange_condition = is_bearish and current_body > avg_range

// Применяем цвет к свечам
barcolor(green_condition ? color.green : orange_condition ? color.black : na)