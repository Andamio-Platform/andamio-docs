# docs.andamio.io on Cloud Run. Next.js
# standalone output, served by `server.js` on $PORT (Cloud Run sets it).
# Builds on the Debian slim node image and runs on distroless, both pinned by
# digest. The runtime has no shell or package manager and runs as nonroot; its
# entrypoint is node, so CMD names only the script. Move both images together,
# to digests carrying the Node patch in .nvmrc.
FROM node:26-trixie-slim@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5 AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:26-trixie-slim@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM gcr.io/distroless/nodejs26-debian13:nonroot@sha256:a84242e747fbb5aaaa0180c273b6f7130ca34b3300082192ef58eea96089eb3c AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=8080 HOSTNAME=0.0.0.0
# sharp (libvips), which Next's image optimizer uses, resizes on worker threads.
# glibc gives each thread its own malloc arena, and fragmented arenas keep freed
# memory resident until the container hits its memory limit. Two arenas keep
# memory flat under image-resize load.
ENV MALLOC_ARENA_MAX=2
COPY --from=build --chown=nonroot:nonroot /app/public ./public
COPY --from=build --chown=nonroot:nonroot /app/.next/standalone ./
COPY --from=build --chown=nonroot:nonroot /app/.next/static ./.next/static
EXPOSE 8080
CMD ["server.js"]
