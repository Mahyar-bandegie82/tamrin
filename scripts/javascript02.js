//practice 11
function doubleWithMap(...rest) {
    return [...rest].map((elem) => {
        return elem * 2
    });
}

console.log(doubleWithMap(1, 2, 3, 4, 5, 6, 7, 8, 9))

//practice 12
function filterMoreThanTen(...rest) {
    return [...rest].filter((elem) => {
        return elem >= 10
    });
}

console.log(filterMoreThanTen(1, 2, 3, 40, 5, 6, 70, 8, 90))

//practice 13
function multiplyByReduce(...rest) {
    return [...rest].reduce((acemulator, current) => {
        return acemulator * current
    });
}

console.log(multiplyByReduce(1, 2, 3, 5))

//practice 14
function findObj(id, array) {
    return array.find((item) => {
        return item.id === id
    });
}

let test = [
    {
        id : '01',
        name : 'mahyar'
    },
    {
        id : '02',
        name : 'milad'
    },
    {
        id : '03',
        name : 'mohammad'
    }
]
console.log(findObj('03', test))

//practice 15
function filterExpensiveProduct(array) {
    return array.filter((elem) => {
        return elem.price >= 50
    });
}

let products = [
    {
        name : 'moz',
        price : 10
    },
    {
        name : 'ghosht',
        price : 70
    },
    {
        name : 'mamer',
        price : 40
    },
    {
        name : 'masi',
        price : 60
    },
]

console.log(filterExpensiveProduct(products))

//practice 16
function newUserNameArray(array) {
    return array.map((elem) => {
        return elem.username
    });
}

let names = [
    {
        id : '01',
        username : 'mahyar_b'
    },
    {
        id : '02',
        username : 'milad_a'
    },
    {
        id : '03',
        username : 'mohammad_m'
    }
]

console.log(newUserNameArray(names))

//practice 17
function palindromeCheckout(str) {
    return str.split('').reverse().join('') === str ? true : false
}

console.log(palindromeCheckout('ada'))

//practice 18
function spreadObj(obj1, obj2) {
    return {...obj1, ...obj2}
}

let ob1 = {
    name :  'mahyar',
    age : 22
}

let ob2 = {
    whieght :  '55',
    hieght : "220cm"
}
console.log(spreadObj(ob1 , ob2))

//practice 19
function changeONParse(str){
    let new_obj = JSON.parse(str)
    new_obj.age += 1
    return JSON.stringify(new_obj)
}

console.log(changeONParse('{"name": "John", "age": 30}'))

//practice 20
// function GroupByCity(array){
//     let new_array = []
//     let final_array = []
//     return array.reduce((acemulator, current)=>{
//         new_array = array.filter((elem)=>{
//             return elem.city
//         })
//     }, current.name)
// }



function GroupByCityNamesOnly(array) {
    const groupsObject = array.reduce((acc, current) => {
        const cityKey = current.city;
        const studentName = current.name; 

        if (!acc[cityKey]) {
            acc[cityKey] = [];
        }

        acc[cityKey].push(studentName);

        return acc;
    }, {}); 

    return Object.keys(groupsObject).map(city => {
        return { [city]: groupsObject[city] };
    });
}

let student = [
    { name: 'mahyar', city: 'tehran' },
    { name: 'milad', city: 'isfahan' },
    { name: 'mohammad', city: 'tehran' },
    { name: 'reza', city: 'isfahan' },
];

console.log(GroupByCityNamesOnly(student));


