# docs.andamio.io on Cloud Run. Next.js
# standalone output, served by `server.js` on $PORT (Cloud Run sets it).
# Builds on the Debian slim node image and runs on distroless, both pinned by
# digest. The runtime has no shell or package manager and runs as nonroot; its
# entrypoint is node, so CMD names only the script. Move both images together,
# to digests carrying the Node patch in .nvmrc.
FROM node:26-trixie-slim@sha256:d1bc497dd8ceb2b022365a924f667bca16d1cfe64079911ede70f426a8346818 AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:26-trixie-slim@sha256:d1bc497dd8ceb2b022365a924f667bca16d1cfe64079911ede70f426a8346818 AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM gcr.io/distroless/nodejs26-debian13:nonroot@sha256:98f3e55809fbef854a14bbcfc7a83e70906ff818643b60ff1c997a1c9ff49ac9 AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=8080 HOSTNAME=0.0.0.0
# sharp (libvips), which Next's image optimizer uses, resizes on worker threads.
# glibc gives each thread its own malloc arena, and fragmented arenas keep freed
# memory resident until the container hits its memory limit. Two arenas keep
# memory flat under image-resize load.
ENV MALLOC_ARENA_MAX=2
# A burst of uncached image optimizations still reaches the memory limit with
# two arenas. A fixed trim threshold returns freed memory to the system
# promptly, and fixes the mmap threshold at 128 KiB, so large buffers are
# mapped and unmapped on their own instead of staying in an arena.
ENV MALLOC_TRIM_THRESHOLD_=131072
COPY --from=build --chown=nonroot:nonroot /app/public ./public
COPY --from=build --chown=nonroot:nonroot /app/.next/standalone ./
COPY --from=build --chown=nonroot:nonroot /app/.next/static ./.next/static
EXPOSE 8080
CMD ["server.js"]
