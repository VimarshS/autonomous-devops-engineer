FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm ci
RUN cd packages/database && npx prisma generate
RUN cd apps/api && npm run build
ENV NODE_ENV=production
EXPOSE 3001
CMD ["node", "apps/api/dist/main"]