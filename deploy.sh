#!/bin/bash
cd /home/ubuntu/react-app
git pull origin master
sudo docker-compose up -d --build
