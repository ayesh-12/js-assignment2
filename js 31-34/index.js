//Question1
// var date =new Date()
// document.writeln(`${date}`)


//Question2
// var month = ["January", "February", "March", "April", "May", "June",
//               "July", "August", "September", "October", "November", "December"]
// var date =new Date()
// var months=month[ date.getMonth()]

// document.writeln(`Current Month is ${months}`)

//Question3
// var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// var now = new Date();
// var currentDay = days[now.getDay()];

// document.writeln(`Today is ${currentDay}`)



//Question4
// var today = new Date();
// var day = today.getDay();

// if (day === 0 || day === 6) {
//     alert("It's Fun day");
// } else {
//     alert("It's a working day");
// }


// Question5

// var today = new Date();
// var date = today.getDate();

// if (date < 16) {
//    document.writeln("First fifteen days of the month");
// } else {
//    document.writeln("Last days of the month");
// }

//Question6
// var now = new Date();

// var minutesSince1970 = now.getTime() / (1000 * 60);
// var secondsince1970= now.getTime()/(1000*60*60)

// document.writeln("Minutes since midnight, Jan. 1, 1970: " + minutesSince1970);
// document.writeln("Second since midnight, Jan. 1, 1970: " + minutesSince1970);


//Question7
// var date = new Date()
// var hour= date.getHours()


//  if (hour < 12)
// {
//     document.writeln("ITS AM")
// }else {
//     document.writeln("ITS PM")
// }

//Question8
// var laterDate = new Date(2020, 11, 31);
// document.writeln("Later Date: " + laterDate)


// Question9
// var ramadanStart = new Date(2015, 5, 18);

// var today = new Date();

// var diffMs = today.getTime() - ramadanStart.getTime();

// var diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
// document.writeln(diffDays + " days have passed since 1st Ramadan, 2015")

//Question10

// var referenceDate = new Date();
// var beginning2015 = new Date(2015, 11, 1); 
// var diffMs = referenceDate.getTime() - beginning2015.getTime();

// var diffSeconds = Math.floor(diffMs / 1000);


// document.writeln("Seconds elapsed between beginning of 2015 and reference date: " + diffSeconds);


//Question11

// var currentDate = new Date();

// var currentHours = currentDate.getHours();

// currentDate.setHours(currentHours + 1);

// document.writeln("Date and time one hour ahead: " + currentDate);


//Question12
// var currentDate = new Date()
// currentDate.setFullYear(currentDate.getFullYear() - 100)
// document.writeln("Date 100 years back: " + currentDate)

//Question13

// var age = prompt("Enter your age:");

// var currentYear = new Date().getFullYear();


// var birthYear = currentYear - age;

// document.writeln("Your age is: " + age + "<br>");
// document.writeln("Your birth year is: " + birthYear);


//Question14

// KE Bill Generator

// Customer details
var customerName = "ABC Customer";
var currentMonth = "August";
var numberOfUnits = 350;
var chargesPerUnit = 15.75;

// Calculations
var netAmountPayable = (numberOfUnits * chargesPerUnit).toFixed(2);
var latePaymentSurcharge = 500.00;
var grossAmountPayable = (parseFloat(netAmountPayable) + latePaymentSurcharge).toFixed(2);

// Display in browser
document.writeln("<h2>K-Electric Bill</h2>");
document.writeln("Customer Name: <b>" + customerName + "</b><br>");
document.writeln("Current Month: <b>" + currentMonth + "</b><br>");
document.writeln("Number of Units: <b>" + numberOfUnits + "</b><br>");
document.writeln("Charges per Unit: <b>" + chargesPerUnit.toFixed(2) + "</b><br><br>");
document.writeln("Net Amount Payable (within Due Date): <b>" + netAmountPayable + "</b><br>");
document.writeln("Late Payment Surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>");
document.writeln("Gross Amount Payable (after Due Date): <b>" + grossAmountPayable + "</b><br>");
