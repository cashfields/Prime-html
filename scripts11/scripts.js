
/* <script> */
  // JavaScript
  const button = document.getElementById("submitBtn");

  button.addEventListener("click", () => {
    const name = document.getElementById("goto").value;
    console.log(name); // Logs whatever the user typed
        /* alert(name); */
        currentStep=name-1; // text counter
   currentIndex=name-1; // image counter
    /* alert( currentStep + 7); */

        increment()  // update text
        updateVisibility();
         updateDisplay();

        goto.value = "";

  });

/* </script> */



/* <script> */

// Initialize the counter and find total paragraphs
let currentStep = 1;
const totalSteps = document.querySelectorAll('.step').length;

function updateVisibility() {
  // Update the counter text on the screen
  //document.getElementById('counter-display').textContent = currentStep;

  // Loop through all paragraphs to show the active one and hide the rest
  for (let i = 1; i <= totalSteps; i++) {
    const paragraph = document.getElementById(`step-${i}`);
    if (i === currentStep) {
      paragraph.style.display = 'block';
    } else {
      paragraph.style.display = 'none';
    }
  }
}

function increment() {
  if (currentStep < totalSteps)
  {
    currentStep++;
    updateVisibility();
  }
  else
  {
          // wrap up and around
          currentStep =0;
  }

}

function decrement() {
  if (currentStep > 1)
  {
    currentStep--;
    updateVisibility();
  }
  else
  {
                  // wrap down and around
          currentStep =totalSteps+1;
  }



}





    /* </script> */

/*     <!-- 2. The JavaScript Logic --> */
    /* <script> */
        const streamBtn = document.getElementById('toggleScript');
                // Using standard quotes and \n

        streamBtn.addEventListener('click', () => {
            // Check if the document is already in fullscreen mode
            if (!document.fullscreenElement) {
                // If not, request fullscreen on the entire document element (the whole page)
                document.documentElement.requestFullscreen()
                    .then(() => {
                        streamBtn.textContent = "Exit";
                    })
                    .catch((err) => {
                        alert(`Error attempting to enable fullscreen: ${err.message}`);
                    });
            } else {
                // If already in fullscreen, exit it
                document.exitFullscreen();
                streamBtn.textContent = "Full";

            }
        });

        /* Optional: Listen for the Esc key or external changes to update the button text */
        document.addEventListener('fullscreenchange', () => {
            if (!document.fullscreenElement) {
                streamBtn.textContent = "Full";

            }
        });
    /* </script> */










    /* <script> */
        // REPLACE THESE WITH YOUR EXACT PNG FILE NAMES
        const images = [
"./images11/b0001.png",                                            // 01           1
"./images11/b0002.png",                                            // 02           2
"./images11/b0003.png",                                            // 03           3
"./images11/b0004.png",                                            // 04           4
"./images11/b0005.png",                                            // 05           5
"./images11/b0006.png",                                            // 06           6
"./images11/b0007.png",                                            // 07           7
"./images11/b0008.png",                                            // 08           8
"./images11/b0009.png",                                            // 09           9
"./images11/b0010.png",                                            // 10          10
"./images11/riseodd3.png",                                         // 10a 11      11
"./images11/riseodd4.png",                                         // 10b 12      12
"./images11/b0011.png",                                            // 11  13      13
"./images11/b0014.png",                                            // 14  14      14
"./images11/b0014a.png",                                           // 14  15      15
"./images11/riseeven2.png",                                        // 16  16      16
"./images11/riseeven4.png",                                        // 17          17
"./images11/b0017.png",                                            // 17          18
"./images11/b0018.png",                                            // 18          19
"./images11/b0021.png",                                            // 20          25
"./images11/b0023.png",                                            // 21          26
"./images11/a0004.png",                                            // 22          27
"./images11/area.png",                                             // 19          20
"./images11/area1.png",                                            // 19          21
"./images11/area2.png",                                            // 19          22
"./images11/area3.png",                                            // 19          23
"./images11/cubecount.png",                                        // 23          24
"./images11/formulaexcel.png",                                      // 24          28
"./images11/Black Thatch.bmp",                                     // 25          29
"./images11/I0217.png",                                            // 26          30
"./images11/I0217.png",                                            // 27          31

        ];

        // Use a relative path if your PNGs are in a specific folder (e.g., 'images/image1.png')
        // const images = ['images/slide1.png', 'images/slide2.png'];

        let currentIndex = 0;

        function updateDisplay() {
            const imgElement = document.getElementById('walkthrough-img');
            const counterElement = document.getElementById('counter');
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');

            imgElement.src = images[currentIndex];
                        //alert(images[currentIndex])
                        viewmebig = images[currentIndex]
                        //alert(viewmebig)
                        //alert(imgElement.src)
            counterElement.textContent = `${currentIndex + 1} of ${images.length}`;

            // Handle button states
//            prevBtn.disabled = currentIndex === 0;
//            nextBtn.disabled = currentIndex === images.length - 1;
        }

        function nextImage() {
            if (currentIndex < images.length - 1) {
                currentIndex++;
                updateDisplay();
            }
                        else
                        {
        // set wrap up
                                                  increment();
                                  currentIndex = 0;

                                  updateDisplay();


                        }
        }

//        function prevImage() {
//            if (currentIndex > 0) {
//                currentIndex--;
//                updateDisplay();
//            }

        function prevImage()
                        {
           if (currentIndex > 0) {
                currentIndex--;
                updateDisplay();
            }
            else

                {
        // set wrap down
                decrement();
                currentIndex = images.length-1;

                                  updateDisplay();


           }

        }

        // Initialize on load
        if (images.length > 0) {
            updateDisplay();
        } else {
            document.getElementById('image-container').innerHTML = '<p>No images found.</p>';
        }
    /* </script> */



  function viewbig() {
/* alert("here " + viewmebig ) */
/* window.open("viewbig.html?image="+viewmebig, "_blank"); */
window.open("viewbig.html?image=" + encodeURIComponent(viewmebig), "_blank");


  }


  /* need to cycle the first screen up and down , with a pause */
  /* this will sync the paragraph number text back to 1 */
  window.addEventListener('load', (event) => {
    console.log('The page, including images and stylesheets, is fully loaded.');
    // Your code here

        increment()
        setTimeout(() => {
    console.log("This runs 1 second later");
}, 1000);
        decrement()
});





