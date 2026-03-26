import { test, expect } from '@playwright/test'
import { TasksPage } from '../pages/tasksPage'
import { sampleTasks } from '../test-data/tasks'

let tasksPage
test.beforeEach(async ({page}) => {
await page.goto('https://todomvc.com/examples/react/dist/#/')
tasksPage = new TasksPage(page)
})

test.describe('Todo App Tests', () => {
test('user can add a to do item', async () => {

  // add a task
  await tasksPage.addTask('grocery shopping')

  // verify task appeared
 await expect(tasksPage.getTaskItem('grocery shopping')).toBeVisible()
})

test('complete a task', async () => {

  // add a task
  await tasksPage.addTask('playwright course')   
   await expect(tasksPage.getTaskItem('playwright course')).toBeVisible()

// complete a task

  await tasksPage.completeTask('playwright course')
  await expect(tasksPage.getCheckbox('playwright course')).toBeChecked()

//verify UI state

  await expect(tasksPage.getLabel('playwright course')).toHaveCSS('text-decoration', /line-through/)

})

test('delete a task', async () => {
  
 // create task
   await tasksPage.addTask('buy plane tickets')
   await expect(tasksPage.getTaskItem('buy plane tickets')).toBeVisible()

//complete task
   await tasksPage.completeTask('buy plane tickets')
  await expect(tasksPage.getCheckbox('buy plane tickets')).toBeChecked()

//delete task
await tasksPage.clearCompleted()

await expect(tasksPage.getTaskItem('buy plane tickets')).toHaveCount(0)
})

test ('empty task is not created', async () => {

// add a task
await tasksPage.addTask('')

//verify an empty task is not created
await expect(tasksPage.getAllTasks()).toHaveCount(0)

})

test('multiple tasks appear in the list', async () => {

// add multiple tasks
  const tasks = sampleTasks
for (const task of tasks) {
  await tasksPage.addTask(task)
}

//verify all tasks
for (const task of tasks) {
  await expect (tasksPage.getTaskItem(task)).toBeVisible()
}

// verify the right count
await expect(tasksPage.getAllTasks()).toHaveCount(tasks.length)

})

test('task can be toggled between completed and active', async () => {

  // add a task 
  const taskName = 'schedule a haircut'

await tasksPage.addTask(taskName)
const checkbox = tasksPage.getCheckbox(taskName)

// initial state
await expect(checkbox).not.toBeChecked()

// complete task
await checkbox.check()
await expect(checkbox).toBeChecked()

//uncomplete
await checkbox.uncheck()
await expect(checkbox).not.toBeChecked()
  })

test('clear completed removes only completed tasks', async () => {
const task1 = 'task 1'
const task2 = 'task 2'

// setup
await tasksPage.addTask(task1)
await tasksPage.addTask(task2)

const checkbox1 = tasksPage.getCheckbox(task1)
const checkbox2 = tasksPage.getCheckbox(task2)

// complete only one task
await checkbox1.check()
await expect(checkbox1).toBeChecked()
await expect(checkbox2).not.toBeChecked()

// action
await tasksPage.clearCompleted()

// verification
await expect(tasksPage.getTaskItem(task1)).toHaveCount(0)
await expect(tasksPage.getTaskItem(task2)).toBeVisible()
await expect(tasksPage.getAllTasks()).toHaveCount(1);
})

test('task counter updates correctly', async () => {

//setup
const tasks = sampleTasks
for (const task of tasks) {
  await tasksPage.addTask(task)
}
const counter = tasksPage.getTaskCounter()

await expect(tasksPage.getAllTasks()).toHaveCount(tasks.length)
await expect(counter).toHaveText(`${tasks.length} items left!`)

// complete one task

await tasksPage.completeTask(tasks[0])
await expect(tasksPage.getCheckbox(tasks[0])).toBeChecked()
await expect(counter).toHaveText(`${tasks.length - 1} items left!`)



})


test('clear completed does nothing when no tasks are completed', async () => {

  // add 2 tasks
  await tasksPage.addTask('task1')
  await tasksPage.addTask('task2')

  // verify the count
  await expect(tasksPage.getAllTasks()).toHaveCount(2)

  //verify clear completed button is disabled when all the tasks are active
  const button = tasksPage.getClearCompletedButton()

  await expect(button).toBeVisible()
  await expect(button).toBeDisabled()

})
})