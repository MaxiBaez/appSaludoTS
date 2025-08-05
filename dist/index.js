"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const rl = readline_1.default.createInterface({
    input: process.stdin,
    output: process.stdout
});
rl.question("¿Cómo te llamás? ", (nombre) => {
    const ahora = new Date();
    console.log(`¡Hola, ${nombre}! Son las ${ahora.toLocaleTimeString()} del ${ahora.toLocaleDateString()}.`);
    rl.close();
});
