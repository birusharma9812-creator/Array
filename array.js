// HOMWORK PROJECT

// 1.even Numbers:
//  - Write a code to find and print all even numbers from the array `[1, 2, 3, 4, 5, 6, 7, 8, 9]`
// let arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// for (let i = 0; i < arr1.length; i++) {
//     if (arr1[i] % 2 == 0) {
//         console.log(arr1[i]);
//     }
// }



// 2. mbers:
//  - Write a code to find and print all odd numbers from the array `[10, 15, 20, 25, 30]`.
// let arr2 = [10, 15, 20, 25, 30];

// for (let i = 0; i < arr2.length; i++) {
//     if (arr2[i] % 2 !== 0) {
//         console.log(arr2[i]);
//     }
// }



// 3  .ments:
//  - Write a code to calculate and print the sum of all elements in the array `[5, 10, 15]`.
// let arr3 = [5, 10, 15];
// let sum = 0;

// for (let i = 0; i < arr3.length; i++) {
//     sum += arr3[i];
// }

// console.log(sum);



// 4. find Maximum Value:
//  - Write a code to find and print the maximum value in the array `[3, 5, 7, 2, 8]`.

// let arr4 = [3, 5, 7, 2, 8];
// let max = arr4[0];

// for (let i = 1; i < arr4.length; i++) {
//     if (arr4[i] > max) {
//         max = arr4[i];
//     }
// }

// console.log(max);



// 5. alue:
//  - Write a code to find and print the minimum value in the array `[12, 4, 6, 9, 1]`.

// let arr5 = [12, 4, 6, 9, 1];
// let min = arr5[0];

// for (let i = 1; i < arr5.length; i++) {
//     if (arr5[i] < min) {
//         min = arr5[i];
//     }
// }

// console.log(min);



// 6. ray Elements:
//  - Write a code to count and print the number of elements in the array `[8, 3, 7, 5]`.

// let arr6 = [8, 3, 7, 5];

// console.log(arr6.length);



// 7. Elements:
//  - Write a code to multiply all elements in the array `[2, 3, 4]` and print the result.

// let arr7 = [2, 3, 4];
// let multiply = 1;

// for (let i = 0; i < arr7.length; i++) {
//     multiply *= arr7[i];
// }

// console.log(multiply);




// 8.  Check for a Specific Number:
//  - Write a code to check if the number `7` is present in the array `[5, 6, 7, 8]` and print "Found"
// or "Not Found".

// let arr8 = [5, 6, 7, 8];
// let found = false;

// for (let i = 0; i < arr8.length; i++) {
//     if (arr8[i] === 7) {
//         found = true;
//         break;
//     }
// }

// if (found) {
//     console.log("found");
// } else {
//     console.log("Not found");
// }




// 9.Remove Duplicates:
//  - Write a code to remove duplicate elements from the array `[1, 2, 2, 3, 4, 4, 5]` and print the
// new array
// let arr9 = [1, 2, 2, 3, 4, 4, 5];
// let unique = [];

// for (let i = 0; i < arr9.length; i++) {
//     if (!unique.includes(arr9[i])) {
//         unique.push(arr9[i]);
//     }
// }

// console.log(unique);




// 10.  Create an Array with Squares:
//  - Write a code to create a new array containing the squares of the elements from the array `[1,
// 2, 3]`.

// let arr10 = [1, 2, 3];

// let squares = arr10.map(num => num * num);

// console.log(squares);



// 11. mbers Greater than 10:
//  - Write a code to filter and print numbers greater than `10` from the array `[5, 12, 7, 14, 3]`.
// let arr11 = [5, 12, 7, 14, 3];

// let result = arr11.filter(num => num > 10);

// console.log(result);



// 12. cobine Two Arrays:
//  - Write a code to combine the arrays `[1, 2, 3]` and `[4, 5, 6]` into a single array.
// let arr12a = [1, 2, 3];
// let arr12b = [4, 5, 6];

// let combined = [...arr12a, ...arr12b];

// console.log(combined);

//13. find array length:
//  - Write a code to print the length of the array `[9, 7, 5, 3, 1]`.

// let arr13 = [9, 7, 5, 3, 1];

// console.log(arr13.length);




// 14. Find Average Value:
//  - Write a code to calculate and print the average of the numbers in the array `[10, 20, 30]`.
// let arr14 = [10, 20, 30];

// let sum = 0;

// for (let i = 0; i < arr14.length; i++) {
//     sum += arr14[i];
// }

// let average = sum / arr14.length;

// console.log(average);




// 15. Reverse an Array:
//  - Write a code to reverse the array `[1, 2, 3, 4, 5]` and print the reversed array.

// let arr15 = [1, 2, 3, 4, 5];

// let reversed = arr15.reverse();

// console.log(reversed);




// 16. Find Common Elements:
//  - Write a code to find and print the common elements between the arrays `[1, 2, 3]` and `[2, 3,
// 4]`.

// let arr16a = [1, 2, 3];
// let arr16b = [2, 3, 4];

// let common = arr16a.filter(num => arr16b.includes(num));

// console.log(common);



// 17. Split Array into Two:
//  - Write a code to split the array `[1, 2, 3, 4, 5]` into two arrays: one with the first half and one
// with the second half

// let arr17 = [1, 2, 3, 4, 5];

// let middle = Math.ceil(arr17.length / 2);

// let firstHalf = arr17.slice(0, middle);
// let secondHalf = arr17.slice(middle);

// console.log("First Half:", firstHalf);
// console.log("Second Half:", secondHalf);




// 18. Find Index of an Element:
//  - Write a code to find the index of the element `5` in the array `[10, 20, 5, 30]`.
// let arr18 = [10, 20, 5, 30];

// let index = arr18.indexOf(5);

// console.log(index);



// // class wwork

// // map ,filtre, reduce, find,
// let arr = [1,2,3,4,5,6,7,8];
// // filter
// // to make other array from the existing using some conddition
// const newarr=arr.filter((item)=>{
//     return item%2==0
// })
// console.log(newarr)


// let arr = [1,2,3,4,5,6,7,8];
// const newarr=arr.filter((item)=>{
//     return item>5
// })
// console.log(newarr);



// let arr = [1,2,3,4,5,6,7,8];
// const newarr= arr.filter((item)=>{
//     return item>=3 && item<=5
// }) 
// console.log(newarr);



// let arr = [1,2,3,4,5,6,7,8];
// const newarr= arr.filter((item)=>{
//     return item<3 || item<5
// }) 
// console.log(newarr);


// // map
// let arr = [1,2,3,4,5,6,7,8];
// // it modified the existing array item and return naw array
// let m=arr.map ((item)=>{
//     return itme*5
// })

// console.log(m)



// let arr = [1,2,3,4,5,6,7,8];
// let m=arr.map ((item)=>{
//     return item**2
// })

// console.log(m)


// Find

// let arr = [1,2,3,4,5,6,7,8];
// let val=arr.find ((item)=>{
//     return item==5
// });

// console.log(val);


// reduce

// let arr = [1,2,3,4,5,6,7,8];
// let val =arr.reduce((acc,item)=>{
//     return acc+item
// },0);

// console.log(val);


// let arr = [1,2,3,4,5,6,7,8];
// let val =arr.reduce((acc,item)=>{
//     return acc*item
// },1)
// console.log(val);



// let arr=[1,2,3,4,5,6,7,8]
// let evenarr=Array.filter((item)=>{
//     return item  %2==0;
// })
// let sumofeven=evenarr.reduce((acc,item)=>{
//     return acc+item;
// },0)
// console.log(evenarr)
// console.log(sumofeven)