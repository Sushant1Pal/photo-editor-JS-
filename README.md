# 📸 Photo Editor

A simple and interactive web-based Photo Editor built using HTML, CSS, and JavaScript. This application allows users to upload images, apply editing presets, reset changes, and download the edited image.

## 🚀 Features

* Upload images from your device
* Apply image editing presets and filters
* Real-time preview using HTML5 Canvas
* Reset image to its original state
* Download edited images
* Clean and responsive user interface

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* HTML5 Canvas API

## 📂 Project Structure

```text
Photo-Editor/
│
├── index.html
├── style.css
├── utilities.css
├── script.js
└── README.md
```

## ⚙️ How It Works

1. Click the upload button and select an image.
2. The image is rendered onto the canvas.
3. Choose a preset or filter to modify the image.
4. Use the Reset button to restore the original image.
5. Click Download to save the edited image locally.

## 📸 Main Components

### Canvas

Used to display and manipulate the uploaded image.

```javascript
const imageCanvas = document.querySelector("#image-canvas");
const canvasCTX = imageCanvas.getContext("2d");
```

### Image Upload

```javascript
const imageInput = document.querySelector("#image-input");
```

### Reset Functionality

```javascript
const resetButton = document.querySelector("#reset-btn");
```

### Download Functionality

```javascript
const downloadButton = document.querySelector("#download-btn");
```

### Presets Container

```javascript
const presetsContainer = document.querySelector(".presets");
```

## 🏃 Running the Project

1. Clone the repository:

```bash
git clone [https://github.com/Sushant1Pal/photo-editor-JS-]
```

2. Open the project folder.

3. Launch `index.html` in your browser.

No additional dependencies or installation required.

## 🔮 Future Improvements

* Brightness, contrast, saturation controls
* Crop and resize tools
* Rotate and flip image options
* Undo/Redo functionality
* Dark mode support
* Multiple filter packs

## 🤝 Contributing

Contributions are welcome. Feel free to fork the repository and submit a pull request.

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ using JavaScript and the Canvas API.
