# Submission Summary

## Track Chosen

<!-- Mark your choice with [x] -->

- [x] Backend Only
- [ ] Frontend Only
- [ ] Full-Stack (Both)

## GitHub Copilot Usage Summary

<!-- Describe how you used AI throughout the test. Be specific about when and how you leveraged AI tools. -->

Used GitHub Copilot extensively for TypeScript/Express API development, middleware implementation, validation logic, and error handling patterns. AI assisted with code generation, debugging, and implementing advanced features like priority constraints and request logging.

## Key Prompts Used

<!-- List 3-5 important prompts you used with your AI assistant -->

1. "Create a RESTful Task Management API with CRUD operations using Express and TypeScript"
2. "Implement request logging middleware that tracks method, URL, and execution time"
3. "Add advanced validation for task priority with due date constraints for high-priority tasks"
4. "Create task sorting functionality by due date with null values last"
5. "Implement validation to prevent editing of completed tasks"

## Design Decisions (optional)

<!-- Explain key architectural or implementation decisions you made and why -->

- **Decision 1:** Used in-memory Map for task storage with singleton pattern
  - **Reasoning:** Simple data persistence without database complexity while maintaining state consistency

- **Decision 2:** Implemented middleware-based request logging and validation
  - **Reasoning:** Clean separation of concerns and reusable validation logic

- **Decision 3:** Added priority-based due date constraints in validation layer
  - **Reasoning:** Business logic enforcement at the API level for data integrity

## Challenges Faced

<!-- Optional: Describe any challenges encountered and how you overcame them -->

Implementing complex validation rules for priority constraints and preventing edits to completed tasks while maintaining clean error responses. Solved by creating dedicated middleware and proper error handling patterns.

## Time Breakdown

<!-- Optional: Approximate time spent on each phase -->

- Planning & Setup: 5-10 minutes
- Core Implementation: 20 minutes
- Testing & Debugging: 10 minutes
- Additional Requirements (30-min mark): 20 minutes
- Additional Requirements (45-min mark): 15 minutes
- Optional Challenge (if attempted): 25 minutes

## Optional Challenge

<!-- If you attempted an optional challenge, specify which one -->

- [ ] Not Attempted
- [x] Option 1: Request Logging Middleware
- [ ] Option 2: API Pagination
- [x] Option 3: Advanced Validation
- [ ] Option 4: Task Filtering & Search
- [ ] Option 5: Form Validation & UX
- [ ] Option 6: Drag-and-Drop Task Reordering
- [ ] Option 7: Local Storage / Offline Support
- [ ] Option 8: Real-time Updates
- [ ] Option 9: Task Statistics Dashboard

## Additional Notes

<!-- Any other information you'd like to share about your implementation -->

Implemented comprehensive error handling, input sanitization, and business logic validation. The API includes sorting by due date, priority-based constraints, and prevents modification of completed tasks. All endpoints are fully functional with proper TypeScript types.

---

## Submission Checklist

<!-- Verify before submitting -->

- [x] Code pushed to public GitHub repository
- [x] All mandatory requirements completed
- [x] Code is tested and functional
- [x] README updated (if needed)
- [x] This SUBMISSION.md file completed
- [x] MS Teams recording completed and shared
- [x] GitHub repository URL provided to RM
- [x] MS Teams recording link provided to RM
