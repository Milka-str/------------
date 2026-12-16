let password = 'мойпароль';

let UserPass = prompt('Введите пароль');

if (UserPass === password) {
 console.log("Пароль введен верно");
} else {
 console.log("Пароль введен неправильно");
}



let с = 2;

if (с > 0 && с < 10) {
 console.log('Верно');
} else {
 console.log('Неверно');
}



let d =50;
let e = 120;

if (d > 100 || e > 100) {
 console.log('Верно');
} else {
 console.log('Неверно');
}




let a = '2';
let b = '3';

alert(+a + +b);



let monthNumber = 12;

if (monthNumber >12) {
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



