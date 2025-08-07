/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
for(var i = 0; i < experience; i++){
    startingSalary=startingSalary * 1.05
}

var Currentsalary = startingSalary.toFixed(2);
console.log(Currentsalary);