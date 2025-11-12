document.getElementById("decorForm").addEventListener("submit", function(event) {
    event.preventDefault();

    
    // Get selected decor elements
    const selectedElements = [];
document.querySelectorAll('input[name="elements"]:checked').forEach(element => {
        selectedElements.push(element.value);
    });

    // Create the preview result
    const previewDiv = document.getElementById("decorPreview");
    previewDiv.innerHTML = `
        <h3>Theme: ${theme.charAt(0).toUpperCase() + theme.slice(1)}</h3>
        <p>Decor Elements: ${selectedElements.join(", ")}</p>
    `;

   
});  

   
function renderImage() {
    var selected = document.getElementById("selectOption");
    var imgUrl = "";
    if (selected.value == 1) {
        imgUrl = "images/r4.jpg";
    } 
    else if (selected.value == 2) {
        imgUrl = "images/r3.jpeg";
    } else if(selected.value== 3) {
        imgUrl = "images/r5.png";
    } else if(selected.value== 4) {
    imgUrl = "images/party2.png";
    } else if(selected.value== 5) {
        imgUrl = "images/party1.jpg";
    } else if(selected.value== 6) {
        imgUrl = "images/na.jpg";   
    }
    else if(selected.values== 6) {
        imgUrl = "images/n2.jpg";   
    } else (selected.values== 7) 
    {
        imgUrl = "images/n2.jpg";   
    }

   document.getElementById("myImg").src = imgUrl;
  }
  