FROM node:latest
RUN npm i -g nodemon
WORKDIR /app
COPY . .
RUN npm i
EXPOSE 5000
CMD [ "npm" , "run" , "dev" ]