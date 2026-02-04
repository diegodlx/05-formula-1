import fastify from "fastify";
import cors from "@fastify/cors";
import { request } from "http";

const server = fastify({logger: true});

server.register(cors, {
  origin: "*",
});

const teams = [
  { id: 1, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 2, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 3, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 4, name: "Ferrari", base: "Maranello, Italy" },
  { id: 5, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 6, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 7, name: "Alfa Romeo Racing", base: "Hinwil, Switzerland" },
  { id: 8, name: "AlphaTauri", base: "Faenza, Italy" },
  { id: 9, name: "Williams", base: "Grove, United Kingdom" },
  { id: 10, name: "Haas", base: "Kannapolis, United States" },
  { id: 11, name: "Uralkali Haas F1 Team", base: "Banbury, United Kingdom" },
  { id: 12, name: "Scuderia Toro Rosso", base: "Faenza, Italy" },
];

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
    { id: 2, name: "Sergio Pérez", team: "Red Bull Racing" },
    { id: 3, name: "Charles Leclerc", team: "Ferrari" },
    { id: 4, name: "Lewis Hamilton", team: "Ferrari" },
    { id: 5, name: "Lando Norris", team: "McLaren" },
    { id: 6, name: "Oscar Piastri", team: "McLaren" },
    { id: 7, name: "George Russell", team: "Mercedes" },
    { id: 8, name: "Andrea Kimi Antonelli", team: "Mercedes" },
    { id: 9, name: "Fernando Alonso", team: "Aston Martin" },
    { id: 10, name: "Lance Stroll", team: "Aston Martin" },
    { id: 11, name: "Pierre Gasly", team: "Alpine" },
    { id: 12, name: "Jack Doohan", team: "Alpine" },
    { id: 13, name: "Esteban Ocon", team: "Haas" },
    { id: 14, name: "Oliver Bearman", team: "Haas" },
    { id: 15, name: "Yuki Tsunoda", team: "RB" },
    { id: 16, name: "Liam Lawson", team: "RB" },
    { id: 17, name: "Alexander Albon", team: "Williams" },
    { id: 18, name: "Franco Colapinto", team: "Williams" },
    { id: 19, name: "Valtteri Bottas", team: "Sauber" },
    { id: 20, name: "Guanyu Zhou", team: "Sauber" },
];

server.get('/teams', async (request, response) =>{
    response.type('application/json').code(200)
    return {teams}
});

server.get('/drivers', async (request, response) =>{
    response.type('application/json').code(200)
    return {teams}
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(`/drivers/:id`, async (request, response) => {
    const id = parseInt(request.params.id);
    const driverToFind = drivers.find((driver) => driver.id === id);

    if (!driverToFind) {
      response.type("application/json").code(404);
      return { message: "Driver Not Found" };
    } else {
      response.type("application/json").code(200);
      return { driver: driverToFind };
    } 
});


interface TeamsParams {
  id: string;
}

server.get<{ Params: TeamsParams }>(`/teams/:id`, async (request, response) => {
    const id = parseInt(request.params.id);
    const teamToFind = teams.find((team) => team.id === id);

    if (!teamToFind) {
      response.type("application/json").code(404);
      return { message: "Team Not Found" };
    } else {
      response.type("application/json").code(200);
      return { team: teamToFind };
    } 
});

server.listen({ port: 3000 }, (err, address) => {
  if (err) throw err
});