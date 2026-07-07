function toNumberArray(stringarray){
  //given an array of nums as strings
  //return a new array as nums
  //['5','1','2'] => [5,1,2]
  
  let convert = stringarray.map(x=> x = Number(x))
  
  return convert
}

console.log(['5','1','2'])//[5,1,2]
console.log(['1','1','2'])//[5,1,2]
