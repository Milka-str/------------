"use strict";

var password = 'мойпароль';
var UserPass = prompt('Введите пароль');

if (UserPass === password) {
  console.log("Пароль введен верно");
} else {
  console.log("Пароль введен неправильно");
}

var с = 2;

if (с > 0 && с < 10) {
  console.log('Верно');
} else {
  console.log('Неверно');
}

var d = 50;
var e = 120;

if (d > 100 || e > 100) {
  console.log('Верно');
} else {
  console.log('Неверно');
}

var a = '2';
var b = '3';
alert(+a + +b);
var monthNumber = 12;

if (monthNumber > 12) {
  console.log('Номер месяца не допустим');
} else {
  switch (monthNumber) {
    case 12:
    case 1:
    case 2:
      console.log('Зима');
      break;

    case 3:
    case 4:
    case 5:
      console.log('Весна');
      break;

    case 6:
    case 7:
    case 8:
      console.log('Лето');
      break;

    default:
      console.log('Осень');
  }
}