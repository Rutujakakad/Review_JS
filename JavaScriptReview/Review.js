//Example 1
// let array = [1,2,2,3,3,4,4,5];
// let uniqueArray = [];

// for(let i= 0; i<array.length; i++){
//     let isDuplicate = false;

//     for(let j= 0; j < uniqueArray.length; j++){
//         if(array[i] === uniqueArray[j]){
//             isDuplicate = true;
//             break;
//         }
//     }

//     if(!isDuplicate)
//     {
//         uniqueArray.push(array[i]);
//     }
// }

// console.log(uniqueArray);

//Example 2

function objectToArray(obj)
{
    let result = [];
    let keys = Object.keys(obj);
    
    for(let i = 0; i < keys.length; i++)
    {
        result.push([keys[i], obj[keys[i]]]);
    }
    return result;
}

let obj = {a: 1, b: 20};
console.log(objectToArray(obj));