import http from 'node:http';
import users from './mocks/users.js';

http.createServer(({ url, method }, response) => {

    if (url === '/users' && method === 'GET') {
        response.writeHead(
            200,
            { 'content-type': 'application/json; charset=utf-8' }
        );
        response.end(JSON.stringify(users));
        return;
    }

    response.writeHead(
        404,
        { 'content-type': 'text/html; charset=utf-8' }
    );
    response.end(`Cannot ${method} ${url}`);

}).listen(3000);

