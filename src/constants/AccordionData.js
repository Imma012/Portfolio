export const AccordionData = [
    {
        id: 1,
        title: "Which libraries do you commonly use?",
        description: "I frequently use React Router for routing, Redux or Zustand for state management, Axios or Fetch for HTTP requests, and Formik or React Hook Form for form handling."
    },
    {
        id: 2,
        title: "How do you manage component state?",
        description: "I prefer local state with useState for simple cases, useReducer for complex local logic, and a global store (Redux/Zustand/Context) when state must be shared across many components."
    },
    {
        id: 3,
        title: "What's your testing approach?",
        description: "I write unit tests with Jest, component tests with React Testing Library, and end-to-end tests with Playwright or Cypress to ensure full app flows work as expected."
    },
    {
        id: 4,
        title: "How do you handle styling?",
        description: "I use a mix of CSS Modules, styled-components, or Tailwind CSS depending on project needs. I aim for component-scoped styles and consistent design tokens."
    },
    {
        id: 5,
        title: "What's your deployment process?",
        description: "I build optimized production bundles and deploy to platforms like Vercel, Netlify, or AWS S3/CloudFront. I automate builds via CI pipelines and use environment variables for config."
    },
    {
        id: 6,
        title: "Do you use CI/CD and linting?",
        description: "Yes — I configure CI pipelines (GitHub Actions, GitLab CI) to run tests, linters (ESLint), and formatters (Prettier) on PRs, and set up automated deployments on merge to main."
    },
];