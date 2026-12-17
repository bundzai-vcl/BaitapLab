FROM ubuntu:24.04 AS managed
RUN apt-get update && apt-get install -y --no-install-recommends openssh-server python3 procps && rm -rf /var/lib/apt/lists/*
RUN mkdir -p /run/sshd && printf 'PermitRootLogin yes\nPasswordAuthentication yes\n' > /etc/ssh/sshd_config.d/lab4.conf
COPY start-sshd.sh /usr/local/bin/start-sshd
ENTRYPOINT ["/bin/sh", "/usr/local/bin/start-sshd"]

FROM ubuntu:24.04 AS controller
RUN apt-get update && apt-get install -y --no-install-recommends ansible-core openssh-client sshpass && rm -rf /var/lib/apt/lists/*
