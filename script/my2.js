if (confirm("Почати тестування?")) {
  const profits = [
    [1200, 150, 1700, 1600, 1800, 220, 2000],
    [1400, 160, 1800, 1700, 185, 2300, 2100],
    [130, 1550, 175, 1650, 1900, 2400, 2200],
  ];
  // 1) загальний прибуток кожного магазину за тиждень;
  document.write("1) загальний прибуток кожного магазину за тиждень; <br>");
  profits.forEach((store, index) => {
    const total = store.reduce((prevSum, day) => prevSum + day, 0);
    document.write(`прибуток магазину №${index + 1} за тиждень: ${total} <br>`);
  });
  // 2) загальний прибуток усіх магазинів по дням (загальний прибуток усіх магазинів за понеділок, за вівторок, і т.д.);
  const days = [
    "Понеділок",
    "Вівторок",
    "Середу",
    "Четверг",
    "П'ятницю",
    "Суботу",
    "Неділю",
  ];
  let daysSum = [0, 0, 0, 0, 0, 0, 0];
  for (const weeks of profits) {
    for (let i = 0; i < 7; i++) {
      daysSum[i] += weeks[i];
    }
  }
  document.write("2) загальний прибуток усіх магазинів по дням <br>");
  for (let i = 0; i < 7; i++) {
    document.write(`прибуток магазину за ${days[i]}: ${daysSum[i]} <br>`);
  }
  // 3) загальний прибуток за робочі дні
  let sumProfitWorkingDays = 0;
  for (const weeks of profits) {
    for (let days = 0; days < 5; days++) {
      sumProfitWorkingDays += weeks[days];
    }
  }
  document.write(
    `3) загальний прибуток за робочі дні: ${sumProfitWorkingDays} <br>`
  );
  // // 4) загальний прибуток за вихідні дні
  let sumProfitWeekendDays = 0;
  for (const weeks of profits) {
    for (let days = 5; days < 7; days++) {
      sumProfitWeekendDays += weeks[days];
    }
  }
  document.write(
    `4) загальний прибуток за вихідні дні: ${sumProfitWeekendDays} <br>`
  );
  // 5) максимальний прибуток за середу
  let maxProfitOfWednesday = -Infinity;
  for (const weeks of profits) {
    for (let i = 2; i < 3; i++) {
      if (weeks[i] > maxProfitOfWednesday) maxProfitOfWednesday = weeks[i];
    }
  }
  document.write(
    `5) максимальний прибуток за середу ${maxProfitOfWednesday} <br>`
  );
  // 6) сформувати загальний список (одновимірний масив) зі значенням, які більші за 200
  const profitOver200 = profits.flat().filter((profit) => profit > 200);
  document.write(
    `6) сформувати загальний список (одновимірний масив) зі значенням, які більші за 200: ${profitOver200} <br>`
  );
  // 7) відсортувати кожен тиждень за зростанням
  document.write("7) відсортувати кожен тиждень за зростанням <br>");
  profits.forEach((store, index) => {
    const sorting = [...store].sort((a, b) => a - b);
    document.write(
      ` магазин №${index + 1} прибуток за зростанням: ${sorting} <br>`
    );
  });
  // 8) відсортувати тижні (рядки) за спаданням максимального елементи у цьому тижні (рядку), тобто при порівнянні рядків потрібно порівнювати максимальні елементи у кожному з цих рядків
  profits.forEach((week) => week.push(Math.max(...week)));
  profits.sort((week1, week2) => week2.at(-1) - week1.at(-1));
  profits.forEach((week) => week.pop());
  document.write(
    `8) Відсортовані тижні за спаданням максимального значення:<br>`
  );
  profits.forEach((week) => document.write(`${week} <br>`));
  // 9) упорядкувати тижні (рядки) за спаданням суми елементів у рядку (тобто при порівнянні двох рядків треба знайти суму кожного з рядків і порівнювати ці суми, на основі цих сум буде зрозуміло, який з елементів повинен іти раніше).
  profits.sort((a, b) => {
    let sumA = a.reduce((prevSum, el) => prevSum + el, 0);
    let sumB = b.reduce((prevSum, el) => prevSum + el, 0);
    return sumB - sumA;
  });
  document.write(
    `9) упорядкувати тижні (рядки) за спаданням суми елементів у рядку (тобто при порівнянні двох рядків треба знайти суму кожного з рядків і порівнювати ці суми, на основі цих сум буде зрозуміло, який з елементів повинен іти раніше). <br>`
  );
  profits.forEach((week) => document.write(`${week} <br>`));
}
