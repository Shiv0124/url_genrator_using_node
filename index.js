import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';
import { url } from 'inspector';

inquirer
  .prompt([{
    message : "type your URL",
     name: "URL"

  }])
  .then((answers) => {
    const url = answers.URL;
    const timestamp = Date.now();
    var qr_svg = qr.image(url);
qr_svg.pipe(fs.createWriteStream(`qr_image ${timestamp}.png`));
 fs.appendFile("url_data.txt",url, "\n", (err) => {
         if (err) throw err;
         console.log("the url data is store !");
 });
  })
  .catch((error) => {
    if (error.isTtyError) {
      // Prompt couldn't be rendered in the current environment
    } else {
      // Something else went wrong
    }
  });