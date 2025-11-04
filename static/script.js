// script.js
document.addEventListener("DOMContentLoaded", function() {
    const buttons = document.querySelectorAll(".neumorphic");
    const contents = document.querySelectorAll(".content");
  
    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        // Hide all contents
        contents.forEach(content => content.style.display = "none");
  
        // Show the corresponding content
        contents[index].style.display = "block";
      });
    });
  });
  
document.addEventListener('DOMContentLoaded', function() {
    var toggleCheckbox = document.querySelector('.toggle-checkbox');
    var rawDataDiv = document.getElementById('raw-data');
    var cleanedDataDiv = document.getElementById('cleaned-data')
    // By default show raw content
    rawDataDiv.style.display = 'block'

    toggleCheckbox.addEventListener('change', function() {
      if (toggleCheckbox.checked) {
        cleanedDataDiv.style.display = 'block';
        rawDataDiv.style.display = 'none';
      } else {
        rawDataDiv.style.display = 'block';
        cleanedDataDiv.style.display = 'none';
      }
    });
  });

function show(id) {
  var x = document.getElementById(id);
  if (x.style.display === "none") {
    x.style.display = "block";
  } else {
    x.style.display = "none";
  }
}

function showContent(contentId) {
  // Hide all content sections
  var contentSections = document.getElementsByClassName("content-section");
  for (var i = 0; i < contentSections.length; i++) {
    contentSections[i].style.display = "none";
  }
  // Show the selected content section
  document.getElementById(contentId).style.display = "block";
}
