FROM node:20-alpine
WORKDIR /app
COPY . /app
RUN cd /app/server && npm install --omit=dev --no-audit --no-fund
ENV HOST=0.0.0.0 PORT=8080 DATA_DIR=/data
EXPOSE 8080
CMD ["node","server/boot.js"]
