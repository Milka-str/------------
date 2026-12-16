let digit = prompt('Пожалуйста, введите любое число');

let result = Number(digit);

if (Number.isNaN(result) || digit === null || digit.trim() === '') {
 alert('Ошибка: вы ввели не число');
} else {
 if (result % 2 === 0) {
 alert('Число четное');
    } else {
 alert('Число нечетное');
    }
}

// доп 2

let clientOS = 0; // 0 — iOS, 1 — Android

if (clientOS === 0) {
 console.log('Установите версию приложения для iOS по ссылке');
} else if (clientOS === 1) {
 console.log('Установите версию приложения для Android по ссылке');
} else {
 console.log('Неизвестная операционная система');
}


//доп 3 

let clientOS = 0; // 0 — iOS, 1 — Android
let clientDeviceYear = 2015;

if (clientDeviceYear >=2015) {
 if (clientOS === 0) {
 console.log('Установите версию приложения для iOS по ссылке');
 } else if (clientOS === 1) {
 console.log('Установите версию приложения для Android по ссылке');
 }
} else {
 if (clientOS === 0) {
 console.log('Установите облегченную версию приложения для iOS по ссылке');
 } else if (clientOS === 1) {
 console.log('Установите облегченную версию приложения для Android по ссылке');
 }
}
