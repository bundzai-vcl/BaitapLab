#!/bin/sh
set -eu
printf 'root:%s\n' "$LAB4_PASSWORD" | chpasswd
ssh-keygen -A
exec /usr/sbin/sshd -D -e
