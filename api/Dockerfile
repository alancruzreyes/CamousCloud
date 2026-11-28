# base linux con node.js 22
FROM node:22-bookworm-slim

# modo producción
ENV NODE_ENV=production

# directorio de trabajo interno del contenedor
WORKDIR /app

# copia package.json y package-lock.json a /app
COPY package*.json ./

# instala solo dependencias de producción, según package-lock.json
RUN npm ci --omit=dev

# copia api/src al directorio /app/src
COPY --chown=node:node src/ ./src/

# no correr como root
USER node

# documenta el puerto; no lo publica por sí mismo
EXPOSE 3000

# node directo: recibe bien las señales de parada del contenedor
CMD ["node", "src/server.js"]