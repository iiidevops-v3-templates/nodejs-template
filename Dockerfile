FROM node:26-alpine
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080
WORKDIR /srv
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY src src
USER node
EXPOSE 8080
HEALTHCHECK CMD wget -qO /dev/null "http://127.0.0.1:$PORT/health"
CMD ["node", "src/main.ts"]
