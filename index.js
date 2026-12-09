document.addEventListener("DOMContentLoaded", function () {
    var navLinks = document.getElementById("navLinks");
    var hamburger = document.getElementById("hamburger");
  
    hamburger.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
  });
  
  function animateCounter(id, start, end, duration) {
    let obj = document.getElementById(id);
    let current = start;
    let range = end - start;
    let increment = range / (duration / 10);
  
    let timer = setInterval(() => {
        current += increment;
        obj.textContent = Math.floor(current);
  
        if (current >= end) {
            obj.textContent = end;
            clearInterval(timer);
        }
    }, 10);
  }
  
  document.addEventListener("DOMContentLoaded", function () {
    animateCounter("total-visitors", 1000000, 1253486, 2000);
    animateCounter("total-bookings", 3000, 35789, 2000);
    animateCounter("total-animals", 100, 200, 175);
    animateCounter("tickets-sold", 500000, 650000, 2000);
    animateCounter("visitors-today", 1000, 2560, 2000);
  });
  