"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceTemplate = replaceTemplate;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function replaceTemplate(name, verificationLink) {
    return new Promise((res, rej) => {
        const parentDir = path_1.default.join(__dirname, '..');
        const pathConvert = path_1.default.join(parentDir, "templates", "verifyemail.html");
        fs_1.default.readFile(pathConvert, "utf8", (error, data) => {
            if (data && name && verificationLink) {
                const replaced = data
                    .replace(/{{name}}/g, name)
                    .replace(/{{verificationLink}}/g, verificationLink);
                res(replaced);
            }
            else {
                rej("error");
            }
        });
    });
}
//# sourceMappingURL=templates.js.map