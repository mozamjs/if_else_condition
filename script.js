// # Conditional Practice Problems

// ## 1. Speed Limit Warning
// Given a speed, print:
// - "Too slow" if below 30  
// - "Safe speed" if between 30 and 60  
// - "Speeding" if between 61 and 100  
// - "Dangerously fast" if over 100  

// ---
// let speed = 80;

// if(speed < 30){
//     console.log("Too slow");
    
// } else if(speed >= 30 && speed <= 60) {
//     console.log("Safe speed");
    
// } else if(speed > 60 && speed <= 100){
//     console.log("speeding");
    
// } else {
//     console.log("Dangerously fast");
    
// }



// ---

// ## 2. Library Book Return Fine
// Given number of late days, calculate the fine:
// - 0 days: $0  
// - 1–5 days: $1 per day  
// - 6–10 days: $2 per day  
// - 11+ days: $5 per day  

//---

// let lateDays = 17;

// if(lateDays === 0){
//     console.log("No late charges");
    
// }else if(lateDays <= 5) {
//     console.log("$1 per day " , lateDays * 1);
    
// } else if(lateDays <= 10) {
//     console.log("$2 per day " , lateDays * 2);
    
// } else {
//     console.log("$5 per day " , lateDays * 5);

// }


// ---

// ## 3. Event Entry Eligibility
// Check if a person (with age and ticket) can enter:
// - Must be 18 or older  
// - Must have a valid ticket  
//---
// let age = 20;
// let eventPass = true;


// if(age > 18 && eventPass){
//     console.log("Welcome to my event.");
    
// }else {
//     console.log("You are not eligible.");
    
// }

// ---

// ## 4. Smartphone Battery Status
// Given battery percentage, print:
// - 80–100: "Fully charged"  
// - 50–79: "Good battery"  
// - 20–49: "Low battery"  
// - Below 20: "Charge now!"  

// ---
// let currentBattery = 19;

// if(currentBattery >= 80){
//     console.log("Fully charged");
    
// } else if(currentBattery >= 50 && currentBattery <=79) {
//     console.log("Good battery");
    
// } else if(currentBattery >= 20 && currentBattery <= 49){
//     console.log("Low battery");
    
// } else {
//     console.log("Charge Now.");
    
// }

// ---

// ## 5. Discount Eligibility
// Given customer type and age, apply discount:
// - Student: 20%  
// - Senior (60+): 30%  
// - Others: 0%  


// ---
// let student = true;
// let age = 19;

// if (student){
//     console.log("20% discount milaiga");
    
// } else if(age > 60){
//     console.log("senior 30% discount");
    

// }else {
//     console.log("no discount ");
    
// }

// ---


// ............Home Work............

// ## 6. Clothing Recommendation
// Based on temperature (°C), suggest clothing:
// - Below 10: "Heavy jacket"  
// - 10–20: "Sweater"  
// - 21–30: "T-shirt"  
// - Above 30: "Light clothes"  


// let temperature = 26;

// if(temperature < 10)
// {
//     console.log("Heavy Jacket");
// } else if (temperature >=10 && temperature <=20)
// {
//     console.log("Sweater");
// } else if ( temperature >=21 && temperature <=30)
// {
//     console.log("T-sheart");
// }else{
//     console.log("Light clothes");
    
// }


// ---

// ## 7. Water Intake Reminder
// Based on activity level, suggest water intake:
// - Sedentary: 2L  
// - Moderate: 2.5L  
// - Active: 3L+  

// let activity = prompt("Enter YOur activity level (sedentary, moderate, active):");
 
// let waterintake;

// if (activity === "sedentary")
// {
//     waterintake="YOu should drink around 2 liters of water per day.";
// }
// else if (activity === "moderate") {
//   waterintake = "You should drink around 2.5 liters of water per day.";
// } 
// else if (activity === "active") {
//   waterintake = "You should drink at least 3 liters of water per day.";
// } 
// else {
//   waterintake = "Invalid input!";
// }

// console.log(waterintake);


// ---

// // ## 8. Exam Result Evaluation
// // Given three subject marks, print:
// // - "Pass" if all marks are 40 or above  
// // - "Fail" if any mark is below 40  


// let sub1= +prompt("Enter marks of subject 1:");
// let sub2= +prompt("Enter marks of subject 2:");
// let sub3= +prompt("Enter marks of subject 3:");

// if(sub1 >= 40 && sub2 >= 40 && sub3 >= 40 )
// {
//     console.log("Pass");
// }
// else{
//     console.log("fail");
// }

// ---

// ## 9. App Theme Selection
// Based on time of day (0–23), select theme:
// - 6–17: Light Mode  
// - Otherwise: Dark Mode 


// let time= +prompt("Enter the time (1-24):");

// let theme;

// if (time >= 6 && time <= 17)
// {
//     theme = "Light Mode";
// }
// else{
//     theme = "Dark Mode";
// }
// console.log(theme);


// ---

// ## 10. Meal Type Identifier
// Based on time of day (0–23), identify meal:
// - 6–10: Breakfast  
// - 12–14: Lunch  
// - 18–21: Dinner  
// - Any other time: Snack  

// let time = +prompt("Enter the time for meal suggestion (1-24):")

// let meal;

// if(time >=6 && time <=10)
// {
//     console.log("BreakFast");
// }
// else if (time >=12 && time <=14)
// {
//     console.log("Lunch");
// }
// else if (time >=18 && time <=21)
// {
//     console.log("Dinner");
// }
// else{
//     console.log("snack");
// }



//------------2nd file--------------

// Q:1----Ask the user for their age. If the age is 18 or more, show an alert: "You are an adult.", else show: "You are a minor."

// let age = +prompt("Enter Your age");

// if (age >=18)
// {
//     alert("You are an adult.")
// }
// else{
//     alert("You are a Minor.")
// }

// Q:2----Ask the user to enter a number. If it's positive, log: "Positive number"; else log:"Not positive".

// let num = +prompt("Enter your number:")
// if (num >= 0){
//     console.log("positive number");
// }
// else {
//     console.log("Not postive")
// }

// Q:3----Ask the user for a number. If it’s even, alert: "Even number"; else alert: "Odd number".

// let num = +prompt("enter the number:");
//  if (num %2 === 0)
//  {
//     console.log("even number");
//  }
//  else{
//     console.log("odd number");
//  }

// Q:4---- Ask for a username. If the username is "admin", display "Welcome, admin!"; else display "Access denied."

// let username = prompt("Enter Your name");

// if(username === "admin"){
//     console.log("Welcom, Admin!");
// } else {
//     console.log("Access denied.");
// }

//---

//Q:5--- Ask for two numbers. If they are equal, log "Both numbers are the same"; otherwise, log "The numbers are different".

// let num1 = +prompt("enter first number ");
// let num2 = +prompt("enter second number ");

// if(num1===num2){
//     console.log("Both number are the same");
// }else{
//     console.log("The number are different");
// }
//---

//Q:6--- Ask the user to enter two numbers. Check which one is larger and alert: "First is larger" or "Second is larger".

// let num1 = +prompt("enter first number ");
// let num2 = +prompt("enter second number ");

// if(num1 > num2){
//     alert("First is larger");
// }else if (num2 > num1){
//     alert("Second is larger")
// } else{
//     alert("Both are equal");
// }
//---

//Q:7--- Ask for a number. If it's greater than 100, alert "Too big!", else alert "Within range".
 
// let num= +prompt("enter number ");
//  if (num > 100){
//     alert("Too big!");
// }else{
//     alert("With in a range");
// }

//---

//Q:8---Ask for a score. If it’s 50 or higher, log "You passed!", else log "You failed."

// let score = 50;
    
// if(score >= 50)
// {
//     console.log("you passed!");
// }else{
//     console.log("you failed");
// }

//Q:9---Ask the user to enter a temperature. If it’s over 30, alert "It's hot!"; else alert "It's not hot."

// let temperature = +prompt("Mention the temperature");
//  if(temperature > 30){
//     alert("It's hot!");
//  }
//  else{
//     alert("It's not hot");
//  }

// Q:10--- Ask the user to enter a number. If it's 0, alert "Zero"; if it’s not zero, alert "Not zero".

// let num = +prompt("Enter the number");
// if (num == 0){
//     alert("Zero");
// }
// else{
//     alert("Not zero");
// }

// Q:11--- Ask the user for their age. If it's 60 or more, log "You are a senior citizen.", else log "You are not a senior."

// let age = +prompt("Enter your age..");
  
// if(age >=60)
// {
//     console.log("You are a senior citizen");
// }else{
//     console.log("You are  not a senior.");
// }

// Q:12---Ask the user for their name. If the name is "Alice", alert "Hi, Alice!"; else alert" You're not Alice!"

// let username = prompt("Enter your name");

// if (username === "alice")
// {
//     alert("Hi, Alice!");
// }else {
//     alert("You are not alice!");
// }

// Q:13--- Ask the user for a password. If it matches "12345", log "Correct password"; else log "Wrong password".

// let password = prompt("Enter your password:");

// if (password === "12345") {
//     console.log("Correct password");
// } else {
//     console.log("Wrong password");
// }

// Q:14---Ask the user for the current hour (0–23). If it’s less than 12, alert "Good morning!"; else alert "Good afternoon!"

// let hour = +("Enter the current hour");

// if (hour < 12){
//     alert("Good morning!");
// }else{
//     alert("good afternoon!");
// }

// Q:15---Ask the user to enter a number. If it's divisible by 5, log "Divisible by 5"; else log "Not divisible by 5".

// let num = +prompt("Enter a number:");

// if (num % 5 === 0) {
//     console.log("Divisible by 5");
// } else {
//     console.log("Not divisible by 5");
// }

// Q:16---Ask the user if they want to play a game (yes/no). If they type "yes", alert "Let's play!"; else alert "Maybe next time!"

// let answer = prompt("Do you want to play a game? (yes/no)");

// if (answer === "yes") {
//     alert("Let's play!");
// } else {
//     alert("Maybe next time!");
// }

// Q:17---Ask the user for a color. If the color is "blue", log "Cool choice!"; else log "Interesting color!"

// let color = prompt("Enter a color:");

// if (color === "blue") {
//     console.log("Cool choice!");
// } else {
//     console.log("Interesting color!");
// }

// Q:18---Ask for the day of the week. If it’s "Sunday", alert "Weekend!"; else alert "Weekday".

// let day = prompt("Enter the day..");
//  if (day==="sunday")
//  {
//     alert("Weekend!..");
//  }else{
//     alert("weekday..");
//  }

// Q:19---Ask the user to enter a fruit. If it's "banana" or "apple", alert "We have that!"; else alert "Sorry, out of stock."

// let fruit = prompt("enter your favourit fruit..");
// if (fruit==="banana" || fruit === "apple")
// {
//     alert("We have that!");
// }else{
//     alert("sorry, out of stock");
// }

// Q:20--- Ask the user to type "start" to begin. If they do, alert "Game started!"; else alert "Waiting for input..."

// let command = prompt('Type "start" to begin:');

// if (command === "start") {
//     alert("Game started!");
// } else {
//     alert("Waiting for input...");
// }





//------------2nd_file_2nd_part--------------


//   1. Age-Based Grade Check

// let marks = 60;
// if (marks >= 80 && marks === 100){
//  console.log("Distinguish");
// }
// else if (marks >= 50 && marks < 80){
//  console.log("pass");
// }
// else if (marks < 50){
//     console.log("Fail");
// }
// else{
//  console.log("invalid marks");
// }

// 2. Discount Eligibility Based on Age and Membership

// let age = 35;
// let IsPremium = true;

// if (age >= 60 && IsPremium){
//     console.log("Senior Premium Discount ");
// }
// else if (age >= 60 ){
//     console.log("Senior Discount");
// }
// else if (IsPremium){
//     console.log("Premium Discount");
// }
// else {
//     console.log(" No discount");
// }

// 3. Login and Email Verification

// let login = true;
// let verify = false;
// let user =  login ;

// if (user = login &&  verify){
//     console.log("Access Garanted");
// }
// else if (user = login && !verify){
//     console.log("Plese verify you email");
// }
// else {
//     console.log("Please login");
// }

// 4. Contest Eligibility

// let age = 25;
// let isbanned = false;
// let country = "pakistan";
// if (age >= 18 && age < 36 && (country === "pakistan" || country === "india")&& !isbanned)
// {
//     console.log("Enter a contest");
// }
// else{
//     console.log("Not allowed !");  
// }

// 5. Subscription Access Check

// let plan = "preimum";
// let IsloggedIn = true;

// if (IsloggedIn && plan === "preimum" ){
//     console.log("Welcome premium user");
// }
// else if (IsloggedIn && plan === "free") {
//     console.log("welcome free user");
// }
// else if (!IsloggedIn){
//     console.log("Please log in to continue");   
// }
// else{
//     console.log("Invelid subscription");
// }

// 6. Product Purchase Validation Check product conditions:

// let price = 2000;
// let stock = true;
// let Ismember = true;

// if (price > 1000 && stock && Ismember){
//     console.log("In Stock and user is a member ");
// }
// else if (stock && !Ismember){
//     console.log("Buy Now");
// }
// else if (stock === 0)
// {
//     console.log("Out of stock");
// }
// else {
//     console.log("Invalid product");
// }

// 7. Work Hours Check based on hoursWorked and isWeekend:

// let hours = 20;
// let isWeekend = true ;

// if (hours > 40 && !isWeekend){
//     console.log("Overtime");
// }
// else if (hours > 0 && isWeekend ){
//     console.log("Weekend Work");
// }
// else if (hours <= 40){
//     console.log("Regular hours");
// }
// else {
//     console.log("No work");
// }

// 8. Age and Gender Classification

// let age = 20;
// let gender = "male" ;
// if (age >= 13 && gender === "male"){
//     console.log("Teen Male");
// }
// else if (age >= 13 && gender === "Female"){
//     console.log("Teen Female");
// }
// else if (age >= 20){
//     console.log("adult");
// }
// else {
//     console.log("Child");
// }

// 9. Weather Warning System Based on temperature and humidity:

// let temp = 50;
// let humidity = 30;

// if (temp >= 40 && humidity >= 60)
// {
//     console.log("Heatwave alert");
// }
// if (temp >= 40 && humidity < 60)
// {
//     console.log("Hot and dry");
// }
// if (temp <= 20 )
// {
//     console.log("Cool weather");
// }
// else{
//     console.log("Moderate");
// }


// 10. Score Grading System Given a score between 0–100:

// let score = 50;

// if (score >= 90 && score < 101){
//     console.log("Exelent"); 
// }
// else if (score >= 70 && score < 90){
//     console.log("Good"); 
// }
// else if (score >= 50 && score < 70){
//     console.log("average"); 
// }
// else if (score >= 30 && score < 50){
//     console.log("poor"); 
// }
// else if (score < 30 ){
//     console.log("Fail"); 
// }
// else{
//     console.log("Out of range");   
// }

// 11. Course Access Control To access a course:

// let Isloggedin = true;
// let enrolled = true;
// let banned = true;

// if (Isloggedin && enrolled && !banned){
//     console.log("Access granted");
// }

// if (!Isloggedin && enrolled && !banned){
//     console.log("Enroll in course first");
// }

// if (Isloggedin && enrolled && banned){
//     console.log("User is banned !");
// }
// else {
//     console.log("Please log in again");
// }

// 12. Driving Conditions

// let license = true;
// let speed = 100;

// if (speed > 120){
//     console.log("License Suspended ");
// }
// else if (speed > 100 && speed <= 120){
//     console.log("Warning");
// }
// else if (speed <= 100 && license){
//     console.log("Normal Driving");
// }
// else{
//     console.log("Driving without License");
// }

// 13. Order Processing Status For an online order:

// let pay = "complete";
// let IsShipped = false;
// if (pay = "complete" && IsShipped){
//     console.log("Order on the way");
// }

// else if (pay = "complete" && !IsShipped){
//     console.log("Preparing your order");
// }

// else if (pay = "panding" && IsShipped){
//     console.log("Awaiting payment");
// }
// else {
//     console.log("Payment Failed");
// }

// 14. Battery Status Checker Given battery level and charging state:

// let level = 50 ;
// if (level === 100){
//     console.log("Fully charged");
// }
// else if (level < 100){
//     console.log("I Charging...");
// }
// else if (level <= 20){
//     console.log("Low Battery");
// }
// else  {
//     console.log("Battery Ok");
// }

// 15. Browser and Device Compatibility Check Based on user's browser and device:

// let browser = "chrome";
// let device = "Mobile";

// if (browser === "chrome" && device === "Desktop"){
//     console.log("Full features enabled");
// }
// else if (browser === "chrome" && device === "Mobile"){
//     console.log("Limited mobile features");
// }
// else {
//     console.log("please switch to chrome");
// }