import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

inquirer
  .prompt([{
    message: "Type your URL:",
    name: "URL"
  }])
  .then((answers) => {
    const url = answers.URL;

  
    const files = fs.readdirSync("./");
    
    const qrFiles = files.filter(file => file.startsWith("qr_") && file.endsWith(".png"));
    const nextNumber = qrFiles.length + 1;
    const fileName = `qr_${nextNumber}.png`;

    const qr_svg = qr.image(url);
    qr_svg.pipe(fs.createWriteStream(fileName));
    console.log(`Saved as: ${fileName}`);

   
    fs.appendFile("url_data.txt", url + "\n", (err) => {
      if (err) throw err;
      console.log("URL data stored!");
    });
  })
  .catch((error) => {
    console.error("Error:", error);
  });
