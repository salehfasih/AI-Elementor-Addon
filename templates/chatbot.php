<?php

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly.
}

?>


<div class="tab_wrapper">
  <!-- Tabs -->
  <div class="tab_header">
    <div class="tab_btn active" data-tab="text_tab">Text Generate</div>
    <div class="tab_btn" data-tab="image_tab">Image Generate</div>
  </div>

  <!-- Text Generate Tab -->
  <div class="tab_content active" id="text_tab">
    <h2>Elementor AI ChatBot</h2>
    <p>Ask any question and get the answer</p>
    <form id="chat_form">
      <div class="chat_box">
        <input type="text" id="user_input" placeholder="Type your message...">
        <input type="submit" value="Submit" id="chat_btn" class="send_btn">
      </div>
    </form>
    <div id="chat_message"></div>
  </div>

  <!-- Image Generate Tab -->
  <div class="tab_content" id="image_tab">
    <h2>AI Image Generator</h2>
    <p>Enter prompt to generate an image</p>
    <form id="image_form">
      <div class="chat_box">
        <input type="text" id="image_input" placeholder="Enter image prompt...">
        <input type="submit" value="Generate" id="image_btn" class="send_btn">
      </div>
    </form>
    <div id="image_message"></div>
  </div>
</div>


<script>
  // Tab Switching
  const tabs = document.querySelectorAll(".tab_btn");
  const contents = document.querySelectorAll(".tab_content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      contents.forEach(c => c.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });

//   // Text Form
//   document.getElementById("chat_form").addEventListener("submit", function(e){
//     e.preventDefault();
//     let userInput = document.getElementById("user_input").value;
//     document.getElementById("chat_message").innerText = "You asked: " + userInput + "\n\nAI response will appear here...";
//     document.getElementById("user_input").value = "";
//   });

//   // Image Form
//   document.getElementById("image_form").addEventListener("submit", function(e){
//     e.preventDefault();
//     let imagePrompt = document.getElementById("image_input").value;
//     document.getElementById("image_message").innerHTML = "Prompt: " + imagePrompt + "<br><img src='https://via.placeholder.com/400x250?text=Generated+Image' alt='Generated Image'>";
//     document.getElementById("image_input").value = "";
//   });
</script>