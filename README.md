

#  QR Code Generator (Node.js)

A simple and efficient Node.js application that generates a QR code image from a user-provided URL.

## Features
* **User Input:** Accepts any valid URL via the terminal/console.
* **Instant Generation:** Quickly converts the URL into a QR code.
* **Local Storage:** Saves the generated QR code as a `.png` file directly in your project folder.
* **Scannable:** The output image can be scanned by any standard QR code reader or smartphone camera.

##  Technologies Used
* **Node.js**: The runtime environment.
* **Inquirer** : For capturing user input in the command line.
* **qr-image** : For generating the 2D matrix image.

## Project Structure
```text
URL_GENRATOR_USING_NODE/
├── node_modules/       # Dependencies (not pushed to GitHub)
├── index.js            # Main script logic
├── package.json        # Project metadata and dependencies
├── .gitignore          # Files to ignore (node_modules, etc.)
└── qr_img.png          # Generated Output example

```

## Installation

1. **Clone the repository** (or download the source code):
```bash
git clone [https://github.com/YOUR_USERNAME/url-generator-node.git]
```


2. **Navigate to the project directory:**
```bash
cd url-generator-node

```


3. **Install dependencies:**
Since `node_modules` is not included in the repository, you need to install the required packages:
```bash
npm install

```



## 🏃‍♂️ How to Run

1. Open your terminal inside the project folder.
2. Run the application using Node:
```bash
node index.js

```


3. **Enter the URL:** 
When prompted, type or paste the website link you want to convert (e.g., `https://www.google.com`).
4. **Check the output:** 
Look in your project folder. A new `.png` file (e.g., `qr_img.png`) will appear.

## 📝 License

This project is open-source and free to use.
