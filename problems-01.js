// My Submission
// Submitted At: 11:37 PM, 3rd Aug - 2025

/** Problem -01 ( Divide the Asset ) */

var area = 800;
//write your code here
var divide = area / 2;
console.log(divide);

/** Problem -02 ( Cycle or Laptop ) */

var money = 10000;
//write your code here
if(money >= 25000){
    console.log("Laptop");
}

else if (money >= 10000){
    console.log("Cycle")
}

else{
    console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */

var lastDay = 11 ;

//write your code here

for(var i = 1; i <= lastDay; i++){
    if(i % 3 ==0 ){
        console.log(i + " - medicine");
}

else{
    console.log(i + " - rest");
    }
}

/** Problem 04 - (Delete / Store) */

var fileName= "pdfData.jpg";
//write your code here
var firstHash = fileName[0] === "#";
var secondPdf = fileName.includes(".pdf");
var thirdDocx = fileName.includes(".docx");
if(firstHash || secondPdf || thirdDocx ){
    console.log("Store");
}

else {
    console.log("Delete");
}

/** Problem 05 - ( PH Email Generator ) */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
var email = "@ph.ac.bd";
var emailGenerator = student.name + student.roll + "."+ student.department + email;
    console.log(emailGenerator);

/** Problem 06 : (Current Salary ) */
var experience = 30;
var startingSalary = 45000;
//write your code here
var yearlyUpdate = 5 / 100;
var currentSalary = startingSalary * (1 + yearlyUpdate) ** experience;

    console.log(currentSalary.toFixed(2));