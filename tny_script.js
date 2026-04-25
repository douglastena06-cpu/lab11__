"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 9
   Tutorial Case

   Countdown Clock
   Author: douglas tena
   Date:   04/24/2026

*/

/*execute the funtion to run and display the countdown*/
runClock();
setInterval("runClock()", 1000);

/*funtion to create and run the count down*/
function runClock() {
	
/*Store the current date and time*/
var currentDay = new Date();
var dateStr = currentDay.toLocaleDateString();
var timeStr = currentDay.toLocaleTimeString();

/*display the current date and time*/
document.getElementById("dateNow").innerHTML =
 dateStr + "<br  />" + timeStr;

/*calculate the day until january 1st*/
var newYear = new Date("January 1, 2026");
var nextYear = currentDay.getFullYear() + 1;
newYear.setFullYear(nextYear);
var daysLeft = (newYear - currentDay)/(1000*60*60*24);

/*calculate hour*/
var hrsLeft = (daysLeft - Math.floor(daysLeft))*24;

/*mins and sec*/
var minsLeft = (hrsLeft - Math.floor(hrsLeft))*60;
var secsLeft = (minsLeft - Math.floor(minsLeft))*60;

/*Display the time left until new Year's Eve*/
document.getElementById("days").textContent= Math.floor(daysLeft);
document.getElementById("hrs").textContent= Math.floor(hrsLeft);
document.getElementById("mins").textContent= Math.floor (minsLeft);
document.getElementById("secs").textContent= Math.floor(secsLeft);

}
