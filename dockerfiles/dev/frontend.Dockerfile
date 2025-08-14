FROM node:20-alpine

WORKDIR /app

# Copy package files first
COPY frontend/package*.json frontend/yarn.lock ./

# Install dependencies without running postinstall scripts
RUN yarn install --ignore-scripts

# Copy the rest of the frontend code
COPY frontend/ .

# Now run quasar prepare in the correct directory
RUN yarn quasar prepare

EXPOSE 9000

CMD ["yarn", "dev"]