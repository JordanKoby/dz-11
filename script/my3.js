if (confirm("Почати тестування?")) {
  const size = 6;
  const ships = 5;
  let unexizedShips = ships;
  let ammunition = 10;
  let field = Array.from({ length: size }, () => Array(size).fill(0));
  let placed = 0;
  while (placed < ships) {
    const row = Math.floor(Math.random() * size);
    const col = Math.floor(Math.random() * size);
    if (field[row][col] === 0) {
      field[row][col] = 1;
      placed++;
    }
  }
  while (ammunition > 0 && unexizedShips > 0) {
    const colInput = prompt(
      `У вас ${ammunition} снарядів.\nВведіть номер рядка (0-5):`,
      "0"
    );
    const rowInput = prompt(
      `У вас ${ammunition} снарядів.\nВведіть номер стовпця (0-5):`,
      "0"
    );

    if (colInput === null || rowInput === null) {
      alert("Гру перервано.");
      break;
    }
    const col = parseInt(colInput);
    const row = parseInt(rowInput);

    if (field[row][col] === 1) {
      field[row][col] = 0;
      unexizedShips--;
      alert(`Влучили! Залишилось потопити ${unexizedShips} кораблів.`);
    } else {
      alert("Ви не влучили.");
    }

    ammunition--;
  }

  if (unexizedShips === 0) {
    alert("Вітаю! Ви потопили всі кораблі!");
  } else {
    alert("Снаряди закінчились. Ви програли.");
    let remaining = "Ось де залишились кораблі:\n";
    field.forEach((row) => {
      remaining += row.join(" ") + "\n";
    });
    alert(remaining);
  }
}
