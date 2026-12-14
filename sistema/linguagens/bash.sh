#!/usr/bin/env bash
# K-OMFOME em Bash — tempo = distancia / velocidade
tempoentrega() { echo $(( $1 + $2 )); }
echo "K-OMFOME: $(tempoentrega 2 3)"
