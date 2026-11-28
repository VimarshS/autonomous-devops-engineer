FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm ci
RUN cd packages/database && npx prisma generate
RUN cd apps/worker && npm run build
ENV NODE_ENV=production
CMD ["node", "apps/worker/dist/main"]