import Fastify from "fastify"; // importa o fastify para criar um servidor
import ejs, { name } from 'ejs'; // importa o templete EJS e o pluguin de visualização do fastify
import fastifyView from "@fastify/view";

import operatingHours from "./data/operatingHours.js";
import menuItem from "./data/menuItem.js";

const app = Fastify();  // cria uma instancia do fastify, que age como um servidor web
const port = 3000; // define a porta que será executada o padrão é 3000

app.register(fastifyView, { // define ejs como o mecanismo do templete 
    engine: {
        ejs: ejs,
    }
});

app.get("/", (req, reply) => { // mapeia a rota para entender as requisições HTTP get na url raiz ("/")
    reply.view("views/index.ejs", { name: "Pizzaria Node JS"}) // usa reply.view para exibir na página index.ejs na pasta /views
});

app.get("/menu", (req, reply) => { 
    reply.view("views/menu.ejs", { menuItem }); 
});

app.get("/hours", (req, reply) => { 

    const days = [
        "segunda",
        "terça",
        "quarta",
        "quinta",
        "sexta",
        "sábado",
        "domingo"
    ];

    reply.view("views/hours.ejs", { operatingHours, days});
});


app.listen({port: 3000 }, (err, address) => {
    if(err) throw err;
    console.log(`Server running at ${address}`);
})

await app.listen({port}); // inicia o servidor e vincula a porta deifina 
console.log(`Web Service is listening at http://localhost:${port}`); // exibe a mensagem confirmação


