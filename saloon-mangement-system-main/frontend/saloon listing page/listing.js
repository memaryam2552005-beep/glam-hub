script>
function book(){
  window.open("https://wa.me/923001234567?text=I want to book a salon");
}

document.getElementById("search").addEventListener("keyup", function(){
let value = this.value.toLowerCase();
let cards = document.querySelectorAll(".card");

cards.forEach(card=>{
let city = card.getAttribute("data-city");
card.style.display = city.includes(value) ? "flex" : "none";
});
});
</script>
