script>
function bookService(serviceName) {
  let phoneNumber = "923001234567"; // apna number likho

  let message = "Hello, I want to book " + serviceName + "service";

  let url = "https://wa.me/" + phoneNumber + "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}
</script>
