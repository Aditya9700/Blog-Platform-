export const mockUsers = [
  {
    id: 'user-1',
    username: 'alexchen',
    email: 'alex@example.com',
    password: 'password123',
    fullName: 'Alex Chen',
    avatar: null,
    bio: 'Full-stack developer & tech writer. Passionate about building products that make a difference.',
    joinedDate: '2024-01-15',
  },
  {
    id: 'user-2',
    username: 'sarahjohnson',
    email: 'sarah@example.com',
    password: 'password123',
    fullName: 'Sarah Johnson',
    avatar: null,
    bio: 'UX Designer & Creative Director. I write about design systems, user psychology, and creative processes.',
    joinedDate: '2024-03-22',
  },
  {
    id: 'user-3',
    username: 'mikepatel',
    email: 'mike@example.com',
    password: 'password123',
    fullName: 'Mike Patel',
    avatar: null,
    bio: 'Startup founder & product strategist. Sharing insights on entrepreneurship and innovation.',
    joinedDate: '2024-02-10',
  },
];

export const categories = [
  'All',
  'Technology',
  'Design',
  'Development',
  'Lifestyle',
  'Business',
  'Science',
];

export const mockPosts = [
  {
    id: 'post-1',
    title: 'The Future of AI in Web Development: What Every Developer Should Know',
    slug: 'future-of-ai-web-development',
    excerpt: 'Artificial intelligence is reshaping how we build, test, and deploy web applications. Discover the tools and techniques that are defining the next era of development.',
    content: `Artificial intelligence is no longer a futuristic concept — it's a practical tool that developers are integrating into their daily workflows. From AI-powered code assistants to automated testing frameworks, the landscape of web development is evolving at an unprecedented pace.

## The Rise of AI Code Assistants

Tools like GitHub Copilot, Cursor, and Claude have fundamentally changed how developers write code. These AI-powered assistants can understand context, suggest entire functions, and even help debug complex issues. The key isn't to replace developers, but to amplify their capabilities.

## Automated Testing with AI

One of the most promising applications of AI in web development is automated testing. AI can generate test cases by analyzing your codebase, identify edge cases that human testers might miss, and even predict which parts of your code are most likely to contain bugs.

## Smart Design Systems

AI is also making its way into design systems. Tools can now automatically generate accessible color palettes, suggest responsive layouts based on content structure, and even create component variations that maintain design consistency.

## Performance Optimization

AI-driven performance optimization tools can analyze your application's bottlenecks in real-time, suggest code splitting strategies, and automatically optimize images and assets for different devices and network conditions.

## What This Means for Developers

The developers who thrive in this new landscape will be those who learn to effectively collaborate with AI tools. This doesn't mean blindly accepting AI suggestions — it means understanding the underlying principles well enough to guide AI tools toward optimal solutions.

The future of web development isn't about AI replacing developers. It's about AI and developers working together to build better, faster, and more accessible web experiences.`,
    category: 'Technology',
    authorId: 'user-1',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    featured: true,
    readTime: 8,
    likes: 142,
    createdAt: '2026-05-25T10:30:00Z',
    comments: [
      {
        id: 'comment-1',
        userId: 'user-2',
        content: 'This is such an insightful article! I\'ve been using AI tools in my design workflow and the productivity gains are incredible.',
        createdAt: '2026-05-25T14:20:00Z',
      },
      {
        id: 'comment-2',
        userId: 'user-3',
        content: 'Great overview. I think the key takeaway is that AI augments rather than replaces human creativity.',
        createdAt: '2026-05-26T09:15:00Z',
      },
    ],
  },
  {
    id: 'post-2',
    title: 'Mastering Glassmorphism: A Complete Guide to Modern UI Design',
    slug: 'mastering-glassmorphism-ui-design',
    excerpt: 'Learn how to create stunning glass-effect interfaces that captivate users. From frosted backgrounds to layered transparency, master the art of glassmorphism.',
    content: `Glassmorphism has become one of the most popular design trends in modern UI development. It creates a sense of depth and sophistication by using transparency, blur effects, and subtle borders to make elements appear as frosted glass panels.

## What is Glassmorphism?

Glassmorphism is a design style that mimics the appearance of frosted glass. The key characteristics include:

- **Background blur**: Using backdrop-filter to create a frosted effect
- **Transparency**: Semi-transparent backgrounds that let underlying content show through
- **Subtle borders**: Light borders that define the edges of glass elements
- **Shadow and depth**: Layered shadows that create a sense of elevation

## CSS Implementation

The core CSS for glassmorphism is surprisingly simple:

\`\`\`css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  border-radius: 16px;
}
\`\`\`

## Best Practices

1. **Don't overdo transparency**: Too much transparency makes text hard to read
2. **Use proper contrast**: Ensure text meets accessibility standards
3. **Layer wisely**: Use glassmorphism for cards and panels, not for every element
4. **Consider performance**: backdrop-filter can be expensive on lower-end devices
5. **Provide fallbacks**: Not all browsers support backdrop-filter equally

## Dark Mode Glassmorphism

Glassmorphism truly shines in dark mode interfaces. The combination of dark backgrounds with subtle glass effects creates a premium, immersive experience that users love.

The key is finding the right balance between transparency and readability. Start with very low opacity values and gradually increase until you achieve the desired effect.`,
    category: 'Design',
    authorId: 'user-2',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    featured: true,
    readTime: 6,
    likes: 98,
    createdAt: '2026-05-24T08:15:00Z',
    comments: [
      {
        id: 'comment-3',
        userId: 'user-1',
        content: 'The CSS examples are super helpful. I\'ve been struggling with getting the right blur values.',
        createdAt: '2026-05-24T12:30:00Z',
      },
    ],
  },
  {
    id: 'post-3',
    title: 'Building Scalable React Applications with Modern Architecture',
    slug: 'scalable-react-modern-architecture',
    excerpt: 'Explore proven patterns and strategies for building React applications that scale gracefully from prototype to production.',
    content: `Building a React application that scales requires more than just knowing the framework — it demands a thoughtful approach to architecture, state management, and code organization.

## Feature-Based Architecture

Instead of organizing code by type (components, hooks, utils), organize by feature. Each feature directory contains everything it needs: components, hooks, styles, tests, and utilities.

## State Management Strategy

Not all state is created equal. Understanding the different types of state helps you choose the right tool:

- **UI State**: Local component state (useState)
- **Server State**: Data from APIs (React Query / TanStack Query)
- **Global State**: App-wide state (Context API, Zustand)
- **URL State**: Route parameters (React Router)

## Performance Patterns

1. **Code Splitting**: Use React.lazy() and Suspense for route-based splitting
2. **Memoization**: Use React.memo, useMemo, and useCallback strategically
3. **Virtual Lists**: For large lists, use virtualization libraries
4. **Image Optimization**: Lazy load images and use modern formats

## Testing Strategy

A good testing strategy follows the testing trophy:
- Static analysis (TypeScript, ESLint)
- Unit tests for utilities and hooks
- Integration tests for user flows
- E2E tests for critical paths

Building scalable React apps is an ongoing process of refining your architecture as your application grows. Start simple, measure, and optimize where it matters.`,
    category: 'Development',
    authorId: 'user-1',
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    featured: false,
    readTime: 10,
    likes: 76,
    createdAt: '2026-05-23T14:45:00Z',
    comments: [],
  },
  {
    id: 'post-4',
    title: 'The Minimalist Productivity System That Actually Works',
    slug: 'minimalist-productivity-system',
    excerpt: 'Tired of complex productivity systems? Discover a simple, three-step framework that helps you focus on what truly matters.',
    content: `In a world full of productivity apps and complex systems, sometimes the simplest approach is the most effective. After years of experimenting with various productivity methods, I've distilled everything into a three-step framework that actually works.

## Step 1: The Daily Three

Every morning, identify the three most important tasks for the day. Not ten, not five — three. This forces you to prioritize ruthlessly and ensures that even on your worst days, you make meaningful progress.

## Step 2: Time Blocking

Assign specific time blocks to each of your three tasks. Don't just add them to a to-do list — schedule them. When something is on your calendar, you're far more likely to follow through.

## Step 3: Evening Review

Spend five minutes each evening reviewing what you accomplished. Celebrate wins, note what didn't get done, and set up tomorrow's Daily Three. This creates a feedback loop that continuously improves your productivity.

## Why This Works

The power of this system lies in its constraints. By limiting yourself to three tasks, you eliminate decision fatigue and the overwhelm that comes with endless to-do lists. Time blocking creates accountability, and the evening review ensures continuous improvement.

The best productivity system is the one you actually use. Keep it simple, keep it consistent, and watch your output transform.`,
    category: 'Lifestyle',
    authorId: 'user-3',
    coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
    featured: false,
    readTime: 5,
    likes: 203,
    createdAt: '2026-05-22T09:00:00Z',
    comments: [
      {
        id: 'comment-4',
        userId: 'user-1',
        content: 'I\'ve been using this exact system for the past month and my productivity has skyrocketed. The "Daily Three" concept is game-changing.',
        createdAt: '2026-05-22T15:00:00Z',
      },
      {
        id: 'comment-5',
        userId: 'user-2',
        content: 'Love the simplicity! Most productivity advice is way too complicated.',
        createdAt: '2026-05-23T08:30:00Z',
      },
    ],
  },
  {
    id: 'post-5',
    title: 'From Side Project to SaaS: Lessons from Building a $10K MRR Product',
    slug: 'side-project-to-saas-lessons',
    excerpt: 'The honest journey of turning a weekend side project into a profitable SaaS business, including all the mistakes and breakthroughs along the way.',
    content: `Two years ago, I built a small tool to solve my own problem. Today, it generates over $10,000 in monthly recurring revenue. Here's exactly how it happened — and the lessons I wish I'd known from the start.

## Finding the Problem

The best products solve problems that the creator personally experiences. I was frustrated with existing project management tools — they were either too simple or overwhelmingly complex. So I built something in between.

## The MVP Approach

My first version was embarrassingly simple. It had three features: task creation, basic categorization, and a daily view. I launched it on Product Hunt with zero marketing budget and got 200 sign-ups in the first week.

## Growth Strategies That Worked

1. **Content Marketing**: Writing detailed blog posts about productivity and project management
2. **SEO**: Targeting long-tail keywords related to specific workflows
3. **Community Building**: Creating a Discord community for power users
4. **Partnerships**: Integrating with complementary tools

## Mistakes I Made

- Launching too late (perfectionism)
- Ignoring churn for too long
- Trying to build every requested feature
- Not investing in customer support early enough

## Key Metrics

- Month 1: $0 (free beta)
- Month 6: $1,200 MRR
- Month 12: $4,500 MRR
- Month 18: $8,000 MRR
- Month 24: $10,500 MRR

The journey from side project to profitable SaaS isn't linear. It's full of plateaus, breakthroughs, and moments of doubt. But if you're solving a real problem and listening to your users, the growth will come.`,
    category: 'Business',
    authorId: 'user-3',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    featured: true,
    readTime: 12,
    likes: 315,
    createdAt: '2026-05-21T11:30:00Z',
    comments: [
      {
        id: 'comment-6',
        userId: 'user-1',
        content: 'This is incredibly inspiring! The transparency about the growth numbers is really valuable for aspiring founders.',
        createdAt: '2026-05-21T16:45:00Z',
      },
    ],
  },
  {
    id: 'post-6',
    title: 'Quantum Computing Explained: What It Means for Software Engineers',
    slug: 'quantum-computing-software-engineers',
    excerpt: 'A practical guide to understanding quantum computing concepts and how they might impact the future of software development.',
    content: `Quantum computing is transitioning from theoretical physics to practical engineering. As software engineers, understanding the basics of quantum computing will become increasingly important in the coming years.

## Classical vs Quantum Bits

Classical computers use bits that are either 0 or 1. Quantum computers use qubits that can exist in a superposition of both states simultaneously. This fundamental difference enables quantum computers to process certain types of problems exponentially faster.

## Key Quantum Concepts

### Superposition
A qubit can represent 0, 1, or any quantum superposition of these states. This allows quantum computers to evaluate many possibilities simultaneously.

### Entanglement
When qubits become entangled, the state of one qubit is directly related to the state of another, regardless of distance. This enables quantum parallelism.

### Quantum Gates
Similar to classical logic gates, quantum gates manipulate qubits. Common gates include the Hadamard gate (creating superposition) and CNOT gate (creating entanglement).

## Practical Applications

- **Cryptography**: Breaking and creating encryption methods
- **Drug Discovery**: Simulating molecular interactions
- **Optimization**: Solving complex logistics and routing problems
- **Machine Learning**: Training models on quantum datasets

## What Software Engineers Should Do Now

1. Learn the mathematical foundations (linear algebra, probability)
2. Experiment with quantum simulators (Qiskit, Cirq)
3. Understand which problems benefit from quantum computing
4. Stay informed about quantum hardware developments

Quantum computing won't replace classical computing — it will complement it for specific problem domains. The engineers who understand both paradigms will have a significant advantage.`,
    category: 'Science',
    authorId: 'user-1',
    coverImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80',
    featured: false,
    readTime: 9,
    likes: 87,
    createdAt: '2026-05-20T16:00:00Z',
    comments: [],
  },
];

export const getUserById = (id) => mockUsers.find((user) => user.id === id);

export const getPostsByAuthor = (authorId) =>
  mockPosts.filter((post) => post.authorId === authorId);

export const getPostBySlug = (slug) =>
  mockPosts.find((post) => post.slug === slug);

export const getFeaturedPosts = () =>
  mockPosts.filter((post) => post.featured);

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const getRelativeTime = (dateString) => {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
};
