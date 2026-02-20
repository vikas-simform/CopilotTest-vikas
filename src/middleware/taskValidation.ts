import { Request, Response, NextFunction } from "express";
import { body, validationResult } from "express-validator";

// Validation rules for creating a task
export const validateCreateTask = [
  // Title validation
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isString()
    .withMessage("Title must be a string")
    .isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters")
    .trim(),

  // Description validation (optional)
  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters")
    .trim(),

  // DueDate validation (optional)
  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Due date must be a valid ISO date string")
    .custom((value) => {
      if (value) {
        const inputDate = new Date(value);
        const now = new Date();
        now.setHours(0, 0, 0, 0); // Set to start of day

        if (inputDate < now) {
          throw new Error("Due date cannot be in the past");
        }
      }
      return true;
    }),

  // Priority validation (optional)
  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Priority must be 'low', 'medium', or 'high'"),

  // Custom validation for high priority tasks
  body().custom((value, { req }) => {
    if (req.body.priority === "high") {
      if (!req.body.dueDate) {
        throw new Error(
          "High priority tasks must have a due date within 7 days",
        );
      }

      const dueDate = new Date(req.body.dueDate);
      const now = new Date();
      const sevenDaysFromNow = new Date();
      sevenDaysFromNow.setDate(now.getDate() + 7);

      if (dueDate > sevenDaysFromNow) {
        throw new Error(
          "High priority tasks must have a due date within 7 days",
        );
      }
    }
    return true;
  }),

  // Remove unknown fields and handle validation errors
  (req: Request, res: Response, next: NextFunction) => {
    // Sanitize request body - remove unknown fields
    const allowedFields = [
      "title",
      "description",
      "completed",
      "priority",
      "dueDate",
    ];
    const sanitizedBody: any = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        sanitizedBody[field] = req.body[field];
      }
    });

    req.body = sanitizedBody;

    // Handle validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation failed",
        errors: errors.array().map((error) => error.msg),
      });
    }

    next();
  },
];

// Validation rules for updating a task
export const validateUpdateTask = [
  // Title validation (optional for updates)
  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string")
    .isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters")
    .trim(),

  // Description validation (optional)
  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string")
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters")
    .trim(),

  // Completed validation (optional)
  body("completed")
    .optional()
    .isBoolean()
    .withMessage("Completed must be a boolean"),

  // DueDate validation (optional)
  body("dueDate")
    .optional()
    .isISO8601()
    .withMessage("Due date must be a valid ISO date string")
    .custom((value) => {
      if (value) {
        const inputDate = new Date(value);
        const now = new Date();
        now.setHours(0, 0, 0, 0); // Set to start of day

        if (inputDate < now) {
          throw new Error("Due date cannot be in the past");
        }
      }
      return true;
    }),

  // Priority validation (optional)
  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Priority must be 'low', 'medium', or 'high'"),

  // Custom validation for high priority tasks
  body().custom((value, { req }) => {
    if (req.body.priority === "high") {
      if (!req.body.dueDate) {
        throw new Error(
          "High priority tasks must have a due date within 7 days",
        );
      }

      const dueDate = new Date(req.body.dueDate);
      const now = new Date();
      const sevenDaysFromNow = new Date();
      sevenDaysFromNow.setDate(now.getDate() + 7);

      if (dueDate > sevenDaysFromNow) {
        throw new Error(
          "High priority tasks must have a due date within 7 days",
        );
      }
    }
    return true;
  }),

  // Remove unknown fields and handle validation errors
  (req: Request, res: Response, next: NextFunction) => {
    // Sanitize request body - remove unknown fields
    const allowedFields = [
      "title",
      "description",
      "completed",
      "priority",
      "dueDate",
    ];
    const sanitizedBody: any = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        sanitizedBody[field] = req.body[field];
      }
    });

    req.body = sanitizedBody;

    // Handle validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Validation failed",
        errors: errors.array().map((error) => error.msg),
      });
    }

    next();
  },
];
