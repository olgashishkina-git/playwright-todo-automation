# Playwright Todo Automation Project

This project demonstrates end-to-end UI test automation using Playwright and JavaScript.

## Overview

The test suite automates a Todo application and validates core user workflows, UI behavior, and edge cases.

## Test Coverage

- Add a new task  
- Complete and uncomplete tasks  
- Delete completed tasks  
- Prevent empty task creation  
- Multiple tasks handling  
- Task counter updates correctly  
- Toggle task state (complete ↔ active)  
- Clear completed removes only completed tasks  
- UI validation (disabled "Clear completed" button)

## Tech Stack

- Playwright
- JavaScript
- Node.js

## Project Structure

tests/ — test cases  
pages/ — Page Object Model  
test-data/ — reusable test data  

## How to Run Tests

Install dependencies:

npm install  

Run tests:

npx playwright test  

## View Test Report

npx playwright show-report  

## Test Report Example

![Playwright Report](./assets/playwright-report-todoApp.png)

## Purpose

This project was created as part of learning and practicing UI test automation with Playwright, focusing on building maintainable and structured test frameworks.