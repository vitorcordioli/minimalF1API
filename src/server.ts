import fastify from "fastify";
import cors from "@fastify/cors";

const app = fastify();

app.register(cors, {
  origin: "*",
  methods: ["GET"],
  allowedHeaders: ["Content-Type"],
  credentials: true
});

interface DriverParams {
  id: string;
};

const teams: Array<{ id: number; name: string; base: string }> = [
  { id: 1, name: "McLaren", base: "Woking, UK" },
  { id: 2, name: "Ferrari", base: "Maranello, Italy" },
  { id: 3, name: "Mercedes", base: "Brackley, UK" },
  { id: 4, name: "Red Bull Racing", base: "Milton Keynes, UK" },
  { id: 5, name: "Williams", base: "Grove, UK" },
  { id: 6, name: "Aston Martin", base: "Silverstone, UK" },
  { id: 7, name: "Racing Bulls", base: "Faenza / Milton Keynes, Italy / UK" },
  { id: 8, name: "Kick Sauber", base: "Hinwil, Switzerland" },
  { id:9, name: "Haas", base: "Kannapolis, USA" },
  { id:10, name: "Alpine", base: "Enstone, UK" },
];

const drivers: Array<{ id: number; name: string; team: string }> = [
  { id: 1, name: "Lando Norris", team: "McLaren" },
  { id: 2, name: "Oscar Piastri", team: "McLaren" },
  { id: 3, name: "Charles Leclerc", team: "Ferrari" },
  { id: 4, name: "Lewis Hamilton", team: "Ferrari" },
  { id: 5, name: "George Russell", team: "Mercedes" },
  { id: 6, name: "Kimi Antonelli", team: "Mercedes" },
  { id: 7, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 8, name: "Yuki Tsunoda", team: "Red Bull Racing" },
  { id: 9, name: "Alex Albon", team: "Williams" },
  { id: 10, name: "Carlos Sainz", team: "Williams" },
  { id: 11, name: "Lance Stroll", team: "Aston Martin" },
  { id: 12, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 13, name: "Isack Hadjar", team: "Racing Bulls" },
  { id: 14, name: "Liam Lawson", team: "Racing Bulls" },
  { id: 15, name: "Nico Hulkenberg", team: "Kick Sauber" },
  { id: 16, name: "Gabriel Bortoleto", team: "Kick Sauber" },
  { id: 17, name: "Esteban Ocon", team: "Haas" },
  { id: 18, name: "Oliver Bearman", team: "Haas" },
  { id: 19, name: "Pierre Gasly", team: "Alpine" },
  { id: 20, name: "Franco Colapinto", team: "Alpine" },
];

app.get("/teams", async (req, res) => {
  res.type("application/json").code(200);

  return teams;
});

app.get("/drivers", async (req, res) => {
  res.type("application/json").code(200);

    return drivers;
});

app.get<{Params: DriverParams}>("/drivers/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const driver = drivers.find(driver => driver.id === id);

    if (!driver) {
        return res.status(404).send({ error: "Driver not found" });
    } else {
        res.type("application/json").code(200);
        return driver;
    }

});

app.listen({ port: 3000 }, () => {
  console.log("Server is running on http://localhost:3000");
});
