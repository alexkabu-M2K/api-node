import { randomUUID } from 'node:crypto';
import http from 'node:http';

const user = {
    id: crypto.randomUUID(),
    name: 'Alex Bessa',
    phone: '85992855525',
    adress: {
        street: 'Raimundo Alves Cavalcante',
        number: 71
    }
}

const userJSON = JSON.stringify(user);


http.createServer((request, response) => {
    response.writeHead(
        200,
        {'content-type': 'application/json; charset=utf-8'
            
         });

    response.end(userJSON);
}).listen(3000);

