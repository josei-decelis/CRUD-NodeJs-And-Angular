const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());

let videojuegos = [
  { id: 1, nombre: "The Legend of Zelda: Breath of the Wild", genero: "Aventura" },
  { id: 2, nombre: "God of War", genero: "Acción" },
  { id: 3, nombre: "Minecraft", genero: "Sandbox" },
];

app.get("/", (req, res) => {
  /* res.send("Hello World! ss"); */
  return res.json(videojuegos)
});
app.get("/mis-videojuegos", (req, res) => {
  /* res.send("Hello World! ss"); */
  return res.json([
    videojuegos[0],
    videojuegos[2], 
  ])
});

app.post("/guardar-videojuego", (req, res) => {
  const nuevoVideojuego = {
    id: videojuegos.length + 1,
    nombre: req.body.nombre,
    genero: req.body.genero,
  }
  videojuegos.push(nuevoVideojuego);
  return res.status(200).json(nuevoVideojuego);
})

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
