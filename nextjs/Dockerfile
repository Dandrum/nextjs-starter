FROM node:22-alpine

WORKDIR /app

# dependencies first so the layer is cached until package.json changes
COPY package*.json .npmrc ./
RUN npm install --no-save

COPY . .

CMD ["npm", "run", "dev"]
