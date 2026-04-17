// 🌍 GLOBAL VARIABLE
var bankName = "HBL Bank";

function checkLoan() {


    var name = prompt("Enter your name:");
    var dob = prompt("Enter your Date of Birth (YYYY):");
    var number = prompt("Enter your mobile number:");
    var age = prompt("Enter your age:");
    var salary = prompt("Enter your monthly salary:");


    var loanStatus;

    if (age >= 21 && salary >= 50000) {
        loanStatus = "Eligible for Loan ✅";
    } else {
        loanStatus = "Not Eligible for Loan ❌";
    }

    
    console.log("===== BANK LOAN REPORT =====");
    console.log("Bank Name: " + bankName);
    console.log("Name: " + name);
    console.log("Date of Birth: " + dob);
    console.log("Mobile Number: " + number);
    console.log("Age: " + age);
    console.log("Salary: " + salary);
    console.log("Loan Status: " + loanStatus);
    console.log("============================");
}


checkLoan();