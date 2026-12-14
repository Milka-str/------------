let password = 'мойпароль';

let UserPass = prompt('Введите пароль');

if (UserPass === мойпароль) {
 console.log("Пароль введен верно");
} else {
 console.log("Пароль введен неправильно");
}

//дз №2

let с = 2;

if (с > 0 && с < 10) {
 console.log('Верно');
} else {
 console.log('Неверно');
}

//дз №3

let d =50;
let e = 120;

if (d > 100 || e > 100) {
 console.log('Верно');
} else {
 console.log('Неверно');
}

//дз №4

let a = '2';
let b = '3';

alert(+a + +b);


//дз №5

let monthNumber = 12;

if (monthNumber >12) {
 console.log('Номер месяца не допустим');
} else {
    switch (monthNumber) {
    case 12||1||2:
       console.log('Зима');
    break;
    case 3||4||5:
        console.log('Весна');
    break;
    case 6||7||8:
    
     console.log('Лето');
    break;
    default:
    console.log('Осень');
    }
}