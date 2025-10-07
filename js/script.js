// invite button
const addGuestButton = document.querySelector(".invite");
// label for the invite button
const guestInputLabel = document.querySelector(".add-guest label");
// text input box
const guestInput = document.querySelector(".add-guest input");
// unordered list (not yet visible)
const guestList = document.querySelector(".guest-list");
// span class for number of guests attending
const guestCount = document.querySelector(".attendance");
// alert when guest list is full (not yet visible)
const guestFull = document.querySelector(".alert");
// Under the variables, add an event listener for the addGuestButton variable. Listen for a click event. 
// In the body, write a variable called guest to capture the value of what is entered in 
// the guestInput input: const guest = guestInput.value;. Use console.log() to test the guest variable.
// Use an if statement to test if the guest variable is not equal to an empty string: if (guest !== ""). 
// In the if statement, create a variable called listItem and use the document.createElement method to create 
// a new list element. Change the innerText of the listItem to the guest variable.
// Append the listItem to guestList so the new list element appears at the end of the list.
addGuestButton.addEventListener("click", function () {
    const guest = guestInput.value;
    console.log(guest);
    if (guest !== "") {
        //let listItem = document.createElement("li");
        //listItem.innerText = guest;
        //guestList.append(listItem);            
        addToList(guest);
        clearInput();
        updateGuestCount();
    }
});
// Below your event listener, create a function expression with a variable called clearInput. 
// Don’t forget to use const instead of var to declare the variable.
// Inside the function body, set the value of the guestInput variable to an empty string: "";. 
// Hint: You can’t just set guestInput to an empty string. You need to select its value 
// property because it’s a text input field.
// Call the clearInput() function inside your addGuestbutton event handler, at the bottom of your if statement.
const clearInput = function () {
    guestInput.value = "";
};
// Below clearInput, create a function expression with a variable called addToList. 
// Give the function a parameter of guest.
// Cut the 3 lines in the addGuestButton event handler responsible for creating a list element, 
// populating it, and adding it to the unordered list.
// Paste the code lines in the addToList function body. 
// Hint: You can change the variable you declared with let to const now that it’s function scoped.
// Back in the addGuestButton event handler, inside the if statement, 
// call the addToList function and pass it guest as an argument. 
// Now you’ll target and update the number attending at the bottom of the page. In the function body, 
// create a variable called guests. In the value use querySelectorAll() to select all the list elements 
// inside the unordered list with a class of “guest-list”: (".guest-list li").
// Below the guests variable, set the innerText of the guestCount variable (the variable that selects the 
// element with the attendance class) to the length of the guests variable.
const addToList = function (guest) {
    const listItem = document.createElement("li");
    listItem.innerText = guest;
    guestList.append(listItem);
};
// Call the updateGuestCount function in the addGuestButton event handler. 
// To prevent more than 8 guests added to the list, add an if statement to the bottom of the updateGuestCount 
// function body. Check if the guests.length is equal to 8.
// Inside the if statement, add the "hide" class to the addGuestButton, guestInput, and 
// guestInputLabel variables. Remove the  "hide" class from the guestFull variable.
updateGuestCount = function () {
    const guest = document.querySelectorAll(".guest-list li");
    guestCount.innerText = guest.length;
    if (guest.length === 8) {
        addGuestButton.classList.add("hide");
        guestInput.classList.add("hide");
        guestInputLabel.classList.add("hide");
        guestFull.classList.remove("hide");
    }
};



