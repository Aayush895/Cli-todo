#! /usr/bin/env node

import { program } from 'commander'
import inquirer from 'inquirer'
import { type } from 'node:os'

const addedTodos = []
program
  .name('cli-todo') // name of the command
  .version('1.0.0') // version of the command
  .description(
    'A cli based todo app where user can add there todo and view their todos from the cli',
  ) // Add description for the command
  .option('-n, --name <type>', 'Name of the User') // Options / Flags provided for the command to execute in the cli
  .action(async (options) => {
    // Executes method after the command starts execution
    if (options.name) {
      console.log(`Hey ${options.name}, welcome to the CLI todo-app!`)
    } else {
      console.log(`Hey new user! Welcome to this awesome CLI based todo-app!`)
    }

    let replLoopExitFlag = false
    while (replLoopExitFlag == false) {
      await userPrompts(replLoopExitFlag)
    }
  })

async function userPrompts(replLoopExitFlag) {
  // inquirer.prompt returns a promise which is getting resolved by then
  return inquirer
    .prompt([
      // Pass your questions here
      {
        type: 'rawlist',
        name: 'options',
        message: 'Please select what operations you want to perform!',
        choices: ['Add TODO', 'View all the TODOs', 'Exit'],
      },
    ])
    .then((answers) => {
      if (answers.options == 'Exit') {
        replLoopExitFlag = true
        console.log(`Exiting, Goodbye!`)
        process.exit(0)
      }

      if (answers.options == 'View all the TODOs') {
        if (addedTodos.length > 0) {
          for (const todo of addedTodos) {
            console.log(todo)
          }
        } else {
          console.log(`The todo list is empty!!!`)
        }
      }

      if (answers.options == 'Add TODO') {
        return inquirer
          .prompt([
            {
              name: 'todo',
              message: 'Enter your todo: ',
              type: 'input',
            },
          ])
          .then((insertedTodo) => {
            if (insertedTodo.todo) {
              addedTodos.push(insertedTodo.todo)
              console.log(`Todo has been added successfully!!!`)
            } else {
              console.log('Please add your todo!')
            }
          })
      }
    })
    .catch((error) => {
      if (error.isTtyError) {
        // Prompt couldn't be rendered in the current environment
        console.log(`Prompt couldn't be rendered in the current environment`)
      } else {
        // Something else went wrong
        console.log(`Something went wrong! `, error.message)
      }
    })
}

program.parse()
