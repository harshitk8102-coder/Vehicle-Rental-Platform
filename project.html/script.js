var vehicles = [
      {
        id: 1,
        name: "Honda City",
        category: "Sedan",
        price: 800,
        available: true,
        image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Honda/City/13532/1782194308103/front-left-side-47.jpg"
      },
      {
        id: 2,
        name: "Toyota Fortuner",
        category: "SUV",
        price: 1000,
        available: true,
        image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Fortuner/10904/1755846017683/front-left-side-47.jpg"
      },
      {
        id: 3,
        name: "Royal Enfield 350",
        category: "Bike",
        price: 400,
        available: true,
        image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/motorcycle/g/a/9/-original-imahdx2ywfmenehb.jpeg?q=70"
      },
      {
        id: 4,
        name: "Hyundai Verna",
        category: "Sedan",
        price: 700,
        available: true,
        image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Verna-Facelift/13312/1773040519044/front-left-side-47.jpg"
      },
      {
        id: 5,
        name: "Mahindra Scorpio",
        category: "SUV",
        price: 1200,
        available: true,
        image: "https://imgd.aeplcdn.com/1920x1080/n/cw/ec/40432/scorpio-n-exterior-right-front-three-quarter-138.png?isig=0&q=80&q=80"
      },
      {
        id: 6,
        name: "Yamaha R15",
        category: "Bike",
        price: 500,
        available: true,
        image: "https://www.yamaha-motor-india.com/theme/v4/images/webp_images/r_series_all/r15s/color/matte-black.webp"
      }
    ];

    var bookings = [
      { id: 101, customer: "Amit Kumar", vehicleId: 1, vehicleName: "Honda City", dates: "2026-12-05 to 2026-12-07", cost: 1600, status: "Confirmed" }
    ];

    var messageTimer = null;

    // Fallback image by category when admin adds a vehicle without an image URL
    function getDefaultCategoryImage(category) {
      if (category === "SUV") {
        return "https://stimg.cardekho.com/images/carexteriorimages/630x420/Toyota/Fortuner/10904/1755846017683/front-left-side-47.jpg";
      } else if (category === "Bike") {
        return "https://www.yamaha-motor-india.com/theme/v4/images/webp_images/r_series_all/r15s/color/matte-black.webp";
      }
      return "https://stimg.cardekho.com/images/carexteriorimages/930x620/Honda/City/13532/1782194308103/front-left-side-47.jpg";
    }

    // 2. FUNCTION TO SWITCH BETWEEN PAGES (SHOW / HIDE)
    function showPage(pageId) {
      var pages = document.getElementsByClassName("page-section");
      for (var i = 0; i < pages.length; i++) {
        pages[i].style.display = "none";
      }

      document.getElementById(pageId).style.display = "block";
      updateAllScreens();
    }

    // 3. FUNCTION TO SHOW A SIMPLE NOTIFICATION MESSAGE
    function showMessage(text) {
      var box = document.getElementById("message-box");
      box.innerText = text;
      box.style.display = "block";

      if (messageTimer !== null) {
        clearTimeout(messageTimer);
      }

      messageTimer = setTimeout(function() {
        box.style.display = "none";
      }, 3000);
    }

    // 4. DISPLAY VEHICLES ON HOME PAGE AND VEHICLES PAGE
    function displayVehicles() {
      var searchText = document.getElementById("search-box").value.toLowerCase();
      var selectedCategory = document.getElementById("category-select").value;

      var allListHTML = "";
      var featuredHTML = "";

      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];

        var matchesName = v.name.toLowerCase().indexOf(searchText) !== -1;
        var matchesCategory = (selectedCategory === "All" || v.category === selectedCategory);

        var statusText = v.available ? "Available" : "Booked";
        var buttonHTML = "";

        if (v.available === true) {
          buttonHTML = '<button class="btn" onclick="goToBooking(' + v.id + ')">Book Now</button>';
        } else {
          buttonHTML = '<button class="btn" disabled>Not Available</button>';
        }

        var fallbackImg = getDefaultCategoryImage(v.category);
        var imgSrc = v.image ? v.image : fallbackImg;

        var card = '<div class="vehicle-card">' +
                     '<div>' +
                       '<img class="vehicle-img" src="' + imgSrc + '" alt="' + v.name + '" onerror="this.onerror=null;this.src=\'' + fallbackImg + '\';">' +
                       '<h3>' + v.name + '</h3>' +
                       '<p>Category: <strong>' + v.category + '</strong></p>' +
                       '<p>Price: <strong>₹' + v.price + ' / day</strong></p>' +
                       '<p>Status: ' + statusText + '</p>' +
                     '</div>' +
                     buttonHTML +
                   '</div>';

        if (matchesName && matchesCategory) {
          allListHTML = allListHTML + card;
        }

        if (i < 3) {
          featuredHTML = featuredHTML + card;
        }
      }

      document.getElementById("all-vehicles-list").innerHTML = allListHTML;
      document.getElementById("featured-vehicles-list").innerHTML = featuredHTML;
    }

    // 5. OPEN BOOKING PAGE WITH SELECTED VEHICLE
    function goToBooking(vehicleId) {
      showPage("booking-page");
      document.getElementById("booking-vehicle-select").value = vehicleId;
      calculatePrice();
    }

    // Populate dropdown with available vehicles
    function fillBookingDropdown() {
      var select = document.getElementById("booking-vehicle-select");
      var currentSelected = Number(select.value);
      var optionsHTML = "";

      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        if (v.available === true || v.id === currentSelected) {
          var labelSuffix = v.available ? "" : " (Currently Booked)";
          optionsHTML = optionsHTML + '<option value="' + v.id + '">' + v.name + ' (₹' + v.price + '/day)' + labelSuffix + '</option>';
        }
      }

      select.innerHTML = optionsHTML;

      if (currentSelected) {
        select.value = currentSelected;
      }
    }

    // 6. CALCULATE RENTAL PRICE BASED ON DATES
    function calculatePrice() {
      var vehicleId = Number(document.getElementById("booking-vehicle-select").value);
      var pickup = document.getElementById("pickup-date").value;
      var returnDate = document.getElementById("return-date").value;
      var hint = document.getElementById("date-hint");

      var dailyPrice = 0;
      for (var i = 0; i < vehicles.length; i++) {
        if (vehicles[i].id === vehicleId) {
          dailyPrice = vehicles[i].price;
        }
      }

      var days = 1;
      var invalidRange = false;

      if (pickup !== "" && returnDate !== "") {
        var d1 = new Date(pickup);
        var d2 = new Date(returnDate);
        var diffTime = d2 - d1;
        var diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 0) {
          invalidRange = true;
          days = 1;
        } else if (diffDays === 0) {
          days = 1;
        } else {
          days = diffDays;
        }
      }

      hint.style.display = invalidRange ? "block" : "none";

      var total = dailyPrice * days;
      document.getElementById("total-cost").innerText = total;
    }

    // 7. SUBMIT BOOKING FORM
    function createBooking(event) {
      event.preventDefault();

      var vehicleId = Number(document.getElementById("booking-vehicle-select").value);
      var customerName = document.getElementById("customer-name").value.trim();
      var pickup = document.getElementById("pickup-date").value;
      var returnDate = document.getElementById("return-date").value;

      if (pickup && returnDate && new Date(returnDate) < new Date(pickup)) {
        showMessage("Please select a return date on or after the pick-up date.");
        return;
      }

      var selectedVehicle = null;
      for (var i = 0; i < vehicles.length; i++) {
        if (vehicles[i].id === vehicleId) {
          selectedVehicle = vehicles[i];
          break;
        }
      }

      if (!selectedVehicle || !selectedVehicle.available) {
        showMessage("Selected vehicle is not available.");
        return;
      }

      selectedVehicle.available = false;
      var totalCost = Number(document.getElementById("total-cost").innerText);

      var maxId = 100;
      for (var bIdx = 0; bIdx < bookings.length; bIdx++) {
        if (bookings[bIdx].id > maxId) {
          maxId = bookings[bIdx].id;
        }
      }

      var newBooking = {
        id: maxId + 1,
        customer: customerName,
        vehicleId: selectedVehicle.id,
        vehicleName: selectedVehicle.name,
        dates: pickup + " to " + returnDate,
        cost: totalCost,
        status: "Confirmed"
      };

      bookings.push(newBooking);

      event.target.reset();
      showMessage("Booking Confirmed! Your Booking ID is #" + newBooking.id);
      showPage("mybookings-page");
    }

    // 8. LOGIN AND REGISTRATION FUNCTIONS
    function handleLogin(event) {
      event.preventDefault();
      var email = document.getElementById("login-email").value;
      document.getElementById("logged-user-text").innerText = "Current User: " + email;
      showMessage("Login successful! Welcome back, " + email);
      showPage("vehicles-page");
    }

    function handleRegister(event) {
      event.preventDefault();
      var name = document.getElementById("reg-name").value;
      document.getElementById("logged-user-text").innerText = "Current User: " + name;
      showMessage("Registration successful! Welcome, " + name);
      showPage("vehicles-page");
    }

    function demoLogin(role) {
      document.getElementById("logged-user-text").innerText = "Current User: Demo " + role;
      showMessage("Demo " + role + " login successful!");
      if (role === "Admin") {
        showPage("admin-page");
      } else {
        showPage("vehicles-page");
      }
    }

    // 9. DISPLAY MY BOOKINGS TABLE & CANCEL BOOKING
    function displayMyBookings() {
      var tbody = document.getElementById("my-bookings-tbody");
      var rowsHTML = "";

      for (var i = 0; i < bookings.length; i++) {
        var b = bookings[i];
        var actionHTML = "-";

        if (b.status === "Confirmed") {
          actionHTML = '<button class="btn-red" onclick="cancelBooking(' + b.id + ')">Cancel</button>';
        }

        rowsHTML = rowsHTML +
          '<tr>' +
            '<td>#' + b.id + '</td>' +
            '<td>' + b.customer + '</td>' +
            '<td>' + b.vehicleName + '</td>' +
            '<td>' + b.dates + '</td>' +
            '<td>₹' + b.cost + '</td>' +
            '<td>' + b.status + '</td>' +
            '<td>' + actionHTML + '</td>' +
          '</tr>';
      }

      tbody.innerHTML = rowsHTML;
    }

    function cancelBooking(bookingId) {
      for (var i = 0; i < bookings.length; i++) {
        if (bookings[i].id === bookingId) {
          bookings[i].status = "Cancelled";

          var vId = bookings[i].vehicleId;
          for (var j = 0; j < vehicles.length; j++) {
            if (vehicles[j].id === vId) {
              vehicles[j].available = true;
            }
          }
        }
      }

      showMessage("Booking #" + bookingId + " has been cancelled.");
      updateAllScreens();
    }

    // 10. ADMIN DASHBOARD FUNCTIONS
    function addNewVehicle(event) {
      event.preventDefault();

      var name = document.getElementById("new-vehicle-name").value.trim();
      var category = document.getElementById("new-vehicle-category").value;
      var price = Number(document.getElementById("new-vehicle-price").value);
      var customImage = document.getElementById("new-vehicle-image").value.trim();

      var maxVehicleId = 0;
      for (var i = 0; i < vehicles.length; i++) {
        if (vehicles[i].id > maxVehicleId) {
          maxVehicleId = vehicles[i].id;
        }
      }

      var newVehicle = {
        id: maxVehicleId + 1,
        name: name,
        category: category,
        price: price,
        available: true,
        image: customImage || getDefaultCategoryImage(category)
      };

      vehicles.push(newVehicle);
      event.target.reset();
      showMessage("New vehicle '" + name + "' added!");
      updateAllScreens();
    }

    function displayAdminDashboard() {
      document.getElementById("admin-total-vehicles").innerText = vehicles.length;
      document.getElementById("admin-total-bookings").innerText = bookings.length;

      var totalRevenue = 0;
      for (var i = 0; i < bookings.length; i++) {
        if (bookings[i].status !== "Cancelled") {
          totalRevenue = totalRevenue + bookings[i].cost;
        }
      }
      document.getElementById("admin-total-revenue").innerText = "₹" + totalRevenue;

      var vRows = "";
      for (var i = 0; i < vehicles.length; i++) {
        var v = vehicles[i];
        var status = v.available ? "Available" : "Booked";
        vRows = vRows +
          '<tr>' +
            '<td>' + v.id + '</td>' +
            '<td>' + v.name + '</td>' +
            '<td>' + v.category + '</td>' +
            '<td>₹' + v.price + '</td>' +
            '<td>' + status + '</td>' +
          '</tr>';
      }
      document.getElementById("admin-vehicles-tbody").innerHTML = vRows;

      var bRows = "";
      for (var i = 0; i < bookings.length; i++) {
        var b = bookings[i];
        bRows = bRows +
          '<tr>' +
            '<td>#' + b.id + '</td>' +
            '<td>' + b.customer + '</td>' +
            '<td>' + b.vehicleName + '</td>' +
            '<td>' + b.dates + '</td>' +
            '<td>₹' + b.cost + '</td>' +
            '<td>' + b.status + '</td>' +
          '</tr>';
      }
      document.getElementById("admin-bookings-tbody").innerHTML = bRows;
    }

    // 11. HELPER FUNCTION TO REFRESH EVERYTHING ON THE PAGE
    function updateAllScreens() {
      displayVehicles();
      fillBookingDropdown();
      calculatePrice();
      displayMyBookings();
      displayAdminDashboard();
    }

    // Run once when the page loads
    updateAllScreens();