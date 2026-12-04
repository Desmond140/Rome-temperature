//! Start by creating the variables for the data recorded
const day1TempF = 32;
const day2TempC = 25;
const day3TempF = 70;
const day4TempC = 18;
const day5TempF = 80;
const day6TempC = 15;
const day7TempF = 72;
const day8TempC = 28;
const day9TempF = 68;
const day10TempC = 20;
const day11TempF = 75;
const day12TempC = 23;
const day13TempF = 82;
const day14TempC = 30;
const day15TempF = 65;
const day16TempC = 22;
const day17TempF = 77;
const day18TempC = 26;
const day19TempF = 78;
const day20TempC = 24;
const day21TempF = 73;
const day22TempC = 21;
const day23TempF = 79;
const day24TempC = 27;
const day25TempF = 71;
const day26TempC = 19;
const day27TempF = 74;
const day28TempC = 17;
const day29TempF = 76;
const day30TempC = 29;
//* Then work on the conversion of the temperature from Celsius to Fahrenheit (or viceversa)
const day1TempCelsius = (day1TempF - 32) * 5 / 9;
const day2TempCelsius = day2TempC;
const day3TempCelsius = (day3TempF - 32) * 5 / 9;
const day4TempCelsius = day4TempC;
const day5TempCelsius = (day5TempF - 32) * 5 / 9;
const day6TempCelsius = day6TempC;
const day7TempCelsius = (day7TempF - 32) * 5 / 9;
const day8TempCelsius = day8TempC;
const day9TempCelsius = (day9TempF - 32) * 5 / 9;
const day10TempCelsius = day10TempC;
const day11TempCelsius = (day11TempF - 32) * 5 / 9;
const day12TempCelsius = day12TempC;
const day13TempCelsius = (day13TempF - 32) * 5 / 9;
const day14TempCelsius = day14TempC;
const day15TempCelsius = (day15TempF - 32) * 5 / 9;
const day16TempCelsius = day16TempC;
const day17TempCelsius = (day17TempF - 32) * 5 / 9;
const day18TempCelsius = day18TempC;
const day19TempCelsius = (day19TempF - 32) * 5 / 9;
const day20TempCelsius = day20TempC;
const day21TempCelsius = (day21TempF - 32) * 5 / 9;
const day22TempCelsius = day22TempC;
const day23TempCelsius = (day23TempF - 32) * 5 / 9;
const day24TempCelsius = day24TempC;
const day25TempCelsius = (day25TempF - 32) * 5 / 9;
const day26TempCelsius = day26TempC;
const day27TempCelsius = (day27TempF - 32) * 5 / 9;
const day28TempCelsius = day28TempC;
const day29TempCelsius = (day29TempF - 32) * 5 / 9;
const day30TempCelsius = day30TempC;

//! Start the calculation of the total temperatures
const tot_temperature_in_celsius =
  day1TempCelsius + day2TempCelsius + day3TempCelsius + day4TempCelsius +
  day5TempCelsius + day6TempCelsius + day7TempCelsius + day8TempCelsius +
  day9TempCelsius + day10TempCelsius + day11TempCelsius + day12TempCelsius +
  day13TempCelsius + day14TempCelsius + day15TempCelsius + day16TempCelsius +
  day17TempCelsius + day18TempCelsius + day19TempCelsius + day20TempCelsius +
  day21TempCelsius + day22TempCelsius + day23TempCelsius + day24TempCelsius +
  day25TempCelsius + day26TempCelsius + day27TempCelsius + day28TempCelsius +
  day29TempCelsius + day30TempCelsius;
//* Then apply the conversion to calculate the total in the other unit of measurement
const tot_temperature_in_fahrenheit =
  day1TempF + ((day2TempC * 9 / 5) + 32) +
  day3TempF + ((day4TempC * 9 / 5) + 32) +
  day5TempF + ((day6TempC * 9 / 5) + 32) +
  day7TempF + ((day8TempC * 9 / 5) + 32) +
  day9TempF + ((day10TempC * 9 / 5) + 32) +
  day11TempF + ((day12TempC * 9 / 5) + 32) +
  day13TempF + ((day14TempC * 9 / 5) + 32) +
  day15TempF + ((day16TempC * 9 / 5) + 32) +
  day17TempF + ((day18TempC * 9 / 5) + 32) +
  day19TempF + ((day20TempC * 9 / 5) + 32) +
  day21TempF + ((day22TempC * 9 / 5) + 32) +
  day23TempF + ((day24TempC * 9 / 5) + 32) +
  day25TempF + ((day26TempC * 9 / 5) + 32) +
  day27TempF + ((day28TempC * 9 / 5) + 32) +
  day29TempF + ((day30TempC * 9 / 5) + 32);
//* Call the variables: tot_temperature_in_fahrenheit and tot_temperature_in_celsius
//! Start the calculation of the average temperatures
const avg_temperature_in_celsius = tot_temperature_in_celsius / 30;
const avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / 30;
//* Call the variables: avg_temperature_in_fahrenheit and avg_temperature_in_celsius
//! Console.log the results for your own inspection if you'd like
console.log(tot_temperature_in_fahrenheit, tot_temperature_in_celsius);
console.log(avg_temperature_in_fahrenheit, avg_temperature_in_celsius);
//! After creating the four variables mentioned above, uncomment the following lines
//* This way you can export them to the test file, this is essential for the tests to work

module.exports = {
    tot_temperature_in_fahrenheit,
    tot_temperature_in_celsius,
    avg_temperature_in_fahrenheit,
    avg_temperature_in_celsius
};