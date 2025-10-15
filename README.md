# 🛍️ E-commerce Product Recommender System

A full-stack application that provides intelligent product recommendations with AI-generated explanations using the GROQ API. The system tracks user behavior and recommends relevant products based on viewing history, category preferences, and price ranges.

## ✨ Features

- **Smart Recommendations**: AI-powered product suggestions based on user behavior
- **LLM Explanations**: Natural language explanations for why products are recommended
- **User Behavior Tracking**: Tracks viewed and liked products to improve recommendations
- **Responsive Design**: Modern, mobile-friendly interface with smooth animations
- **Real-time Updates**: Recommendations update dynamically based on user interactions
- **Multiple User Profiles**: Switch between different user personas to see personalized recommendations

## 🏗️ Architecture

```
├── backend/           # Express.js server
│   ├── server.js     # Main server file with API endpoints
│   └── package.json  # Backend dependencies
├── frontend/         # Client-side application
│   ├── index.html    # Main HTML structure
│   ├── styles.css    # Responsive CSS with animations
│   └── script.js     # Frontend JavaScript logic
├── data/             # Sample data
│   ├── products.json # Product catalog
│   └── user_behavior.json # User interaction tracking
└── README.md         # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project files**

2. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 🎯 How It Works

### Recommendation Algorithm

The system uses a hybrid approach combining:

1. **Category Matching**: Recommends products from categories the user has shown interest in
2. **Price Similarity**: Suggests items within the user's preferred price range (±20% of average viewed prices)
3. **Diversity Factor**: Adds randomness to prevent over-specialization
4. **Behavior Weighting**: Clicked products have higher influence than viewed products

### LLM Integration

- Uses GROQ API with Llama3-8b model for generating explanations
- Creates natural, conversational explanations for recommendations
- Fallback explanations if API is unavailable

### User Behavior Tracking

- **View Tracking**: Records which products users browse
- **Click Tracking**: Tracks liked/favorited products
- **Persistent Storage**: Behavior data saved in JSON format
- **Real-time Updates**: Recommendations refresh after user interactions

## 📊 Sample Data

The system includes:

- **20 Sample Products** across Electronics, Fashion, and Home & Garden categories
- **3 User Profiles** with different browsing patterns:
  - **Tech Enthusiast**: Interested in electronics and gadgets
  - **Fashion Lover**: Focuses on clothing and accessories
  - **Home & Garden**: Interested in home improvement and appliances

## 🔧 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get specific product

### Recommendations
- `GET /api/recommendations/:userId` - Get personalized recommendations with explanations

### Behavior Tracking
- `POST /api/behavior` - Track user actions (view/click)

### LLM Integration
- `POST /api/explain` - Generate explanation for specific product recommendation

### Health Check
- `GET /api/health` - Server status and statistics

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode Friendly**: Beautiful gradient backgrounds
- **Smooth Animations**: Hover effects, fade-ins, and transitions
- **Modal Product Details**: Detailed view with AI explanations
- **Toast Notifications**: User feedback for actions
- **Filter Controls**: Category and price filtering
- **Loading States**: Visual feedback during API calls

## 🔑 Configuration

### GROQ API Setup

The GROQ API key is configured in `backend/server.js`:

```javascript
const GROQ_API_KEY = 'your-api-key-here';
```

To use your own GROQ API key:
1. Sign up at [console.groq.com](https://console.groq.com)
2. Get your API key
3. Replace the key in `backend/server.js`

### Customization

- **Products**: Edit `data/products.json` to add/modify products
- **User Behavior**: Modify `data/user_behavior.json` for different user patterns
- **Styling**: Customize colors and animations in `frontend/styles.css`
- **Recommendation Logic**: Adjust scoring algorithm in `backend/server.js`

## 🧪 Testing the System

1. **Switch Users**: Use the dropdown to see different recommendation patterns
2. **Browse Products**: Click on products to view details and track behavior
3. **Like Products**: Click the heart button to influence recommendations
4. **Filter Products**: Use category and price filters to explore the catalog
5. **Watch Recommendations**: Notice how suggestions change based on your browsing

## 🔮 Future Enhancements

- **Machine Learning**: Implement collaborative filtering and content-based filtering
- **Database Integration**: Replace JSON files with proper database (PostgreSQL, MongoDB)
- **User Authentication**: Add login/signup functionality
- **Advanced Analytics**: Track more detailed user behavior patterns
- **A/B Testing**: Test different recommendation algorithms
- **Social Features**: Share recommendations with friends
- **Multi-language Support**: Internationalization for global users

## 🛠️ Development

### Project Structure

- **Modular Design**: Clean separation of concerns
- **Error Handling**: Comprehensive error handling and user feedback
- **Performance**: Optimized for fast loading and smooth interactions
- **Accessibility**: Semantic HTML and keyboard navigation support

### Code Quality

- **Comments**: Well-documented code with explanations
- **Error Handling**: Try-catch blocks and graceful fallbacks
- **Responsive**: Mobile-first design approach
- **Standards**: Modern JavaScript (ES6+) and CSS3

## 📝 License

MIT License - feel free to use this project for learning and development.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🆘 Troubleshooting

### Common Issues

1. **Server won't start**: Check if Node.js is installed and port 3000 is available
2. **GROQ API errors**: Verify your API key is correct and has sufficient credits
3. **Products not loading**: Check if `data/products.json` exists and is valid JSON
4. **Recommendations not updating**: Clear browser cache and check network tab

### Getting Help

- Check the browser console for JavaScript errors
- Verify API responses in the Network tab
- Ensure all dependencies are installed correctly

---

**Built with ❤️ using Node.js, Express, GROQ API, and vanilla JavaScript**
