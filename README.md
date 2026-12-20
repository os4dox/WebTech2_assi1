Assignment 1 repo:https://github.com/os4dox/WebTech2_assi1/tree/master

1.Full name: Toleugali Alimger | Group: SE-2534 | Last digit of student ID:4 | Variant: 4 — Products

2.How to run the server:

npm install

npm start      # run the server

npm run dev    # run with auto-restart on changes

The server listens on `PORT` or on 3000.

Fields:
Field = Type

name = non-empty string

category = non-empty string

price = number >= 0

inStock = boolean

3.Endpoints
| Method | Path | Description | Example |
|---|---|---|---|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/products` | List, optional `?category=` | `curl "http://localhost:3000/api/products?category=kitchen"` |
| GET | `/api/products/:id` | Get one | `curl http://localhost:3000/api/products/16cf9d97-fe58-4b9b-afad-5f45cca7f72d` |
| POST | `/api/products` | Create | `curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"name":"Headphones","category":"Electronics","price":25,"inStock":true}'` |
| PUT | `/api/products/:id` | Replace | `curl -X PUT http://localhost:3000/api/products/16cf9d97-fe58-4b9b-afad-5f45cca7f72d -H "Content-Type: application/json" -d '{"name":"Gaming Headset","category":"Electronics","price":39.9}'` |
| PATCH | `/api/products/:id` | Update some fields | `curl -X PATCH http://localhost:3000/api/products/16cf9d97-fe58-4b9b-afad-5f45cca7f72d -H "Content-Type: application/json" -d '{"inStock":false}'` |
| DELETE | `/api/products/:id` | Delete | `curl -i -X DELETE http://localhost:3000/api/products/16cf9d97-fe58-4b9b-afad-5f45cca7f72d` |

4.AI usage statement:
i used claude to understand how to use postman and write endpoints
