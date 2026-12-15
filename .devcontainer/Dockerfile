FROM node:24.24.0-bookworm-slim

RUN apt-get update && \
    apt-get install -y --no-install-recommends ca-certificates git wget && \
    rm -rf /var/lib/apt/lists/* && \
    corepack enable

ARG HUGO_VERSION=0.172.3
ARG DART_SASS_VERSION=1.109.0
RUN set -eux; \
    hugo_arch="$(dpkg --print-architecture)"; \
    case "$hugo_arch" in \
        amd64) sass_arch=x64 ;; \
        arm64) sass_arch=arm64 ;; \
        *) exit 1 ;; \
    esac; \
    wget -O /tmp/hugo.tar.gz "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_${HUGO_VERSION}_linux-${hugo_arch}.tar.gz"; \
    tar -xzf /tmp/hugo.tar.gz -C /usr/local/bin hugo; \
    wget -O /tmp/dart-sass.tar.gz "https://github.com/sass/dart-sass/releases/download/${DART_SASS_VERSION}/dart-sass-${DART_SASS_VERSION}-linux-${sass_arch}.tar.gz"; \
    tar -xzf /tmp/dart-sass.tar.gz -C /opt; \
    ln -s /opt/dart-sass/sass /usr/local/bin/sass; \
    rm /tmp/hugo.tar.gz /tmp/dart-sass.tar.gz

WORKDIR /src
COPY ./ /src
