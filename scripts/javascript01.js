//practice 1

function add_up(num1, num2) {
    return num1 + num2;
}

console.log(add_up(5, 9));

//practice 2
function odd_even(value) {
    if (typeof value !== 'number') {
        return `invalid value the value is ${typeof value} expecting a number`;
    }
    return value % 2 === 0 ? true : false;
}

console.log(odd_even(4));

//practice 3
function bigestInArray(...numbers) {
    let arr_numbers = [...numbers];
    let bigNumber = arr_numbers[0];
    for(let i = 0; i < arr_numbers.length; i++){
        if(arr_numbers[i] > bigNumber){
            bigNumber = arr_numbers[i]
        }
    }
    return bigNumber
}

console.log(bigestInArray(10, 1, 2, 3, 4, 5, 60))

//practice 4
function charCount(value){
    let count = 0;
    for(let i = 0; i < value.length; i++){
        if(value[i] !== " "){
            count++
        }
    }
    return count
}

console.log(charCount('asffgf'))

//practice 5
function reverseString(value){
    let reversed = ''
    for(let i = value.length - 1; i >= 0; i--){
        reversed += value[i]
    }
    return reversed
}

console.log(reverseString('hello'))

//practice 6
function factoriel(value){
    let answer = 1;
    for(let i = value; i >= 1; i--){
        console.log(i)
        answer *= i
    }
    return answer
}

console.log(factoriel(5))

//practice 7

// function fizzBuzz(startNum, endNum){
//     for(let index = startNum; index <= endNum; index++){
//         if(index % 5 === 0 && index % 3 === 0){
//             console.log('fizz buzz')
//         }
//         else if(index % 3 === 0){
//             console.log('fizz')
//         }
//         else if(index % 5 === 0){
//             console.log('buzz')
//         }
//         else {
//             console.log(index)
//         }
//     }
// }

// console.log(fizzBuzz(1, 100))

//practice 8

function UserMOdel(firstname, lastname){
    this.firstname = firstname;
    this.lastname = lastname;
}

let user1 = new UserMOdel('mahyar', 'bandegie');
console.log(user1, user1.firstname, user1.lastname)

//practice 9

function addArray(...numbers) {
    let arr_numbers = [...numbers];
    let addup = 0
    for (let i = 0; i < arr_numbers.length; i++) {
        addup += arr_numbers[i]
    }
    return addup
}

console.log(addArray(1, 2, 3, 4, 5, 6, 7, 8, 9))

//practice 10

function voiceCharCount(str){
    let chars = ['a', 'e', 'i', 'o', 'u'];

    let count = 0;
    for(let index = 0; index < str.length; index++){
        for(let j = 0; j < chars.length; j++){
            if(chars[j] === str[index]){
                count++;
            }
        }
    }

    return count
}

console.log(voiceCharCount('hi veronica'))