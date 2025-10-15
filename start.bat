@echo off
echo Starting E-commerce Product Recommender System...
echo.
echo Installing dependencies...
cd backend
call npm install
echo.
echo Starting server...
echo.
echo 🚀 Server starting at: http://localhost:3000
echo 📊 Open your browser and start exploring!
echo.
echo The server is now running in the background.
echo Close this window to stop the server.
echo.
start http://localhost:3000
call npm start
