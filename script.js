var eventForm = document.querySelector(".event-form");

if (eventForm !== null) {
    eventForm.setAttribute("novalidate", "novalidate");

    var eventMessage = document.createElement("p");
    eventMessage.style.color = "red";
    eventMessage.style.gridColumn = "1 / -1";
    eventForm.appendChild(eventMessage);

    function checkEventForm() {
        var eventName = document.getElementById("event-name");
        var eventType = document.getElementById("event-type");
        var eventLocation = document.getElementById("event-location");
        var eventDate = document.getElementById("event-date");
        var startTime = document.getElementById("start-time");
        var endTime = document.getElementById("end-time");
        var eventBudget = document.getElementById("event-budget");
        var guestCount = document.getElementById("guest-count");
        var errors = [];

        var fields = [eventName, eventType, eventLocation, eventDate,
                      startTime, endTime, eventBudget, guestCount];
        var i;

        for (i = 0; i < fields.length; i++) {
            fields[i].style.borderColor = "";
        }

if (eventName.value.trim() === "") {     
    errors.push("Please enter the event name.");
            eventName.style.borderColor = "red";
        }

        if (eventType.value === "") {
            errors.push("Please select an event type.");
            eventType.style.borderColor = "red";
        }

        if (eventLocation.value === "") {
            errors.push("Please enter the location.");
            eventLocation.style.borderColor = "red";
        }

        if (eventDate.value === "") {
            errors.push("Please select the event date.");
            eventDate.style.borderColor = "red";
        }

        if (startTime.value === "") {
            errors.push("Please select the start time.");
            startTime.style.borderColor = "red";
        }

        if (endTime.value === "") {
            errors.push("Please select the end time.");
            endTime.style.borderColor = "red";
        }

        if (startTime.value !== "" && endTime.value !== "" &&
            endTime.value <= startTime.value) {
            errors.push("End time must be later than start time.");
            endTime.style.borderColor = "red";
        }

        if (eventBudget.value !== "" && Number(eventBudget.value) < 0) {
            errors.push("Budget cannot be negative.");
            eventBudget.style.borderColor = "red";
        }

        if (guestCount.value !== "" &&
            (Number(guestCount.value) < 1 || guestCount.value % 1 !== 0)) {
            errors.push("Guests must be a whole number greater than zero.");
            guestCount.style.borderColor = "red";
        }

        if (errors.length > 0) {
            eventMessage.style.color = "red";
            eventMessage.textContent = errors.join(" ");
            return false;
        }

        eventMessage.style.color = "green";
        eventMessage.textContent = "All information is valid. Event saving will be available after connecting the database.";
        return true;
    }

    eventForm.addEventListener("submit", function (event) {
        event.preventDefault();
        checkEventForm();
    });

    var cancelButton = document.getElementById("cancel-button");

    if (cancelButton !== null) {
        cancelButton.addEventListener("click", function () {
            eventForm.reset();
            eventMessage.textContent = "";
            var inputs = eventForm.querySelectorAll("input, select, textarea");
            var i;
            for (i = 0; i < inputs.length; i++) {
                inputs[i].style.borderColor = "";
            }
        });
    }
}



var eventsSection = document.querySelector(".events-section");

if (eventsSection !== null) {
    var filterLinks = document.querySelectorAll(".filter-section a");
    var eventTable = eventsSection.querySelector("table");
    var eventRows = eventTable.getElementsByTagName("tr");

    function filterEvents(filterName) {
        var i;

        for (i = 1; i < eventRows.length; i++) {
            var dateText = eventRows[i].getElementsByTagName("td")[1].textContent;
            var dateParts = dateText.split("/");
            var eventDay = Number(dateParts[0]);
            var eventMonth = Number(dateParts[1]) - 1;
            var eventYear = Number(dateParts[2]);
            var eventDate = new Date(eventYear, eventMonth, eventDay);
            var today = new Date();
            today.setHours(0, 0, 0, 0);

            if (filterName === "All") {
                eventRows[i].style.display = "";
            } else if (filterName === "Upcoming" && eventDate >= today) {
                eventRows[i].style.display = "";
            } else if (filterName === "Past" && eventDate < today) {
                eventRows[i].style.display = "";
            } else {
                eventRows[i].style.display = "none";
            }
        }
    }

    var filterNames = ["All", "Upcoming", "Past"];
    var j;

    for (j = 0; j < filterLinks.length; j++) {
        filterLinks[j].addEventListener("click", function (event) {
            event.preventDefault();
            filterEvents(this.textContent);
        });
    }
}



var detailsSection = document.querySelector(".event-details");

if (detailsSection !== null) {
    var detailHeadings = detailsSection.getElementsByTagName("h2");
    var taskList = null;
    var guestList = null;
    var purchaseHeading = null;
    var i;

    for (i = 0; i < detailHeadings.length; i++) {
        if (detailHeadings[i].textContent === "Tasks") {
            taskList = detailHeadings[i].nextElementSibling;
        }
        if (detailHeadings[i].textContent === "Guests") {
            guestList = detailHeadings[i].nextElementSibling;
        }
        if (detailHeadings[i].textContent === "Purchases and Expenses") {
            purchaseHeading = detailHeadings[i];
        }
    }

    function addProgressMessage(list, messageText) {
        if (list === null) {
            return null;
        }

        var message = document.createElement("p");
        message.textContent = messageText;
        message.style.fontWeight = "bold";
        list.parentNode.insertBefore(message, list.nextSibling);
        return message;
    }

    var taskProgress = addProgressMessage(taskList, "Completed tasks: 0");
    var guestProgress = addProgressMessage(guestList, "Guests confirmed: 0");

    function updateCheckedCount(list, message, label) {
        if (list === null || message === null) {
            return;
        }

        var checkboxes = list.querySelectorAll('input[type="checkbox"]');
        var checkedCount = 0;
        var i;

        for (i = 0; i < checkboxes.length; i++) {
            if (checkboxes[i].checked === true) {
                checkedCount++;
            }
        }

        message.textContent = label + checkedCount;
    }

    if (taskList !== null) {
        var taskChecks = taskList.querySelectorAll('input[type="checkbox"]');
        for (i = 0; i < taskChecks.length; i++) {
            taskChecks[i].addEventListener("change", function () {
                updateCheckedCount(taskList, taskProgress, "Completed tasks: ");
            });
        }
    }

    if (guestList !== null) {
        var guestChecks = guestList.querySelectorAll('input[type="checkbox"]');
        for (i = 0; i < guestChecks.length; i++) {
            guestChecks[i].addEventListener("change", function () {
                updateCheckedCount(guestList, guestProgress, "Guests confirmed: ");
            });
        }
    }

    if (purchaseHeading !== null) {
        var expenseMessage = document.createElement("p");
        expenseMessage.style.fontWeight = "bold";
        purchaseHeading.parentNode.insertBefore(expenseMessage, purchaseHeading.nextSibling);

        function calculateExpenses() {
            var priceFields = detailsSection.querySelectorAll('input[type="number"]');
            var total = 0;
            var i;

            for (i = 0; i < priceFields.length; i++) {
                if (priceFields[i].value !== "" && Number(priceFields[i].value) > 0) {
                    total = total + Number(priceFields[i].value);
                }
            }

            expenseMessage.textContent = "Total Expenses: " + total + " SAR";
        }

        var prices = detailsSection.querySelectorAll('input[type="number"]');
        for (i = 0; i < prices.length; i++) {
            prices[i].addEventListener("input", calculateExpenses);
        }
        calculateExpenses();
    }

    var saveChangesButton = detailsSection.querySelector(".form-buttons button");
    var detailsMessage = document.createElement("p");
    detailsMessage.style.color = "green";
    detailsSection.querySelector(".form-buttons").appendChild(detailsMessage);

    if (saveChangesButton !== null) {
        saveChangesButton.addEventListener("click", function () {
            detailsMessage.textContent = "Your changes are ready. Permanent saving will be available after connecting the database.";
        });
    }
}



var ratingSection = document.querySelector(".event-rating");

if (ratingSection !== null) {
    var ratingSlider = document.getElementById("rating");
    var ratingButton = ratingSection.querySelector(".primary-button");
    var ratingValue = document.createElement("p");
    var ratingMessage = document.createElement("p");

    ratingValue.style.fontWeight = "bold";
    ratingMessage.style.fontWeight = "bold";

    ratingSection.insertBefore(ratingValue, ratingSlider.nextSibling);
    ratingSection.appendChild(ratingMessage);

    function showRatingValue() {
        ratingValue.textContent = "Your rating: " + ratingSlider.value + " / 5";
    }

    ratingSlider.addEventListener("input", showRatingValue);
    showRatingValue();

    if (ratingButton !== null) {
        ratingButton.addEventListener("click", function () {
            ratingMessage.style.color = "green";
            ratingMessage.textContent = "Thank you for your feedback! Your rating is " + ratingSlider.value + " out of 5.";
        });
    }
}
