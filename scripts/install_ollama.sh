#!/bin/bash
# Check if ollama is installed
if ! command -v ollama &> /dev/null
then
    echo "Ollama not found. Please download it from https://ollama.com"
    exit
fi

echo "Pulling llama3 model..."
ollama pull llama3
echo "Done!"
