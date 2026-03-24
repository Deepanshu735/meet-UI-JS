// for (let i = 1; i <= 5; i++) {
//   let k = "";
//   for (let j = 1; j <= i; j++) {
//     k = k + "*";
//   }
//   console.log(k);
// }

// for (let i = 5; i >= 1; i--) {
//   let k = "";
//   for (let j = 1; j <= i; j++) {
//     k = k + "*";
//   }
//   console.log(k);
// }

for (let i = 5; i >= 1; i--) {
  let result = "";
  for (let j = 1; j <= 5-i; j++) {
    result = result + "*";
  }
  console.log(result);
}