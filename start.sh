#!/bin/bash

echo "Starting E-commerce Product Recommender System..."
echo ""
echo "Installing dependencies..."
cd backend
npm install

echo ""
echo "Starting server..."
echo ""
echo "🚀 Server will be available at: http://localhost:3000"
echo "📊 Open your browser and start exploring!"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm start
