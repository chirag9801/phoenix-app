FROM node:18-slim

WORKDIR /app

ADD . /app

RUN npm install

ENTRYPOINT [ "node" ]

CMD [ "server.js" ]