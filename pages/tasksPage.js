// @ts-check
import { Page } from '@playwright/test';
export class TasksPage {

 /** @param {Page} page */
constructor(page) {
    this.page = page;
    this.taskInput = page.getByPlaceholder('What needs to be done?')
}
// ---actions----
async addTask(name) {

    await this.taskInput.fill(name)
    await this.taskInput.press('Enter')
}

async completeTask(name) {
await this.getCheckbox(name).check()
}

async clearCompleted() {
    await this.page.getByRole('button', {name: 'Clear completed'}).click()
}

//---element access (getters)---
getTaskItem(name) {
    return this.page.locator('li', {hasText: name})
}
getCheckbox(name) {
    return this.getTaskItem(name).getByRole('checkbox')
}
getLabel(name) {
    return this.getTaskItem(name).getByTestId('todo-item-label')
}
getAllTasks() {
    return this.page.locator('li').filter({has: this.page.locator('input[type="checkbox"]')})
}
getTaskCounter() {
    return this.page.locator('.todo-count')
}
getClearCompletedButton() {
    return this.page.getByRole('button', {name: 'Clear completed'})
}
}

