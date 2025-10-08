const addGuestButton = document.querySelector(".invite");
const guestInputLabel = document.querySelector(".add-guest label");
const guestInput = document.querySelector(".add-guest input");
const guestList = document.querySelector(".guest-list");
const guestCount = document.querySelector(".attendance");
const guestFull = document.querySelector(".alert");
const assignButton = document.querySelector(".assign");
const assignedItems = document.querySelector(".assigned-items");
// add an event listener for the addGuestButton variable. Listen for a click event. 
// In the body, write a variable called guest to capture the value of what is entered in 
// the guestInput input: const guest = guestInput.value;. 
// if statement to test if the guest variable is not equal to an empty string: if (guest !== ""). 
// In the if statement, create a variable called listItem and use the document.createElement method to create 
// a new list element. Change the innerText of the listItem to the guest variable.
// Append the listItem to guestList so the new list element appears at the end of the list.
addGuestButton.addEventListener("click", function () {
    const guest = guestInput.value;
    //console.log(guest);
    if (guest !== "") {
        //let listItem = document.createElement("li");
        //listItem.innerText = guest;
        //guestList.append(listItem);            
        addToList(guest);
        updateGuestCount();
        clearInput();
    }
});
// Below your event listener, create a function expression with a variable called clearInput. 
// Don’t forget to use const instead of var to declare the variable.
// Inside the function body, set the value of the guestInput variable to an empty string: "";. 
// Hint: You can’t just set guestInput to an empty string. You need to select its value 
// property because it’s a text input field.
// Call the clearInput() function inside your addGuestbutton event handler, at the bottom of your if statement.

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

const clearInput = function () {
    guestInput.value = "";
};
// Call the updateGuestCount function in the addGuestButton event handler. 
// To prevent more than 8 guests added to the list, add an if statement to the bottom of the updateGuestCount 
// function body. Check if the guests.length is equal to 8.
// Inside the if statement, add the "hide" class to the addGuestButton, guestInput, and 
// guestInputLabel variables. Remove the  "hide" class from the guestFull variable.
const updateGuestCount = function () {
    const guests = document.querySelectorAll(".guest-list li");
    guestCount.innerText = guests.length;
    if (guests.length === 8) {
        addGuestButton.classList.add("hide");
        guestInput.classList.add("hide");
        guestInputLabel.classList.add("hide");
        guestFull.classList.remove("hide");
    }
};
// Near the top of your script.js file, create two new variables: assignButton and assignedItems. 
// The value of assignButton should select the element with the assign class which only appears when the guest list is full. 
// The value of assignedItems should select the element with the  assigned-items class which targets the list that will populate with the guest’s name and their assigned dish.
// Below the updateGuestCount function, create a function expression called assignItems. The function doesn’t need any parameters.
// Inside the function body, create a variable called potluckItems to hold an array. Add about a dozen potluck 
// elements to the array, like potato salad, hummus, cookies, and fruit.
const assignItems = function () {
    const potluckItems = ["potato salad", "green salad", "chips and dip", "cookies", "rice", "pasta salad", "apple pie",
        "spaghetti", "fruit bowl", "salmon", "sandwiches", "sushi"
    ];
    // Below the array, create a variable called allGuests to select ALL the list elements inside the unordered list with a class of “guest-list”.
    // Below the allGuests variable, write a for...of loop to loop over the allGuests array using guest as the variable: 
    // for (let guest of allGuests).
    // Inside the for...of loop, create a variable called randomPotluckIndex. In the value, you’ll generate a number between 
    // 0 and the length of potluckItems to select a random element from the array: Math.floor(Math.random() * potluckItems.length);.
    // Below the randomPotluckIndex variable, declare a variable called randomPotluckItem. In the value, add the item from the potluckItems 
    // array at the index position of randomPotluckIndex.
    // Still in the for...of loop, create a variable called listItem. As the value, create a new "li" element.
    // Set the innerText of listItem to a string with the guest name and item the person is bringing:
    // On the next code line, write the assignedItems variable and append the listItem variable to it.
    // Below the assignItems function, write an event listener for a click on the assignButton element. 
    // Inside the function body, call the assignItems function.
    const allGuests = document.querySelectorAll(".guest-list li");
    for (let guest of allGuests) {
        let randomPotluckIndex = Math.floor(Math.random() * potluckItems.length);
        let randomPotluckItem = potluckItems[randomPotluckIndex];

        let listItem = document.createElement("li");
        listItem.innerText = `${guest.innerText} is bringing ${randomPotluckItem}.`;
        assignedItems.append(listItem);

        potluckItems.splice(randomPotluckIndex, 1);

    }
};

assignButton.addEventListener("click", function () {
    assignItems();
    assignButton.disabled = true;

});


