FROM node:24

WORKDIR /client

COPY package*.json ./

RUN npm install 

COPY . . 

RUN npm run build




