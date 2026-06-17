let filters = {
    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    Saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    "HueRotation": {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg",
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px",
    },
    "grayScale": {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%",
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
}

const imageCanvas = document.querySelector("#image-canvas")
const imageInput = document.querySelector("#image-input")
const canvasCTX = imageCanvas.getContext("2d")
const resetButton = document.querySelector("#reset-btn")
const downloadButton=document.querySelector("#download-btn")
const presetsContainer=document.querySelector(".presets")

let file = null;
let image = null;

const filterContainer = document.querySelector(".filters")

function createFilterElement(name, unit = "%", value, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter")

    const input = document.createElement("input");
    input.type = "range";
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p");
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input", (event) => {
        filters[name].value = input.value
        // console.log(name,filters[name])
        applyFilters()
    })

    return div;
}

function createFilters() {
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max)

        filterContainer.appendChild(filterElement)
    })
}

createFilters()

imageInput.addEventListener("change", (event) => {
    const file = event.target.files[0]
    const imageplaceholder = document.querySelector(".placeholder")
    imageCanvas.style.display = "block"
    imageplaceholder.style.display = "none"

    const img = new Image()

    img.src = URL.createObjectURL(file)

    img.onload = () => {
        image = img
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCTX.drawImage(img, 0, 0)
    }

})

function applyFilters() {
    canvasCTX.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

    canvasCTX.filter = `
    brightness(${filters.Brightness.value}${filters.Brightness.unit})
    contrast(${filters.Contrast.value}${filters.Contrast.unit})
    saturate(${filters.Saturation.value}${filters.Saturation.unit})
    hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
    blur(${filters.Blur.value}${filters.Blur.unit})
    grayscale(${filters.grayScale.value}${filters.grayScale.unit})
    sepia(${filters.Sepia.value}${filters.Sepia.unit})
    opacity(${filters.Opacity.value}${filters.Opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
  `.trim()

    canvasCTX.drawImage(image, 0, 0);

}

resetButton.addEventListener("click", () => {
    filters = {
        Brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        Contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        Saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        "HueRotation": {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg",
        },
        Blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px",
        },
        "grayScale": {
            value: 0,
            min: 0,
            max: 100,
            unit: "%",
        },
        Sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%",
        },
        Opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%",
        },
        invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%",
        },
    }
    applyFilters()
    filterContainer.innerHTML = ""
    createFilters()
})

downloadButton.addEventListener("click",()=>{
    const link=document.createElement("a")
    link.download="editedimage.png"
    link.href=imageCanvas.toDataURL()
    link.click()
})


const presets = {
  normal: {
    Brightness: 100,
    Contrast: 100,
    Saturation: 100,
    HueRotation: 0,
    Blur: 0,
    grayScale: 0,
    Sepia: 0,
    Opacity: 100,
    invert: 0,
  },

  vintage: {
    Brightness: 110,
    Contrast: 90,
    Saturation: 70,
    HueRotation: 10,
    Blur: 1,
    grayScale: 10,
    Sepia: 30,
    Opacity: 100,
    invert: 0,
  },

  oldSchool: {
    Brightness: 105,
    Contrast: 120,
    Saturation: 60,
    HueRotation: -10,
    Blur: 0,
    grayScale: 20,
    Sepia: 40,
    Opacity: 100,
    invert: 0,
  },

  blackAndWhite: {
    Brightness: 110,
    Contrast: 130,
    Saturation: 0,
    HueRotation: 0,
    Blur: 0,
    grayScale: 100,
    Sepia: 0,
    Opacity: 100,
    invert: 0,
  },

  faded: {
    Brightness: 115,
    Contrast: 80,
    Saturation: 65,
    HueRotation: 0,
    Blur: 0,
    grayScale: 5,
    Sepia: 15,
    Opacity: 100,
    invert: 0,
  },

  warm: {
    Brightness: 105,
    Contrast: 105,
    Saturation: 120,
    HueRotation: 15,
    Blur: 0,
    grayScale: 0,
    Sepia: 20,
    Opacity: 100,
    invert: 0,
  },

  cool: {
    Brightness: 100,
    Contrast: 110,
    Saturation: 110,
    HueRotation: -15,
    Blur: 0,
    grayScale: 0,
    Sepia: 0,
    Opacity: 100,
    invert: 0,
  },

  cinematic: {
    Brightness: 95,
    Contrast: 140,
    Saturation: 120,
    HueRotation: -5,
    Blur: 0,
    grayScale: 0,
    Sepia: 10,
    Opacity: 100,
    invert: 0,
  },
    sunset: {
    Brightness: 108,
    Contrast: 110,
    Saturation: 135,
    HueRotation: 20,
    Blur: 0,
    grayScale: 0,
    Sepia: 25,
    Opacity: 100,
    invert: 0,
  },

  moody: {
    Brightness: 85,
    Contrast: 150,
    Saturation: 80,
    HueRotation: -10,
    Blur: 0,
    grayScale: 5,
    Sepia: 5,
    Opacity: 100,
    invert: 0,
  },

  washedOut: {
    Brightness: 120,
    Contrast: 70,
    Saturation: 50,
    HueRotation: 0,
    Blur: 0,
    grayScale: 10,
    Sepia: 10,
    Opacity: 100,
    invert: 0,
  },

  dream: {
    Brightness: 112,
    Contrast: 90,
    Saturation: 110,
    HueRotation: 5,
    Blur: 2,
    grayScale: 0,
    Sepia: 10,
    Opacity: 95,
    invert: 0,
  },

  harsh: {
    Brightness: 95,
    Contrast: 180,
    Saturation: 130,
    HueRotation: 0,
    Blur: 0,
    grayScale: 0,
    Sepia: 0,
    Opacity: 100,
    invert: 0,
  },

};

Object.keys(presets).forEach((presetName)=>{
    const presetButton=document.createElement("button")
    presetButton.classList.add("btn")
    presetButton.classList.add("presets-btn")
    presetButton.innerText=presetName
    presetsContainer.appendChild(presetButton)

    presetButton.addEventListener("click",()=>{
        const preset=presets[presetName]
        Object.keys(preset).forEach(filterName=>{
            filters[filterName].value=preset[filterName]
        })
        applyFilters()

        filterContainer.innerHTML=""
        createFilters()
    })
})
