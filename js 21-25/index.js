//QUESTION1


// var firstName=prompt("what is your first name ?")
// var lastName = prompt('enter your last name also')

// var fullName = firstName.toUpperCase() +" "+ lastName.toUpperCase()
// alert(fullName +" "+'Welcome to our page!!! ')


//QUESTION2


// var mobilemodel=prompt("enter your favourite mobile phone model" )
// document.writeln('<h1>My favourite phone:</h1>'+ mobilemodel  +'<br>')
// document.writeln("<h1>length of sting :</h1>"+mobilemodel.length)


//QUESTION3


// var string= "Pakistani"
// document.writeln('<b>string:</b>'+ string +"<br>")
// document.writeln('<b>indexof n:</b>'+ string.indexOf("n"))


//QUESTION4
// var string= "Hello World"
//  document.writeln('<b>string:</b>'+ string +"<br>")
//   document.writeln('<b>indexof n:</b>'+ string.lastIndexOf("l"))

//QUESTION5

//  var string= "Pakistani"
//  document.writeln('<b>string:</b>'+ string +"<br>")
//  document.writeln('<b>indexof n:</b>'+ string.slice(3,4))


//QUESTION6
// var firstName = "Ayesha";
// var lastName = "Shamim";
// var  fullName = firstName + " " + lastName;  
// console.log(fullName);

//QUESTION7
// var city1="Hyderabad"
//  document.writeln('<b>City:</b>'+city1 +"<br>")
//  city1=city1.replace("Hyderabad" , "Islamabad")

//  document.writeln('<b>Replace city:</b>'+city1  )

//QUESTION8


// var message = "Ali and Sami are best friends. They play cricket and football together.";
//  document.writeln('<b>Message:</b>'+message +"<br>")
//  message=message.replace(/and/gi,'&')
//   document.writeln('<b>Replace Message:</b>'+message +"<br>")


//QUESTION9

// var string = "456"
// document.writeln(`<h1>Value:${string}</h1>
//    <h2>type:${typeof string}</h2><br>`)
// var num= Number(string)
// document.writeln(`<h1>Value:${num}</h1>
//      <h2>type:${typeof num}</h2><br>
//     `)


//QUESTION10

// var userinput="peanuts"
//  document.writeln(`<h1>Userinput:${userinput}</h1>`)
// var usercase= userinput.toUpperCase()
// document.writeln(`<h1>Usercase:${usercase}</h1>`)


//QUESTION11

// var input='javascript'
//  document.writeln(`<h1>Userinput:${input}</h1>`)
//  var typecase= input.charAt(0).toUpperCase()+input.slice(1)
 
// document.writeln(`<h1>typecase:${typecase}</h1>`)


//QUESTION12

// var num=35.36
// var str = num.toString()
// var dot= str.replace("." , "" )
//  document.writeln(`<h1>Number:${num}</h1>`)
// document.writeln(`<h1>Result:${dot}</h1>`)


//QUESTION13
// var username = prompt("Enter your username:"); // take user input
// var invalid = false;

// for (var i = 0; i < username.length; i++) {
//     var code = username.charCodeAt(i); 
    
//     if (code === 33 || code === 44 || code === 46 || code === 64) {
//         invalid = true;
//         break;
//     }
// }

// if (invalid) {
//     alert("Please enter a valid username without @ . , !");
// } else {
//     alert("Username stored: " + username);
// }

//QUESTION14




// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");

// var found = false;
// var lowerInput = userInput.toLowerCase(); 

// for (var i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === lowerInput) { 
//         found = true;
//         break;
//     }
// }

// if (found) {
//     alert(userInput + " is available at index " + i + " in our bakery.");
// } else {
//     alert("We are sorry. " + userInput + " is not available in our bakery.");
// }


//QUESTION15

// var password = prompt("Enter your password:");
// var hasLetter = false
// var hasNumber = false;

// if (password.length < 6) {
//     alert("Password must be at least 6 characters long.");
// } else if (password[0] >= '0' && password[0] <= '9') {
//     alert("Password should not start with a number.");
// } else {
//     for (var i = 0; i < password.length; i++) {
//         var ch = password[i];
//         if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z'))
//          hasLetter = true;
//         else if (ch >= '0' && ch <= '9') 
//        hasNumber = true;
//     }
//     if (!hasLetter || !hasNumber) {
//         alert("Password must contain both letters and numbers.");
//     } else {
//         alert("Password accepted: " + password);
//     }
// }


// QUESTION16

// var university = "University of Karachi";
// var arr = university.split(""); 

// for (var i = 0; i < arr.length; i++) {
//     document.writeln(arr[i] + "<br>");
// }



//QUESTION17

// var userInput = "Pakistan";
// var lastChar = userInput[userInput.length - 1]; 
// document.writeln("The last character is: " + lastChar);

//QUESTION18
// var text = "The quick brown fox jumps over the lazy dog";
// var words = text.toLowerCase().split(" ");

// for (var i = 0; i < words.length; i++) {
//     if (words[i] === "the") {
//         count++;
//     }
// }

// document.writeln("The word 'the' occurs " + count + " times in the string.");


