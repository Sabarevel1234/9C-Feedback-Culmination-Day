document.getElementById("ratingForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let rating = document.querySelector('input[name="rating"]:checked');
  let comments = document.getElementById("comments").value;

  if (!rating) {
    document.getElementById("status").innerHTML = "Please select a rating!";
    return;
  }

  let templateParams = {
    to_email: "sabarevelsabarevel@gmail.com",
    user_name: name,
    rating: rating.value,
    message: comments
  };

  emailjs.send("service_lejnows", "template_rlm2zxu", templateParams)
    .then(function(response) {
      document.getElementById("status").innerHTML = "✅ Sent!";
      console.log("SUCCESS:", response);
    })
    .catch(function(error) {
      console.log("ERROR:", error);
      document.getElementById("status").innerHTML = "❌ Error: " + error.text;
    });
});