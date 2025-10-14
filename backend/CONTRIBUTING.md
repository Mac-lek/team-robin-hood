# Contributing to Car Connect

Thank you for contributing to **Car Connect**!  
This guide explains how to set up the project, follow coding standards, and submit contributions.  

---

## Table of Contents
- [Getting Started](#getting-started)  
- [Project Structure](#project-structure)  
- [Coding Standards](#coding-standards)  
- [Commit Guidelines](#commit-guidelines)  
- [Pull Request Process](#pull-request-process)  
- [5️⃣ Mandatory PR Step](#5️⃣-mandatory-pr-step)  
- [Testing](#testing)  
- [Documentation](#documentation)  
- [Issue Reporting](#issue-reporting)  
- [Development Workflow](#development-workflow)  
- [Code Review Guidelines](#code-review-guidelines)  
- [Getting Help](#getting-help)  

---

## Getting Started

### Prerequisites
- Node.js (latest LTS version)  
- npm  
- Git  
- Basic knowledge of JavaScript and REST APIs  
- Familiarity with Sequelize ORM  

### Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/olamilekanmacaulay/team-robin-hood.git
   cd Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration

      # Server
      PORT=4000

      # Database (development)
      DB_USER=postgres
      DB_PASS=your_password_here
      DB_NAME=mydb_dev
      DB_HOST=127.0.0.1
      DB_DIALECT=postgres

      # Database (test)
      DB_NAME_TEST=mydb_test

      # Production (Heroku/Render)
      # DATABASE_URL=postgres://username:password@host:5432/dbname

   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

---

## Project Structure

```
Backend/
├── index.js              # Main entry point
├── package.json          # Dependencies and scripts
├── .env.example          # Example environment variables
├── .gitignore
├── src/
│   ├── config/           # Configurations
│   ├── middlewares/      # Middleware functions
│   ├── migrations/       # Sequelize migrations
│   ├── models/           # Sequelize models
│   ├── modules/          # Controllers, services, utils
│   │   ├── users/
│   │   ├── cars/
│   │   └── bookings/
│   └── utils/            # Helper functions
├── tests/                # Test files
├── docs/                 # Documentation
└── logs/                 # Logs
```

---

## Coding Standards

### JavaScript Style
- Use **ES6+** (arrow functions, async/await, destructuring)  
- Use **const** or **let**, never **var**  

### Variable Naming Conventions
- **camelCase** → variables & functions  
- **PascalCase** → classes & constructors  
- **UPPER_SNAKE_CASE** → constants  

### Code Formatting
- Use **4 spaces** indentation
- Use **single quotes** for strings
- Use **semicolons** at the end of statements

### Example Code Style

```javascript
// Good
const userService = require('../services/userService');
const { validateEmail, hashPassword } = require('../utils/helpers');

const createUser = async (req, res) => {
    try {
        const { email, name, password } = req.body;

        if (!validateEmail(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        const hashedPassword = await hashPassword(password);
        const user = await userService.createUser({ email, name, hashedPassword });
        res.status(201).json({ user });
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
```

---

## Commit Guidelines

### Commit Message Format
```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types
- **feat** → new feature
- **fix** → bug fix
- **docs** → documentation changes
- **style** → formatting only
- **refactor** → code refactor
- **test** → add/update tests
- **chore** → maintenance

### Examples
```bash
feat(cars): add car registration endpoint
fix(bookings): resolve booking conflict check
docs(readme): update setup instructions
style(controllers): format code according to standards
refactor(services): extract common validation logic
test(api): add unit tests for car routes
chore(deps): update dependencies
```

---

## Pull Request Process

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow coding standards
   - Add tests for new functionality
   - Update documentation if needed

3. **Test your changes**
   ```bash
   npm test
   npm run lint
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat(scope): your commit message"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Provide a clear description
   - Reference any related issues
   - Include screenshots if applicable

### PR Requirements
- All tests must pass
- Code must follow project standards
- PR must be up to date with the main branch
- At least one review required before merging

---

## Mandatory PR Step

### **Compulsory for Everyone**

Every contributor must add their name to README.md as their first contribution:

1. **Create a specific branch**
   ```bash
   git checkout -b <NAME>-add-name-to-readme
   ```
   
   **Example:**
   ```bash
   git checkout -b Lekan-add-name-to-readme
   ```

2. **Edit README.md**
   - Add your name to the contributors section

3. **Commit and push**
   ```bash
   git add README.md
   git commit -m "Add name to README"
   git push origin <NAME>-add-name-to-readme
   ```

4. **Open a Pull Request**
   - **Base:** main
   - **Compare:** `<NAME>-add-name-to-readme`
   - Request a review
   - Merge after approval

**Note:** This step is mandatory before any other contributions will be accepted.

---

## Testing

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests
- Use **Jest** for tests
- Write **unit tests** for functions and **integration tests** for APIs
- **Target:** 80% code coverage

### Test Structure
```javascript
describe('Car Service', () => {
    describe('createCar', () => {
        it('should create a car with valid data', async () => {
            // Test implementation
        });

        it('should throw error with invalid data', async () => {
            // Test implementation
        });
    });
});
```

---

## Documentation

### API Documentation
- Use **Swagger** (in `/docs`) for API documentation
- Keep endpoints updated with request/response examples
- Maintain a **Postman collection** for testing

### Documentation Standards
- Document all endpoints with schemas
- Include comprehensive examples
- Update docs with every API change

---

## Issue Reporting

### Bug Reports
When reporting bugs, include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Node.js version & OS
- Screenshots if applicable

### Feature Requests
When requesting features:
- Description of the feature
- Use case and benefits
- Mockups or examples if applicable
- Priority level

---

## Development Workflow

1. Check existing issues before starting work
2. Create an issue for new features or bugs
3. Assign yourself to the issue
4. Create a feature branch from main
5. Implement changes following guidelines
6. Test thoroughly before submitting PR
7. Request review from maintainers
8. Address feedback and make necessary changes
9. Merge after approval

---

## Code Review Guidelines

### As a Reviewer
- Check code quality and standards
- Verify tests are adequate
- Ensure documentation is updated
- Test the changes locally if needed
- Provide constructive feedback

### As a Contributor
- Respond to feedback promptly
- Make requested changes
- Ask questions if unclear
- Be open to suggestions

---

## Getting Help

- **Documentation:** Check README.md and docs/ folder
- **Issues:** Search existing issues or create new ones
- **Code Review:** Ask questions in PR comments
- **General Questions:** Open a GitHub issue with the `question` label

---

