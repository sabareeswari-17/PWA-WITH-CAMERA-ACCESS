if("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/source/sw.js").then(registration => { 
        console.log("SW Registered");
        console.log(registration);
    }).catch(error => {
        console.log("SW Registration failed");
        console.log(error);
        })
}

async function openCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
        captureBox.style.display = 'block';
    } catch (error) {
        console.error('Error accessing camera:', error);
    }
}
function take_snapshot() {
    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // You can store the image data or display it in an image element as needed.
    const imageDataUrl = canvas.toDataURL('image/png');

    // Display the captured image in a box
    const imageBox = document.createElement('div');
    const image = new Image();
    image.src = imageDataUrl;
    imageBox.appendChild(image);
    document.body.appendChild(imageBox);
}
captureBox.style.display = 'none';
