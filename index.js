import Fastify, { fastify } from "fastify"; // importa o fastify para criar um servidor
import ejs from "ejs"; // importa o templete EJS e o pluguin de visualização do fastify
import fastifyView from "@fastify/view";
import fastifyStatic from "@fastify/static" // importa o plugin para fornecer arquivos estáticos como CSS
import { join } from "path"
import path from "node:path";

import operatingHours from "./data/operatingHours.js";
import menuItem from "./data/menuItem.js";
import about from "./data/about.js";

const app = Fastify();  // cria uma instancia do fastify, que age como um servidor web
const port = 3000; // define a porta que será executada o padrão é 3000
const publicPath = join(process.cwd(), "public"); // cria um caminho absoluto para a pasta public na raiz do projeto

app.register(fastifyView, { // define ejs como o mecanismo do templete 
    engine: {
        ejs: ejs,
    }
});

app.register(fastifyStatic, { // registra o fastify para habilitar arquivos estaticos
    root: publicPath, // define a pasta publicPath a partir do qual os arquivos estáticos serão fornecidos
    prefix: '/public/' // define como public o prefixo da URL dos arquivos estáticos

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

 

app.get("/about", (req, reply) => {
    reply.view("views/about.ejs", { about });
});
 

await app.listen({port}); // inicia o servidor e vincula a porta deifina 
console.log(`Web Service is listening at http://localhost:${port}`); // exibe a mensagem confirmação


