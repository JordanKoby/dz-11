if (confirm("Почати тестування?")) {
  const elements = [
    [12, 47, 3, 25, 38, 6],
    [0, 19, 44, 7, 31, 22],
    [5, 50, 16, 9, 33, 28],
    [1, 41, 13, 6, 35, 20],
    [48, 10, 17, 2, 26, 39],
    [14, 8, 45, 30, 11, 23],
  ];
  // ==============================================================================
  let sumSecondQuarter = 0;
  for (let rowIndex = 0; rowIndex < elements.length / 2; rowIndex++) {
    for (let colIndex = 0; colIndex < elements[rowIndex].length / 2; colIndex++) {
      sumSecondQuarter += elements[rowIndex][colIndex];
    }
  }
  document.write(
    "1) номери рядків від 0 до половини, стовпці від 0 до половини <br>"
  );
  document.write(`сума елементів у вказаній області - ${sumSecondQuarter} <br>`);
  // ==============================================================================
  let sumFirstQuarter = 0;
  for (let rowIndex = 0; rowIndex < elements.length / 2; rowIndex++) {
    for (
      let colIndex = elements[rowIndex].length / 2;
      colIndex < elements[rowIndex].length;
      colIndex++
    ) {
      sumFirstQuarter += elements[rowIndex][colIndex];
    }
  }
  document.write(
    "2) номери рядків від 0 до половини, стовпці від половини до кінця <br>"
  );
  document.write(`сума елементів у вказаній області - ${sumFirstQuarter} <br>`);
  // ==============================================================================
  let sumFourthQuarter = 0;
  for (
    let rowIndex = elements.length / 2;
    rowIndex < elements.length;
    rowIndex++
  ) {
    for (let colIndex = 0; colIndex < elements[rowIndex].length / 2; colIndex++) {
      sumFourthQuarter += elements[rowIndex][colIndex];
    }
  }
  document.write(
    "3) номери рядків від половини до кінця, стовпці від 0 до половини <br>"
  );
  document.write(`сума елементів у вказаній області - ${sumFourthQuarter} <br>`);
  // ==============================================================================
  let sumThirdQuarter = 0;
  for (
    let rowIndex = elements.length / 2;
    rowIndex < elements.length;
    rowIndex++
  ) {
    for (
      let colIndex = elements[rowIndex].length / 2;
      colIndex < elements[rowIndex].length;
      colIndex++
    ) {
      sumThirdQuarter += elements[rowIndex][colIndex];
    }
  }
  document.write(
    "4) номери рядків від половини до кінця , стовпці від половини до кінця <br>"
  );
  document.write(`сума елементів у вказаній області - ${sumThirdQuarter} <br>`);
  // ==============================================================================
  let sumPairedLines = 0;
  for (let rowIndex = 1; rowIndex < elements.length; rowIndex += 2) {
    for (const el of elements[rowIndex]) {
      sumPairedLines += el;
    }
  }
  document.write(`5) Сума елементів парних рядків: ${sumPairedLines} <br>`);
  // ==============================================================================
  let sumOddColumns = 0;
  for (const row of elements) {
    for (let colIndex = 0; colIndex < row.length; colIndex += 2) {
      sumOddColumns += row[colIndex];
    }
  }
  document.write(`6) Сума елементів непарних стовпців: ${sumOddColumns} <br>`);
  // ==============================================================================
  let sumAlternatingParityMatrix = 0;
  for (let rowIndex = 0; rowIndex < elements.length; rowIndex ++) {
    for (let colIndex = 0; colIndex < elements[rowIndex].length; colIndex ++)
      if((rowIndex % 2 === 1 && colIndex % 2 === 0) || (rowIndex % 2 === 0 && colIndex % 2 === 1)) {
      sumAlternatingParityMatrix += elements[rowIndex][colIndex];
    }
  }
  document.write(
    `7) У парних рядках – непарні стовпці, у непарних – парні. Сума елементів: ${sumAlternatingParityMatrix}`
  );
}