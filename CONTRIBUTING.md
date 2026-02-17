# Contributing to Earthquake Prediction Platform

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/earthquake-prediction-platform.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes
6. Commit: `git commit -m "Add your feature"`
7. Push: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Development Setup

### Prerequisites
- Docker Desktop
- Node.js 18+
- Python 3.9+
- Git

### Local Setup
```bash
# Install dependencies
cd backend/python-ml-service && pip install -r requirements.txt
cd ../node-api && npm install
cd ../../frontend && npm install

# Start services
docker-compose up -d
```

## Code Style

### Python
- Follow PEP 8
- Use type hints
- Add docstrings to functions
- Maximum line length: 100 characters

```python
def predict_magnitude(data: dict) -> dict:
    """
    Predict earthquake magnitude from input data.
    
    Args:
        data: Dictionary containing earthquake parameters
        
    Returns:
        Dictionary with prediction results
    """
    pass
```

### JavaScript/Node.js
- Use ES6+ features
- Use async/await over callbacks
- Add JSDoc comments
- Use semicolons

```javascript
/**
 * Fetch earthquake predictions from database
 * @param {number} limit - Maximum number of results
 * @returns {Promise<Array>} Array of predictions
 */
async function getPredictions(limit = 50) {
  // Implementation
}
```

### React
- Use functional components with hooks
- Follow React best practices
- Use meaningful component names
- Add PropTypes or TypeScript

```javascript
import React, { useState, useEffect } from 'react';

function PredictionCard({ prediction }) {
  // Component logic
}

export default PredictionCard;
```

## Testing

### Python Tests
```bash
cd backend/python-ml-service
python test_api.py
```

### Node.js Tests
```bash
cd backend/node-api
node test_api.js
```

### Frontend Tests
```bash
cd frontend
npm test
```

## Pull Request Guidelines

### Before Submitting
- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] New tests added for new features
- [ ] Documentation updated
- [ ] No console.log or debug code
- [ ] Commit messages are clear

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How was this tested?

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests pass
- [ ] Documentation updated
```

## Feature Requests

### Suggesting Features
1. Check existing issues first
2. Create new issue with "Feature Request" label
3. Describe the feature clearly
4. Explain use case and benefits
5. Provide examples if possible

## Bug Reports

### Reporting Bugs
1. Check if bug already reported
2. Create new issue with "Bug" label
3. Include:
   - Clear title
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots/logs
   - Environment details

### Bug Report Template
```markdown
## Bug Description
Clear description of the bug

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g., Windows 10]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 1.0.0]

## Screenshots/Logs
Add any relevant screenshots or logs
```

## Areas for Contribution

### High Priority
- [ ] Add user authentication
- [ ] Implement real-time USGS data integration
- [ ] Add more visualization options
- [ ] Improve model accuracy
- [ ] Add API rate limiting
- [ ] Implement caching

### Medium Priority
- [ ] Add export functionality (CSV, PDF)
- [ ] Create admin dashboard
- [ ] Add email notifications
- [ ] Implement batch processing
- [ ] Add more earthquake data sources
- [ ] Improve error handling

### Low Priority
- [ ] Add dark mode
- [ ] Internationalization (i18n)
- [ ] Mobile app
- [ ] Add more chart types
- [ ] Social sharing features

## Code Review Process

1. Maintainer reviews PR
2. Feedback provided if needed
3. Changes requested or approved
4. PR merged after approval
5. Branch deleted

## Community Guidelines

### Be Respectful
- Use welcoming language
- Respect different viewpoints
- Accept constructive criticism
- Focus on what's best for the project

### Be Collaborative
- Help others learn
- Share knowledge
- Provide constructive feedback
- Celebrate contributions

## Questions?

- Open an issue for questions
- Join discussions
- Check documentation first
- Be patient and respectful

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing! 🎉
