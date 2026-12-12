import Fastify from "fastify"; // importa o fastify para criar um servidor

const app = Fastify();  // cria uma instancia do fastify, que age como um servidor web
const port = 3000; // define a porta que será executada o padrão é 3000

app.get("/", async (request, reply) => { // mapeia a rota para entender as requisições HTTP get na url raiz ("/")
    return "Seja Bem ao vindo ao Restaurante da Node JS"
})

await app.listen({port}); // inicia o servidor e vincula a porta deifina 

console.log(`Web Service is listening at http://localhost:${port}`); // exibe a mensagem confirmação