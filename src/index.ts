import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("¿Cómo te llamás? ", (nombre) => {
  const ahora = new Date();
  console.log(`¡Hola, ${nombre}! Son las ${ahora.toLocaleTimeString()} del ${ahora.toLocaleDateString()}.`);
  rl.close();
});
