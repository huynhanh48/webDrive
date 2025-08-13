import { rejects } from 'assert';
import fs from 'fs';
import path from 'path';
function replaceTemplate(name?: string, verificationLink?: string): Promise<string> {


    return new Promise((res, rej) => {
        const parentDir = path.join(__dirname, '..');
        const pathConvert = path.join(parentDir, "templates", "verifyemail.html");
        fs.readFile(pathConvert, "utf8", (error, data) => {
            if (data && name && verificationLink) {
                const replaced = data
                    .replace(/{{name}}/g, name)
                    .replace(/{{verificationLink}}/g, verificationLink);
                res(replaced);
            }
            else {
                rej("error")
            }


        })
    })
}
function replaceTemplateReset(name?: string, verificationLink?: string): Promise<string> {


    return new Promise((res, rej) => {
        const parentDir = path.join(__dirname, '..');
        const pathConvert = path.join(parentDir, "templates", "verifypassword.html");
        fs.readFile(pathConvert, "utf8", (error, data) => {
            if (data && name && verificationLink) {
                const replaced = data
                    .replace(/{{name}}/g, name)
                    .replace(/{{verificationLink}}/g, verificationLink);
                res(replaced);
            }
            else {
                rej("error")
            }


        })
    })
}

export { replaceTemplate, replaceTemplateReset }