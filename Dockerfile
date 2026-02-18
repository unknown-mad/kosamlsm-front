# Node base image
FROM node:18

# Working directory
WORKDIR /usr/src/app

# Package files copy karo
COPY package*.json ./

# Dependencies install karo
RUN npm install

# Source code copy karo
COPY . .

# Port expose karo (CRA default 3000)
EXPOSE 3000

# Dev mode start
CMD ["npm", "start"]
