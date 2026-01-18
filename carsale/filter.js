document.addEventListener("DOMContentLoaded", () => {
    const filterBtn = document.getElementById("filterBtn");
  
    filterBtn.addEventListener("click", () => {
      const brand = document.getElementById("brandFilter").value;
      const price = document.getElementById("priceFilter").value;
      const fuel = document.getElementById("fuelFilter").value;
  
      const vehicles = document.querySelectorAll(".card1");
  
      vehicles.forEach(vehicle => {
        const vBrand = vehicle.getAttribute("data-brand");
        const vPrice = vehicle.getAttribute("data-price");
        const vFuel = vehicle.getAttribute("data-fuel");
  
        const matchesBrand = (brand === "all" || brand === vBrand);
        const matchesPrice = (price === "all" || price === vPrice);
        const matchesFuel = (fuel === "all" || fuel === vFuel);
  
        if (matchesBrand && matchesPrice && matchesFuel) {
          vehicle.style.display = "block";
        } else {
          vehicle.style.display = "none";
        }
      });
    });
  });
  