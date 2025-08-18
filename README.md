# 🚀 Talent Discovery AI

An AI-powered web application that helps users discover their hidden talents through interactive conversations, engaging quizzes, and personalized learning paths.

## ✨ Features

### 🤖 AI Chat Discovery
- **Intelligent Conversations**: Have natural conversations with our AI to uncover your interests and potential talents
- **Contextual Responses**: AI analyzes your responses to identify patterns and suggest relevant topics
- **Interactive Suggestions**: Get helpful prompts and questions to explore different areas of interest

### 🎯 Interactive Quizzes & Games
- **Personality & Work Style**: Discover how you naturally approach challenges and work with others
- **Technical & Creative Skills**: Assess your current abilities and natural aptitudes
- **Passions & Motivations**: Explore what truly excites and motivates you
- **Instant Results**: Get detailed feedback with strengths and development areas

### 📚 Personalized Lessons
- **Customized Learning Paths**: Lessons tailored to your discovered talents
- **Multiple Resource Types**: Videos, articles, exercises, and hands-on projects
- **Progress Tracking**: Monitor your learning journey and skill development
- **Category Filtering**: Focus on specific areas of interest

## 🛠️ Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Animations**: Framer Motion for smooth interactions
- **Icons**: Lucide React for beautiful, consistent icons
- **Responsive Design**: Mobile-first approach with modern UI/UX

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd talent-discovery-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎮 How to Use

### 1. Start Your Journey
- Click "Start Your Journey" to begin with the AI chat
- Or take a quick quiz to get immediate insights

### 2. AI Chat Discovery
- Engage in natural conversation with the AI
- Answer questions about your interests and experiences
- The AI will analyze your responses and suggest relevant topics
- Use the suggested prompts to explore different areas

### 3. Take Interactive Quizzes
- Choose from three quiz categories:
  - **Personality & Work Style**: Understanding your natural approach
  - **Technical & Creative Skills**: Assessing your abilities
  - **Passions & Motivations**: Discovering what drives you
- Answer questions honestly for the most accurate results
- Review detailed feedback and insights

### 4. Explore Personalized Lessons
- Browse lessons based on your quiz results and chat insights
- Filter lessons by category or difficulty level
- Expand lessons to see available resources
- Start learning with videos, articles, and hands-on projects

## 🎨 Customization

### Adding New Quiz Questions
Edit `components/QuizSection.tsx` to add new questions or modify existing ones:

```typescript
{
  id: 4,
  question: "Your new question here?",
  options: [
    "Option 1",
    "Option 2",
    "Option 3",
    "Option 4"
  ],
  category: "your_category",
  weight: 1
}
```

### Adding New Lessons
Edit `components/LessonsSection.tsx` to add new lessons:

```typescript
{
  id: '7',
  title: 'Your Lesson Title',
  description: 'Lesson description',
  duration: '2-3 hours',
  difficulty: 'Beginner',
  category: 'your_category',
  progress: 0,
  completed: false,
  resources: [...]
}
```

### Modifying AI Responses
Edit the `generateAIResponse` function in `components/ChatInterface.tsx` to customize AI behavior and responses.

## 🚀 Deployment

### Build for Production
```bash
npm run build
# or
yarn build
```

### Start Production Server
```bash
npm start
# or
yarn start
```

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

## 🔧 Development

### Project Structure
```
talent-discovery-ai/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/             # React components
│   ├── ChatInterface.tsx  # AI chat component
│   ├── QuizSection.tsx    # Quiz and games component
│   └── LessonsSection.tsx # Lessons and resources component
├── public/                 # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Next.js and React
- Styled with Tailwind CSS
- Icons from Lucide React
- Animations powered by Framer Motion

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**Happy Talent Discovery! 🎉**

