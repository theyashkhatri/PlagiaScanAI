FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --chown=node:node server.js ./
COPY --chown=node:node lib ./lib
COPY --chown=node:node ["PlagiaScanAI - Check Plagiarism.html", "./"]
USER node
EXPOSE 3000
CMD ["node", "server.js"]
