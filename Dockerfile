
# Node.js version
FROM node:24.23.0-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm ci

COPY --chown=node:node . .

RUN mkdir -p .next && chown -R node:node /usr/src/app

USER node

ENV NODE_ENV=development

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "-H", "0.0.0.0"]
